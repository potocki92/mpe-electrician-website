-- Amounts are integer grosze / cents. Deleting a calendar visit preserves its ledger.
create table public.mpe_orders (
 id uuid primary key default gen_random_uuid(),
 job_id uuid unique references public.mpe_jobs(id) on delete set null,
 title text not null check(length(btrim(title)) between 1 and 120),
 currency text not null check(currency in ('PLN','EUR')),
 total bigint not null check(total between 1 and 99999999999),
 paid bigint not null default 0 check(paid between 0 and total),
 deadline date not null check(isfinite(deadline)),
 created_at timestamptz not null default now(),
 unique(id,currency)
);
create table public.mpe_entries (
 id uuid primary key default gen_random_uuid(),
 order_id uuid,
 currency text not null check(currency in ('PLN','EUR')),
 category text not null check(category in ('advance','payment','materials','fuel','tools','other')),
 amount bigint not null check(amount between 1 and 99999999999),
 booked date not null check(isfinite(booked) and booked <= (now() at time zone 'Europe/Warsaw')::date),
 note text not null default '' check(length(note)<=250),
 voided boolean not null default false,
 created_at timestamptz not null default now(),
 foreign key(order_id,currency) references public.mpe_orders(id,currency),
 check(order_id is not null or category not in ('payment','advance'))
);
create index mpe_entry_order on public.mpe_entries(order_id);
create index mpe_order_open on public.mpe_orders(deadline) where paid<total;
alter table public.mpe_orders enable row level security;
alter table public.mpe_entries enable row level security;
revoke all on public.mpe_entries,public.mpe_orders from public,anon,authenticated;
grant select,insert(id,job_id,title,currency,total,deadline),update(title,total,deadline) on public.mpe_orders to authenticated;
grant select,insert(id,order_id,currency,category,amount,booked,note),update(voided) on public.mpe_entries to authenticated;
create policy owner_only on public.mpe_orders for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create policy owner_only on public.mpe_entries for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);

-- Serialize concurrent payments on the parent. Its CHECK rolls back any overpayment.
create function public.mpe_balance() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if tg_op='UPDATE' and old.voided = new.voided then return null; end if;
 if new.category in ('payment','advance') then
   update public.mpe_orders set paid=paid+case when new.voided then -new.amount else new.amount end where id=new.order_id;
 end if;
 return null;
end $$;
revoke all on function public.mpe_balance() from public,anon,authenticated;
create trigger mpe_balance after insert or update of voided on public.mpe_entries for each row execute function public.mpe_balance();
create trigger mpe_audit_write after insert or update on public.mpe_entries for each row execute function public.mpe_audit_change();
create trigger mpe_audit_write after insert or update on public.mpe_orders for each row execute function public.mpe_audit_change();

alter table public.mpe_alerts alter column lead_id drop not null,
 add column order_id uuid references public.mpe_orders(id),
 drop constraint mpe_alerts_kind_check,
 add constraint mpe_alert_target check(
  (kind='payment' and order_id is not null and lead_id is null) or
  (kind in ('lead','reminder') and order_id is null and lead_id is not null)
 );
create unique index mpe_payment_open on public.mpe_alerts(order_id) where order_id is not null and done_at is null;
create function public.mpe_close_payment() returns trigger language plpgsql security definer set search_path='' as $$
begin
 if new.paid=new.total or new.deadline<>old.deadline then
  update public.mpe_alerts set done_at=now(),read_at=coalesce(read_at,now()) where order_id=new.id and done_at is null;
 end if;
 return null;
end $$;
revoke all on function public.mpe_close_payment() from public,anon,authenticated;
create trigger mpe_close_payment after update on public.mpe_orders for each row execute function public.mpe_close_payment();

-- The existing delivery worker handles retries. Never include amounts or customer details in push.
create function public.mpe_payment_alerts() returns void language plpgsql security invoker set search_path='' as $$
begin
 with overdue as (
  select o.id from public.mpe_orders o
  where o.paid<o.total and (o.deadline+1)+time '09:00' <= (now() at time zone 'Europe/Warsaw')
  and not exists(select from public.mpe_alerts a where a.order_id=o.id and a.done_at is null)
  for update of o skip locked
 ), ready as (
  insert into public.mpe_alerts(order_id,kind,queued_at)
  select id,'payment',now() from overdue on conflict do nothing returning id
 )
 insert into public.mpe_delivery(alert_id,endpoint)
 select r.id,d.endpoint from ready r cross join public.mpe_devices d where d.reminders;
end $$;
revoke all on function public.mpe_payment_alerts() from public,anon,authenticated;
select cron.schedule('mpe-payment-alerts','*/10 * * * *','select public.mpe_payment_alerts()');
