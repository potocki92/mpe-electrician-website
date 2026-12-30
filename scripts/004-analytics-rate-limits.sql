-- Only the trusted backend may write first-party analytics. Keep the existing
-- authenticated owner SELECT policy; do not modify leads, services or historical data.
revoke insert, update, delete, truncate, references, trigger
  on public.analytics_events from public, anon, authenticated;
revoke select on public.analytics_events from anon;
-- Narrow existing broad policies without deleting or replacing them.
do $$
begin
  if exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'analytics_events' and policyname = 'Allow server analytics inserts') then
    alter policy "Allow server analytics inserts" on public.analytics_events to service_role;
  end if;
  if exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'analytics_events' and policyname = 'Allow service role to read analytics') then
    alter policy "Allow service role to read analytics" on public.analytics_events to service_role;
  end if;
end;
$$;

-- One short-lived counter per pseudonymous network and period. Never store raw IPs.
create table if not exists public.analytics_rate_limits (
  bucket_key text primary key,
  expires_at timestamptz not null,
  request_count integer not null check (request_count > 0),
  event_count integer not null check (event_count > 0)
);
alter table public.analytics_rate_limits enable row level security;
revoke all on public.analytics_rate_limits from public, anon, authenticated;
grant select, insert, update, delete on public.analytics_rate_limits to service_role;
create index if not exists analytics_rate_limits_expiry_idx
  on public.analytics_rate_limits (expires_at);

-- Fixed-window quotas. All four reservations are atomic across serverless instances.
-- 0 = allowed; positive seconds = Retry-After. Denied reservations consume no budget.
-- Deliberately SECURITY INVOKER, with an explicit service-role-only grant.
create or replace function public.reserve_analytics_budget(p_client_key text, p_event_count integer)
returns integer
language plpgsql
security invoker
set search_path = ''
set lock_timeout = '2s'
as $$
declare
  v_now timestamptz;
  v_minute timestamptz;
  v_hour timestamptz;
  v_day timestamptz;
  v_bucket record;
  v_retry integer := 0;
  v_keys text[];
  v_ends timestamptz[];
  v_request_limits integer[] := array[600, 20000, 90, 400];
  v_event_limits integer[] := array[3000, 50000, 180, 1000];
  i integer;
begin
  if p_client_key is null or p_client_key !~ '^[0-9a-f]{64}$'
    or p_event_count is null or p_event_count not between 1 and 20 then
    raise exception 'Invalid analytics reservation' using errcode = '22023';
  end if;

  -- A short transaction-wide lock serializes only these small counter updates.
  perform pg_catalog.pg_advisory_xact_lock(724761923, 18421);
  v_now := pg_catalog.clock_timestamp();
  v_minute := pg_catalog.date_bin(interval '1 minute', v_now, timestamptz '2000-01-01 00:00:00+00') + interval '1 minute';
  v_hour := pg_catalog.date_bin(interval '1 hour', v_now, timestamptz '2000-01-01 00:00:00+00') + interval '1 hour';
  v_day := pg_catalog.date_bin(interval '1 day', v_now, timestamptz '2000-01-01 00:00:00+00') + interval '1 day';
  v_keys := array['global:minute', 'global:day', 'network:minute:' || p_client_key, 'network:hour:' || p_client_key];
  v_ends := array[v_minute, v_day, v_minute, v_hour];

  -- Expired buckets are purged on the first reservation in a new minute.
  if not exists (select 1 from public.analytics_rate_limits where bucket_key = v_keys[1] and expires_at = v_minute) then
    delete from public.analytics_rate_limits where expires_at <= v_now;
  end if;

  for i in 1..4 loop
    select request_count, event_count into v_bucket
    from public.analytics_rate_limits where bucket_key = v_keys[i] and expires_at = v_ends[i];
    if found and (v_bucket.request_count + 1 > v_request_limits[i]
      or v_bucket.event_count + p_event_count > v_event_limits[i]) then
      v_retry := greatest(v_retry, ceil(extract(epoch from (v_ends[i] - v_now)))::integer);
    end if;
  end loop;
  if v_retry > 0 then return v_retry; end if;

  for i in 1..4 loop
    insert into public.analytics_rate_limits as counters (bucket_key, expires_at, request_count, event_count)
    values (v_keys[i], v_ends[i], 1, p_event_count)
    on conflict (bucket_key) do update set
      request_count = case when counters.expires_at = excluded.expires_at then counters.request_count + 1 else 1 end,
      event_count = case when counters.expires_at = excluded.expires_at then counters.event_count + excluded.event_count else excluded.event_count end,
      expires_at = excluded.expires_at;
  end loop;
  return 0;
end;
$$;
revoke execute on function public.reserve_analytics_budget(text, integer) from public, anon, authenticated;
grant execute on function public.reserve_analytics_budget(text, integer) to service_role;
