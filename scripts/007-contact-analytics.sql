-- Random analytics-only attempt, unrelated to the contact submission ID.
alter table public.analytics_events add column if not exists flow_id uuid;
create or replace function public.get_admin_analytics_summary(
  p_days integer default 30,
  p_as_of timestamptz default statement_timestamp()
)
returns jsonb
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  v_today date;
  v_start_day date;
  v_previous_start_day date;
  v_previous_last_day date;
  v_start timestamptz;
  v_end timestamptz;
  v_previous_start timestamptz;
  v_previous_end timestamptz;
  v_result jsonb;
begin
  -- No SECURITY DEFINER: RLS remains active in addition to this explicit owner gate.
  if (select auth.uid()) is distinct from '18bd25fc-b014-4849-a321-9a4000376418'::uuid then
    raise exception 'Analytics access denied' using errcode = '42501';
  end if;
  if p_days is null or p_days not in (7, 30, 90)
    or p_as_of is null or not pg_catalog.isfinite(p_as_of) or p_as_of > statement_timestamp() then
    raise exception 'Invalid analytics period' using errcode = '22023';
  end if;

  v_end := date_trunc('milliseconds', p_as_of);
  v_today := (v_end at time zone 'Europe/Warsaw')::date;
  v_start_day := v_today - (p_days - 1);
  v_previous_start_day := v_start_day - p_days;
  v_previous_last_day := v_start_day - 1;
  v_start := v_start_day::timestamp at time zone 'Europe/Warsaw';
  v_previous_start := v_previous_start_day::timestamp at time zone 'Europe/Warsaw';
  -- Compare the same elapsed part of the last day, including 23/25-hour DST days.
  v_previous_end := least(v_start,
    (v_previous_last_day::timestamp at time zone 'Europe/Warsaw')
    + (v_end - (v_today::timestamp at time zone 'Europe/Warsaw')));

  with
  event_window as materialized (
    select created_at, flow_id, event_type, page, device::text as device, country, city, session_id,
      (created_at at time zone 'Europe/Warsaw')::date as day,
      created_at >= v_start as current_period
    from public.analytics_events
    where created_at >= v_previous_start and created_at < v_end
      and (created_at >= v_start or created_at < v_previous_end)
      and event_type is distinct from 'admin_auth'
      and not coalesce(page = '/admin' or page like '/admin/%', false)
  ),
  lead_window as materialized (
    select id, status, deleted_at, service_type, location, client_type::text as client_type,
      (created_at at time zone 'Europe/Warsaw')::date as day,
      created_at >= v_start as current_period
    from public.leads
    where created_at >= v_previous_start and created_at < v_end
      and (created_at >= v_start or created_at < v_previous_end)
  ),
  flows as (
    select flow_id, max(created_at) as last_activity,
      max(case event_type when 'form_contact' then 3 when 'form_details' then 2 else 1 end) as stage,
      bool_or(event_type='form_completed') as completed
    from event_window
    where current_period and flow_id is not null
      and event_type in ('form_started','form_details','form_contact','form_completed')
    group by flow_id
    having bool_or(event_type='form_started')
  ),
  progress as (
    select count(*) as started, count(*) filter(where completed) as completed,
      count(*) filter(where not completed and last_activity>v_end-interval '30 minutes') as active,
      count(*) filter(where not completed and last_activity<=v_end-interval '30 minutes' and stage=1) as scope,
      count(*) filter(where not completed and last_activity<=v_end-interval '30 minutes' and stage=2) as details,
      count(*) filter(where not completed and last_activity<=v_end-interval '30 minutes' and stage=3) as contact
    from flows
  ),
  event_totals as (
    select
      count(*) filter (where current_period and event_type = 'page_view') as views,
      count(distinct session_id) filter (
        where current_period and event_type = 'page_view' and session_id not in ('', 'anonymous')
      ) as sessions,
      count(*) filter (where current_period) as events,
      count(*) filter (where not current_period and event_type = 'page_view') as previous_views,
      count(distinct session_id) filter (
        where not current_period and event_type = 'page_view' and session_id not in ('', 'anonymous')
      ) as previous_sessions,
      count(*) filter (where not current_period) as previous_events,
      count(*) filter (where current_period and event_type = 'phone_click') as phone,
      count(*) filter (where current_period and event_type = 'whatsapp_click') as whatsapp,
      count(*) filter (where current_period and event_type = 'cta_click') as cta_clicks,
      count(*) filter (where current_period and event_type = 'drawer_open') as drawer_opens,
      count(*) filter (where current_period and event_type = 'form_submit') as form_submits,
      count(*) filter (where current_period and event_type = 'contact_form_success') as form_successes
    from event_window
  ),
  lead_totals as (
    select
      count(*) filter (where current_period and deleted_at is null) as leads,
      count(*) filter (where not current_period and deleted_at is null) as previous_leads,
      count(*) filter (where current_period and deleted_at is not null) as trashed
    from lead_window
  ),
  daily_events as (
    select day, count(*) as views,
      count(distinct session_id) filter (where session_id not in ('', 'anonymous')) as sessions
    from event_window where current_period and event_type = 'page_view' group by day
  ),
  daily_leads as (
    select day, count(*) as leads from lead_window
    where current_period and deleted_at is null group by day
  ),
  calendar as (
    select v_start_day + n as day from generate_series(0, p_days - 1) as g(n)
  ),
  daily_json as (
    select jsonb_agg(jsonb_build_object(
      'date', to_char(c.day, 'YYYY-MM-DD'), 'label', to_char(c.day, 'DD.MM'),
      'views', coalesce(e.views,0), 'leads', coalesce(l.leads,0), 'sessions', coalesce(e.sessions,0)
    ) order by c.day) as data
    from calendar c left join daily_events e using (day) left join daily_leads l using (day)
  ),
  rank_values as (
    select v.dimension, v.label
    from event_window e cross join lateral (values
      ('deviceSplit', case e.device when 'mobile' then 'Ekran mobilny' when 'desktop' then 'Ekran desktopowy' else e.device end),
      ('topPages', case e.page when '/' then 'Strona główna' when '/polityka-prywatnosci' then 'Polityka prywatności' else e.page end),
      ('countries', e.country), ('cities', e.city)
    ) as v(dimension,label) where e.current_period and e.event_type = 'page_view'
    union all
    select v.dimension, v.label
    from lead_window l cross join lateral (values
      ('locations', l.location),
      ('clientTypes', case l.client_type when 'private' then 'Klient indywidualny' when 'business' then 'Firma' else l.client_type end)
    ) as v(dimension,label) where l.current_period and l.deleted_at is null
    union all
    select 'services', coalesce(s.title, 'Usługa nieznana')
    from lead_window l
    cross join lateral (select distinct u.service_id from unnest(l.service_type) as u(service_id)) as u
    left join public.services s on s.id = u.service_id
    where l.current_period and l.deleted_at is null
  ),
  trimmed as (
    select dimension, regexp_replace(label, '^[[:space:]]+|[[:space:]]+$', '', 'g') as label
    from rank_values
  ),
  normalized as (
    select dimension, case when label is null or label = '' or lower(label) = 'unknown' then 'Nieznane' else label end as label
    from trimmed
  ),
  rank_counts as (
    select dimension, label, count(*) as value from normalized group by dimension,label
  ),
  ranked as (
    select *, row_number() over (partition by dimension order by value desc, label collate pg_catalog."pl-x-icu", label collate pg_catalog."C") as n
    from rank_counts
  ),
  ranks_json as (
    select coalesce(jsonb_object_agg(dimension, items), '{}'::jsonb) as data
    from (
      select dimension, jsonb_agg(jsonb_build_object('label',label,'value',value) order by n) as items
      from ranked where n <= 10 group by dimension
    ) grouped
  ),
  status_vocab(ord,code,label) as (values
    (1,'new','Nowe'), (2,'pending','Oczekujące'), (3,'contacted','W kontakcie'),
    (4,'completed','Zakończone'), (5,'rejected','Odrzucone'), (6,'archived','Archiwum'),
    (7,null,'Inny status')
  ),
  status_counts as (
    select coalesce(s.ord,7) as ord, count(*) as value
    from lead_window l left join status_vocab s on l.status = s.code
    where l.current_period and l.deleted_at is null group by coalesce(s.ord,7)
  ),
  status_json as (
    select jsonb_agg(jsonb_build_object('label',s.label,'value',coalesce(c.value,0)) order by s.ord) as data
    from status_vocab s left join status_counts c using (ord)
    where s.ord < 7 or coalesce(c.value,0) > 0
  )
  select jsonb_build_object(
    'metrics', jsonb_build_object('pageViews',e.views,'sessions',e.sessions,'leads',l.leads,'totalEvents',e.events),
    'previous', jsonb_build_object('pageViews',e.previous_views,'sessions',e.previous_sessions,'leads',l.previous_leads,'totalEvents',e.previous_events),
    'period', jsonb_build_object('start',to_char(v_start_day,'YYYY-MM-DD'),'end',to_char(v_today,'YYYY-MM-DD'),
      'previousStart',to_char(v_previous_start_day,'YYYY-MM-DD'),'previousEnd',to_char(v_previous_last_day,'YYYY-MM-DD'),
      'refreshedAt',to_char(v_end at time zone 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')),
    'series', d.data,
    'deviceSplit', coalesce(r.data->'deviceSplit','[]'::jsonb),
    'topPages', coalesce(r.data->'topPages','[]'::jsonb),
    'countries', coalesce(r.data->'countries','[]'::jsonb),
    'cities', coalesce(r.data->'cities','[]'::jsonb),
    'services', coalesce(r.data->'services','[]'::jsonb),
    'locations', coalesce(r.data->'locations','[]'::jsonb),
    'clientTypes', coalesce(r.data->'clientTypes','[]'::jsonb),
    'statusSplit', s.data,
    'contact', jsonb_build_object('phone',e.phone,'whatsapp',e.whatsapp,'started',p.started,'completed',p.completed,
      'active',p.active,'scope',p.scope,'details',p.details,'contact',p.contact),
    'actions', jsonb_build_array(
      jsonb_build_object('label','Odsłony','value',e.views),
      jsonb_build_object('label','Kliknięcia CTA','value',e.cta_clicks),
      jsonb_build_object('label','Otwarcia formularza mobilnego','value',e.drawer_opens),
      jsonb_build_object('label','Próby wysłania formularza','value',e.form_submits),
      jsonb_build_object('label','Potwierdzenia formularza (pomocnicze)','value',e.form_successes),
      jsonb_build_object('label','Zgłoszenia zapisane w bazie','value',l.leads)
    ),
    'totalTrashed', l.trashed,
    'truncated', false
  ) into v_result
  from event_totals e cross join progress p cross join lead_totals l cross join daily_json d cross join ranks_json r cross join status_json s;

  return v_result;
end;
$$;

-- Explicit grants in the same migration. Only authenticated users can call;
-- the immutable owner check and existing RLS reject every other account.
revoke execute on function public.get_admin_analytics_summary(integer, timestamptz)
  from public, anon, service_role;
grant execute on function public.get_admin_analytics_summary(integer, timestamptz)
  to authenticated;
