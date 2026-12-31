-- One installer. Timers use the database clock and survive a closed browser.
create table public.mpe_hours (
 id uuid primary key default gen_random_uuid(),
 order_id uuid not null references public.mpe_orders(id),
 started timestamptz not null default clock_timestamp(),
 stopped timestamptz,
 check(isfinite(started) and (stopped is null or (isfinite(stopped) and stopped>started))),
 exclude using gist(tstzrange(started,stopped,'[)') with &&)
);
create index mpe_hours_order on public.mpe_hours(order_id);
alter table public.mpe_hours enable row level security;
revoke all on public.mpe_hours from public,anon,authenticated;
grant select on public.mpe_hours to authenticated;
create policy owner_only on public.mpe_hours for select to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create trigger mpe_audit_write after insert or update or delete on public.mpe_hours for each row execute function public.mpe_audit_change();

create function public.mpe_clock(op text,ref uuid,from_local timestamp default null,to_local timestamp default null)
returns uuid language plpgsql security definer set search_path='' as $$
declare result uuid; a timestamptz; b timestamptz;
begin
 if auth.uid() is distinct from '18bd25fc-b014-4849-a321-9a4000376418'::uuid then raise exception 'Forbidden';end if;
 if op='start' then
  insert into public.mpe_hours(order_id) values(ref) returning id into result;
 elsif op='stop' then
  update public.mpe_hours set stopped=clock_timestamp() where id=ref and stopped is null returning id into result;
 elsif op='remove' then
  delete from public.mpe_hours where id=ref and stopped is not null returning id into result;
 elsif op='manual' then
  a:=from_local at time zone 'Europe/Warsaw';b:=to_local at time zone 'Europe/Warsaw';
  if a is null or b is null or b<=a or b>clock_timestamp() or (a at time zone 'Europe/Warsaw')<>from_local or (b at time zone 'Europe/Warsaw')<>to_local then raise exception 'Invalid interval';end if;
  insert into public.mpe_hours(order_id,started,stopped) values(ref,a,b) returning id into result;
 end if;
 if result is null then raise exception 'Invalid operation';end if;
 return result;
end $$;
revoke all on function public.mpe_clock(text,uuid,timestamp,timestamp) from public,anon,authenticated;
grant execute on function public.mpe_clock(text,uuid,timestamp,timestamp) to authenticated;
