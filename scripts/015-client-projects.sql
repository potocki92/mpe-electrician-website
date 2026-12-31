create table public.mpe_clients (
  id uuid primary key default gen_random_uuid(),
  name text not null check(length(btrim(name)) between 1 and 200),
  phone text not null default '' check(length(phone)<=50),
  email text not null default '' check(length(email)<=320),
  notes text not null default '' check(length(notes)<=4000),
  created_at timestamptz not null default now()
);
create table public.mpe_projects (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.mpe_clients(id) on delete restrict,
  lead_id uuid unique references public.leads(id) on delete set null,
  title text not null check(length(btrim(title)) between 1 and 200),
  address text not null default '' check(length(address)<=400),
  notes text not null default '' check(length(notes)<=4000),
  stage text not null default 'estimate' check(stage in ('estimate','planned','active','done','cancelled')),
  created_at timestamptz not null default now()
);
create index mpe_projects_client_idx on public.mpe_projects(client_id);
alter table public.mpe_clients enable row level security;
alter table public.mpe_projects enable row level security;
revoke all on public.mpe_clients, public.mpe_projects from public, anon, authenticated;
grant select,insert,update on public.mpe_clients, public.mpe_projects to authenticated;
create policy owner_only on public.mpe_clients for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create policy owner_only on public.mpe_projects for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);

-- One transaction, including when a second browser submits the same enquiry.
create function public.mpe_convert_lead(p_lead uuid,p_client uuid,p_name text,p_phone text,p_email text,p_title text,p_address text,p_notes text)
returns uuid language plpgsql security invoker set search_path='' as $$
declare project uuid;
begin
  if not exists(select 1 from public.leads where id=p_lead and deleted_at is null) then
    raise exception 'Lead unavailable';
  end if;
  if p_client is null then
    insert into public.mpe_clients(name,phone,email) values(p_name,p_phone,p_email) returning id into p_client;
  end if;
  insert into public.mpe_projects(client_id,lead_id,title,address,notes)
    values(p_client,p_lead,p_title,p_address,p_notes) returning id into project;
  return project;
end;
$$;
revoke execute on function public.mpe_convert_lead(uuid,uuid,text,text,text,text,text,text) from public, anon;
grant execute on function public.mpe_convert_lead(uuid,uuid,text,text,text,text,text,text) to authenticated;
