create table public.mpe_materials (
 id uuid primary key default gen_random_uuid(),
 name text not null check(length(btrim(name)) between 1 and 120),
 category text not null check(category in ('Przewody','Puszki','Osprzęt','Zabezpieczenia','Rozdzielnice','Inne','Robocizna')),
 unit text not null check(unit in ('szt.','pkt','m','m²','godz.','kpl.','usł.')),
 purchase integer not null check(purchase between 0 and 100000000),
 margin integer not null check(margin between 0 and 9999),
 rate integer not null check(rate between 0 and 100000000),
 check(case when category='Robocizna' then purchase=0 and margin=0 and rate>0
       else purchase>0 and rate=0 and purchase::bigint*10000<=100000000::bigint*(10000-margin) end)
);
create unique index mpe_material_name on public.mpe_materials(lower(btrim(name)),unit,category);
alter table public.mpe_materials enable row level security;
revoke all on public.mpe_materials from public,anon,authenticated;
grant select,insert,update,delete on public.mpe_materials to authenticated;
create policy owner_only on public.mpe_materials for all to authenticated
 using ((select auth.uid())='18bd25fc-b014-4849-a321-9a4000376418'::uuid);
create trigger mpe_audit_write after insert or update or delete on public.mpe_materials
 for each row execute function public.mpe_audit_change();

-- Store purchase totals in the private column already used by the quote acceptance screen.
create function public.mpe_check_initial_costs() returns trigger language plpgsql set search_path='' as $$
begin
 if new.item_costs is not null and
 (cardinality(new.item_costs)<>jsonb_array_length(new.items) or array_ndims(new.item_costs)<>1
 or array_lower(new.item_costs,1)<>1 or exists(select from unnest(new.item_costs) x where x<0 or x>999999999))
 then raise exception 'Invalid quote costs';end if;
 return new;
end $$;
revoke all on function public.mpe_check_initial_costs() from public,anon,authenticated;
create trigger mpe_check_initial_costs before insert on public.mpe_quotes for each row execute function public.mpe_check_initial_costs();
grant insert(item_costs) on public.mpe_quotes to authenticated;
