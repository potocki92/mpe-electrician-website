create table public.mpe_stock_moves(
 id uuid primary key default gen_random_uuid(),
 material_id uuid not null references public.mpe_materials(id),
 project_id uuid references public.mpe_projects(id) on delete set null,
 delta integer not null check(delta between -10000000 and 10000000 and delta<>0),
 note text not null default '' check(length(note)<=200),
 created_at timestamptz not null default now()
);
create index mpe_moves_material on public.mpe_stock_moves(material_id,project_id);
create index mpe_moves_project on public.mpe_stock_moves(project_id);
create table public.mpe_requirements(
 material_id uuid not null references public.mpe_materials(id),
 project_id uuid not null references public.mpe_projects(id) on delete cascade,
 quantity integer not null check(quantity between 1 and 10000000),
 primary key(project_id,material_id)
);
create index mpe_required_material on public.mpe_requirements(material_id);
create table public.mpe_schedule(
 id uuid primary key default gen_random_uuid(),
 project_id uuid not null references public.mpe_projects(id) on delete cascade,
 title text not null check(length(btrim(title)) between 1 and 120),
 starts timestamp not null, ends timestamp not null,
 state text not null default 'planned' check(state in ('planned','working','done','cancelled')),
 notes text not null default '' check(length(notes)<=800),
 version uuid not null default gen_random_uuid(),
 check(ends>starts and isfinite(starts) and isfinite(ends))
);
create index mpe_schedule_calendar on public.mpe_schedule(starts,ends);
create index mpe_schedule_project on public.mpe_schedule(project_id);
alter table public.mpe_stock_moves enable row level security;
alter table public.mpe_requirements enable row level security;
alter table public.mpe_schedule enable row level security;
revoke all on public.mpe_stock_moves,public.mpe_requirements,public.mpe_schedule from public,anon,authenticated;
grant select,insert(material_id,project_id,delta,note,id) on public.mpe_stock_moves to authenticated;
grant select,insert,update,delete on public.mpe_requirements to authenticated;
grant select,insert,update on public.mpe_schedule to authenticated;
create policy owner_only on public.mpe_stock_moves for all to authenticated using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create policy owner_only on public.mpe_requirements for all to authenticated using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create policy owner_only on public.mpe_schedule for all to authenticated using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);

-- Serialize movements per product. Quantities use hundredths, as in the quoting module.
create function public.mpe_inventory_guard() returns trigger language plpgsql set search_path='' as $$
declare u text; q integer;
begin
 if tg_table_name='mpe_materials' then
  if (new.unit<>old.unit or new.category='Robocizna') and
  (exists(select from public.mpe_stock_moves where material_id=old.id) or exists(select from public.mpe_requirements where material_id=old.id))
  then raise exception 'material_in_use';end if;
  return new;
 end if;
 select unit into u from public.mpe_materials where id=new.material_id and category<>'Robocizna' for update;
 if u is null then raise exception 'invalid_material';end if;
 if tg_table_name='mpe_stock_moves' then
  q:=new.delta;
  if q+(select coalesce(sum(delta),0) from public.mpe_stock_moves where material_id=new.material_id)<0 then raise exception 'insufficient_stock';end if;
  if q>0 and new.project_id is not null and q+(select coalesce(sum(delta),0) from public.mpe_stock_moves where material_id=new.material_id and project_id=new.project_id)>0 then raise exception 'excess_return';end if;
 else q:=new.quantity;end if;
 if u in ('szt.','pkt','kpl.') and mod(q,100)<>0 then raise exception 'whole_units';end if;
 return new;
end $$;
revoke execute on function public.mpe_inventory_guard() from public,anon,authenticated;
create trigger inventory_check before insert on public.mpe_stock_moves for each row execute function public.mpe_inventory_guard();
create trigger inventory_check before insert or update on public.mpe_requirements for each row execute function public.mpe_inventory_guard();
create trigger inventory_unit before update of unit,category on public.mpe_materials for each row execute function public.mpe_inventory_guard();
