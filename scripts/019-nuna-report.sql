-- Query in Poland's local time. No addresses, contacts, free-text notes or media.
create view public.mpe_nuna_report with (security_invoker=true,security_barrier=true) as
with clock as (select now() at time zone 'Europe/Warsaw' as stamp),
money as (
 select c.currency,
 coalesce(sum(e.amount) filter(where e.category in ('payment','advance')),0) as received,
 coalesce(sum(e.amount) filter(where e.category not in ('payment','advance')),0) as expenses,
 (select coalesce(sum(greatest(o.total-o.paid,0)),0) from public.mpe_orders o where o.currency=c.currency and o.deadline<stamp::date) as late,
 (select coalesce(sum(greatest(o.total-o.paid,0)),0) from public.mpe_orders o where o.currency=c.currency) as due
 from clock cross join (values('PLN'),('EUR')) c(currency)
 left join public.mpe_entries e on e.currency=c.currency and not e.voided and e.booked between date_trunc('month',stamp)::date and stamp::date
 group by c.currency,stamp
), stock as (
 select material_id,sum(delta) as available from public.mpe_stock_moves group by 1
), issued as (
 select material_id,project_id,-sum(delta) as used from public.mpe_stock_moves where project_id is not null group by 1,2
), needs as (
 select material_id,sum(greatest(quantity-coalesce(used,0),0)) as required
 from public.mpe_requirements left join issued using(material_id,project_id) group by 1
), shopping as (
 select left(m.id::text,8) as code,m.unit,n.required-coalesce(s.available,0) as qty,
 round((n.required-coalesce(s.available,0))*m.purchase/100.0) as cost
 from needs n join public.mpe_materials m on m.id=n.material_id left join stock s on s.material_id=n.material_id
 where n.required>coalesce(s.available,0)
), marks as (
 select project_id,m->'history'-> -1 ->>'state' as status,jsonb_array_length(m->'path') as vertices
 from public.mpe_installation_plans cross join lateral jsonb_array_elements(floors) f cross join lateral jsonb_array_elements(f->'marks') m
), projects as (
 select left(p.id::text,8) as code,p.stage,count(m.project_id) as total,count(*) filter(where m.vertices=1) as points,
 count(*) filter(where m.status='Wykonane') as done,count(*) filter(where m.status='Do poprawy') as fixes,
 (select r.decision from public.mpe_plan_reviews r where r.project_id=p.id and not r.revoked order by r.created_at desc limit 1) as decision
 from public.mpe_projects p left join marks m on m.project_id=p.id group by p.id
), agenda as (
 select 'stage' as kind,left(project_id::text,8) as code,starts,ends from public.mpe_schedule where state in ('planned','working')
 union all select 'visit',null,starts,ends from public.mpe_jobs where state='planned'
)
select stamp as refreshed,
 (select count(*) from public.leads where deleted_at is null and status='new') as leads,
 (select count(*) from public.mpe_quotes where accepted_at is not null) as accepted_quotes,
 (select count(*) from public.mpe_clients) as clients,
 (select count(*) from agenda where ends<=stamp) as overdue,
 (select jsonb_agg(to_jsonb(x) order by currency) from money x) as finances,
 coalesce((select jsonb_agg(to_jsonb(x) order by code) from projects x),'[]') as projects,
 coalesce((select jsonb_agg(to_jsonb(x) order by cost desc) from shopping x),'[]') as shopping,
 coalesce((select jsonb_agg(to_jsonb(x) order by starts) from agenda x where ends>stamp and starts<stamp::date+7),'[]') as agenda
from clock
where current_user='postgres' or (select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid;
revoke all on public.mpe_nuna_report from public,anon,authenticated;
grant select on public.mpe_nuna_report to authenticated;
