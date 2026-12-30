create extension if not exists pg_cron;
create table public.mpe_alerts (
 id uuid primary key default gen_random_uuid(), lead_id uuid not null references public.leads(id) on delete cascade,
 kind text not null default 'reminder' check(kind in ('lead','reminder')),
 due_at timestamptz not null default now(), note text not null default '' check(length(note)<=500),
 read_at timestamptz, done_at timestamptz, queued_at timestamptz
);
create index mpe_alerts_due on public.mpe_alerts(due_at);
create index mpe_alerts_lead on public.mpe_alerts(lead_id);
create table public.mpe_devices (
 endpoint text primary key check(length(endpoint)<2048), keys jsonb not null check(length(keys::text)<1024),
 leads boolean not null default true, reminders boolean not null default true,
 registered_at timestamptz not null default now()
);
create table public.mpe_delivery (
 id uuid primary key default gen_random_uuid(),
 alert_id uuid references public.mpe_alerts(id) on delete cascade not null,
 endpoint text references public.mpe_devices(endpoint) on delete cascade not null,
 attempts int not null default 0, retry_at timestamptz not null default now(), unique(alert_id,endpoint)
);
create table public.mpe_push_config (
 singleton boolean primary key default true check(singleton),
 token text not null default (gen_random_uuid()::text || gen_random_uuid()::text), pub text, priv text
);
insert into public.mpe_push_config default values;
alter table public.mpe_alerts enable row level security;
revoke all on public.mpe_alerts from public,anon,authenticated;
grant all on public.mpe_alerts to service_role;
alter table public.mpe_devices enable row level security;
revoke all on public.mpe_devices from public,anon,authenticated;
grant all on public.mpe_devices to service_role;
alter table public.mpe_delivery enable row level security;
revoke all on public.mpe_delivery from public,anon,authenticated;
grant all on public.mpe_delivery to service_role;
alter table public.mpe_push_config enable row level security;
revoke all on public.mpe_push_config from public,anon,authenticated;
grant all on public.mpe_push_config to service_role;
grant select,insert(lead_id,due_at,note),update(read_at,done_at,due_at,note) on public.mpe_alerts to authenticated;
grant select,insert,update,delete on public.mpe_devices to authenticated;
grant select(pub) on public.mpe_push_config to authenticated;
create policy owner_alerts on public.mpe_alerts for all to authenticated using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418');
create policy owner_devices on public.mpe_devices for all to authenticated using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418');
create policy owner_public_key on public.mpe_push_config for select to authenticated using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418');
alter publication supabase_realtime add table public.mpe_alerts;

create function public.mpe_lead_alert() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if tg_op='INSERT' then
   insert into public.mpe_alerts(lead_id,kind) values(new.id,'lead');
 elsif new.deleted_at is not null then
   update public.mpe_alerts set done_at=now(),read_at=now() where lead_id=new.id and done_at is null;
 end if;
 return new;
end $$;
revoke all on function public.mpe_lead_alert() from public,anon,authenticated;
create trigger mpe_lead_alert after insert or update of deleted_at on public.leads for each row execute function public.mpe_lead_alert();

create function public.mpe_reset_delivery() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.due_at is distinct from old.due_at then
   new.queued_at=null; new.read_at=null; new.done_at=null;
 end if;
 if new.queued_at is null or new.read_at is not null or new.done_at is not null then
   delete from public.mpe_delivery where alert_id=new.id;
 end if;
 return new;
end $$;
revoke all on function public.mpe_reset_delivery() from public,anon,authenticated;
create trigger mpe_reset_delivery before update on public.mpe_alerts for each row execute function public.mpe_reset_delivery();

create function public.mpe_tick() returns void language plpgsql security definer set search_path='' as $$
begin
 with ready as (
  update public.mpe_alerts a set queued_at=now()
  where queued_at is null and due_at<=now() and done_at is null and read_at is null
  and exists(select from public.leads l where l.id=a.lead_id and l.deleted_at is null)
  returning id,kind,due_at
 )
 insert into public.mpe_delivery(alert_id,endpoint)
 select r.id,d.endpoint from ready r join public.mpe_devices d on d.registered_at<=r.due_at
 where case when r.kind='lead' then d.leads else d.reminders end
 on conflict do nothing;
 delete from public.mpe_delivery where attempts>=5 and retry_at<now()-interval '1 day';
 if exists(select from public.mpe_delivery where retry_at<=now() and attempts<5)
 or exists(select from public.mpe_push_config where pub is null) then
  perform net.http_post(url:='https://yzjdicmrawdujkhtlnhj.supabase.co/functions/v1/mpe-push',
   headers:=jsonb_build_object('Content-Type','application/json','x-mpe-token',(select token from public.mpe_push_config)),
   body:='{}'::jsonb,timeout_milliseconds:=25000);
 end if;
end $$;
revoke all on function public.mpe_tick() from public,anon,authenticated;
select cron.schedule('mpe-reminders','* * * * *','select public.mpe_tick()');
