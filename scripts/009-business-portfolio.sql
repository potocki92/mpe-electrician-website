alter table public.mpe_quotes add column accepted_at timestamptz, add column item_costs bigint[];
create unique index mpe_one_accepted_per_lead on public.mpe_quotes(lead_id) where accepted_at is not null;

create function public.mpe_quote_decision(quote uuid,accept boolean,costs bigint[] default null)
returns void language plpgsql security definer set search_path='' as $$
declare q public.mpe_quotes%rowtype;
begin
 if auth.uid() is distinct from '18bd25fc-b014-4849-a321-9a4000376418'::uuid then raise exception 'Forbidden';end if;
 select a.* into strict q from public.mpe_quotes a join public.leads l on l.id=a.lead_id
 where a.id=quote and l.deleted_at is null for update of l;
 if accept is null or (costs is not null and (cardinality(costs)<>jsonb_array_length(q.items) or array_ndims(costs)<>1 or array_lower(costs,1)<>1 or
 exists(select from unnest(costs) x where x<0 or x>10000000000))) then raise exception 'Invalid decision';end if;
 if accept then
   update public.mpe_quotes set accepted_at=null where lead_id=q.lead_id and id<>q.id and accepted_at is not null;
 end if;
 update public.mpe_quotes set accepted_at=case when accept then coalesce(accepted_at,now()) end,
 item_costs=case when accept then costs else item_costs end where id=q.id;
 insert into public.mpe_history(lead_id,body) values(q.lead_id,
 (case when not accept then 'Cofnięto przyjęcie wyceny #' when q.accepted_at is not null then 'Zmieniono koszty wyceny #' else 'Przyjęto wycenę #' end)||q.number);
end $$;
revoke all on function public.mpe_quote_decision(uuid,boolean,bigint[]) from public,anon;
grant execute on function public.mpe_quote_decision(uuid,boolean,bigint[]) to authenticated;

create function public.mpe_business_summary(days integer) returns jsonb language plpgsql stable security invoker set search_path='' as $$
declare
 today date:=(now() at time zone 'Europe/Warsaw')::date;
 since_time timestamptz;
 result jsonb;
begin
 if auth.uid() is distinct from '18bd25fc-b014-4849-a321-9a4000376418'::uuid or days is null or days not in(7,30,90) then raise exception 'Forbidden';end if;
 since_time:=(today-days+1)::timestamp at time zone 'Europe/Warsaw';
 with leads as (select id,created_at from public.leads where deleted_at is null),
 quotes as materialized (
   select q.*,l.created_at as lead_date from public.mpe_quotes q join leads l on l.id=q.lead_id
   where q.created_at>=since_time or q.accepted_at>=((date_trunc('month',today::timestamp)-interval '5 months') at time zone 'Europe/Warsaw')
 ), lines as materialized (
   select q.id,q.lead_id,q.created_at,q.accepted_at,q.lead_date,q.number,
     round((item->>'qty')::numeric*(item->>'price')::numeric/100) as amount,
     q.item_costs[idx::int] as cost,lower(trim(item->>'name')) as label
   from quotes q cross join lateral jsonb_array_elements(q.items) with ordinality as x(item,idx)
 ), amounts as (
   select id,lead_id,created_at,accepted_at,lead_date,number,sum(amount) amount from lines
   group by id,lead_id,created_at,accepted_at,lead_date,number
 ), offered as (
   select distinct on (lead_id) amount from amounts where created_at>=since_time order by lead_id, number desc
 ), won as (select * from amounts where accepted_at>=since_time),
 monthly as (
   select to_char(m,'YYYY-MM') as month,coalesce(sum(a.amount),0) as value,count(a.id) as count
   from generate_series(date_trunc('month',today::timestamp)-interval '5 months',date_trunc('month',today::timestamp),interval '1 month') m
   left join amounts a on date_trunc('month',a.accepted_at at time zone 'Europe/Warsaw')=m group by m
 ), ranked as (
   select label,sum(amount-cost) as value from lines where accepted_at>=since_time and cost is not null
   group by label order by value desc,label limit 5
 )
 select jsonb_build_object(
   'leads',(select count(*) from leads where created_at>=since_time),
   'converted',(select count(*) from won where lead_date>=since_time),
   'offers',(select count(*) from offered),'offered',(select coalesce(sum(amount),0) from offered),
   'orders',(select count(*) from won),'won',(select coalesce(sum(amount),0) from won),
   'months',(select jsonb_agg(to_jsonb(m) order by month) from monthly m),
   'ranking',coalesce((select jsonb_agg(to_jsonb(r) order by value desc,label) from ranked r),'[]'::jsonb)
 ) into result;
 return result;
end $$;
revoke all on function public.mpe_business_summary(integer) from public,anon;
grant execute on function public.mpe_business_summary(integer) to authenticated;

create table public.mpe_portfolio(
 id uuid primary key default gen_random_uuid(),
 title text not null check(length(btrim(title)) between 1 and 100),
 category text not null check(length(category) between 1 and 60),
 city text not null default '' check(length(city)<=80),
 description text not null default '' check(length(description)<=800),
 photos uuid[] not null check(cardinality(photos) between 1 and 8 and array_position(photos,null) is null),
 published boolean not null default false,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now()
);
alter table public.mpe_portfolio enable row level security;
revoke all on public.mpe_portfolio from public,anon,authenticated;
grant select on public.mpe_portfolio to anon;
grant select,insert,update,delete on public.mpe_portfolio to authenticated;
grant select on public.mpe_portfolio to service_role;
create policy published_only on public.mpe_portfolio for select to anon using(published);
create policy portfolio_owner on public.mpe_portfolio for all to authenticated using((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('mpe-portfolio','mpe-portfolio',false,2097152,array['image/jpeg']);
create policy portfolio_photos_owner on storage.objects for all to authenticated
using(bucket_id='mpe-portfolio' and (select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid)
with check(bucket_id='mpe-portfolio' and (select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid and name ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.jpg$');
