-- Private albums. Fetch the image column only on demand. No public object URL.
create table public.mpe_site_photos(
 id uuid primary key default gen_random_uuid(),
 lead_id uuid not null references public.leads(id) on delete cascade,
 stage text not null check(stage in ('before','during','after')),
 caption text not null default '' check(length(caption)<=180),
 jpeg text not null check(length(jpeg) between 4 and 2796204 and left(jpeg,4)='/9j/'),
 created_at timestamptz not null default now()
);
create index mpe_album on public.mpe_site_photos(lead_id,created_at);
alter table public.mpe_site_photos enable row level security;
revoke all on public.mpe_site_photos from public,anon,authenticated;
grant select,insert,delete,update(stage,caption) on public.mpe_site_photos to authenticated;
create policy owner_only on public.mpe_site_photos for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);

create table public.mpe_offers(
 id uuid primary key default gen_random_uuid(),
 lead_id uuid not null references public.leads(id) on delete cascade,
 quote_id uuid not null references public.mpe_quotes(id) on delete cascade,
 fingerprint bytea unique not null,
 expires_at timestamptz not null default now()+interval '7 days',
 created_at timestamptz not null default now(),
 state text not null default 'pending' check(state in ('pending','accepted','declined','revoked')),
 closed_at timestamptz
);
create unique index mpe_single_offer on public.mpe_offers(lead_id) where state='pending';
create index mpe_offer_quote on public.mpe_offers(quote_id);
alter table public.mpe_offers enable row level security;
revoke all on public.mpe_offers from public,anon,authenticated;
grant select(id,lead_id,quote_id,created_at,expires_at,state,closed_at) on public.mpe_offers to authenticated;
create policy owner_only on public.mpe_offers for select to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create trigger mpe_audit_write after insert or update on public.mpe_offers for each row execute function public.mpe_audit_change();

create function public.mpe_issue_offer(qid uuid, revoke_only boolean) returns text
language plpgsql security definer set search_path='' as $$
declare q public.mpe_quotes%rowtype; secret text;
begin
 if auth.uid() is distinct from '18bd25fc-b014-4849-a321-9a4000376418'::uuid then raise exception 'Forbidden';end if;
 select a.* into strict q from public.mpe_quotes a join public.leads l on l.id=a.lead_id
 where a.id=qid and l.deleted_at is null for update of l;
 update public.mpe_offers set state='revoked',closed_at=now() where lead_id=q.lead_id and state='pending' and (not revoke_only or quote_id=qid);
 if revoke_only then return null;end if;
 if exists(select from public.mpe_quotes where lead_id=q.lead_id and (accepted_at is not null or number>q.number)) then raise exception 'Not current';end if;
 secret:=encode(extensions.gen_random_bytes(32),'hex');
 insert into public.mpe_offers(lead_id,quote_id,fingerprint) values(q.lead_id,qid,extensions.digest(secret,'sha256'));
 return secret;
end $$;
revoke all on function public.mpe_issue_offer(uuid,boolean) from public,anon,authenticated;
grant execute on function public.mpe_issue_offer(uuid,boolean) to authenticated;

create function public.mpe_end_offer() returns trigger language plpgsql security definer set search_path='' as $$
declare lid uuid;
begin
 if tg_table_name='leads' then lid:=new.id;else lid:=new.lead_id;end if;
 perform 1 from public.leads where id=lid for update;
 update public.mpe_offers set state='revoked',closed_at=now() where lead_id=lid and state='pending';
 return null;
end $$;
revoke all on function public.mpe_end_offer() from public,anon,authenticated;
create trigger mpe_superseded after insert or update of accepted_at on public.mpe_quotes for each row execute function public.mpe_end_offer();
create trigger mpe_trashed after update of deleted_at on public.leads for each row when(new.deleted_at is not null) execute function public.mpe_end_offer();

create function public.mpe_view_offer(secret text, decision text default null) returns jsonb
language plpgsql security definer set search_path='' as $$
declare offer public.mpe_offers%rowtype; q public.mpe_quotes%rowtype; lid uuid;
begin
 if secret is null or length(secret)<>64 or secret !~ '^[a-f0-9]+$' or decision not in ('accepted','declined') then return null;end if;
 select lead_id into lid from public.mpe_offers where fingerprint=extensions.digest(secret,'sha256') and state='pending' and expires_at>now();
 if lid is null then return null;end if;
 if decision is not null then
  perform 1 from public.leads where id=lid and deleted_at is null for update;
  if not found then return null;end if;
 end if;
 select * into offer from public.mpe_offers where lead_id=lid and fingerprint=extensions.digest(secret,'sha256') and state='pending' and expires_at>clock_timestamp();
 if not found then return null;end if;
 select a.* into q from public.mpe_quotes a join public.leads l on l.id=a.lead_id where a.id=offer.quote_id and l.deleted_at is null;
 if not found or exists(select from public.mpe_quotes where lead_id=lid and (accepted_at is not null or number>q.number)) then return null;end if;
 if decision is null then
  return jsonb_build_object('number',q.number,'created_at',q.created_at,'expires_at',offer.expires_at,'note',q.note,
    'items',(select jsonb_agg(jsonb_build_object('name',v->>'name','price',v->'price','qty',v->'qty','unit',v->>'unit') order by i)
     from jsonb_array_elements(q.items) with ordinality t(v,i)));
 end if;
 update public.mpe_offers set state=decision,closed_at=now() where id=offer.id and state='pending' and expires_at>clock_timestamp();
 if not found then return null;end if;
 if decision='accepted' then update public.mpe_quotes set accepted_at=now() where id=q.id;end if;
 insert into public.mpe_history(lead_id,body) values(lid,(case when decision='accepted' then 'Zaakceptowano' else 'Odrzucono' end)||' online wycenę #'||q.number);
 return jsonb_build_object('state',decision);
end $$;
revoke all on function public.mpe_view_offer(text,text) from public,anon,authenticated;
grant execute on function public.mpe_view_offer(text,text) to anon,authenticated;
