-- ============================================================================
-- BẢNG GIÁ NÂNG CẤP ĐỒNG HÀNH (CHUNG THEO HẠNG A/S/SS/SSS + ĐỒNG HÀNH ĐẶC BIỆT)
-- Cách dùng: Mở Supabase Dashboard -> SQL Editor -> New query -> Dán hết -> Run
-- ============================================================================

create table if not exists public.partner_upgrade_costs (
  cost_key       text primary key,
  kind           text not null default 'tier',
  tier           text not null default 'S',
  character_name text not null default '',
  tiers          jsonb not null default '[]'::jsonb,
  updated_by     text not null default 'Ẩn danh',
  updated_at     timestamptz not null default now()
);

grant select, insert, update, delete on table public.partner_upgrade_costs to anon, authenticated;

alter table public.partner_upgrade_costs enable row level security;

drop policy if exists "Open read partner costs" on public.partner_upgrade_costs;
create policy "Open read partner costs"
  on public.partner_upgrade_costs for select
  using (true);

drop policy if exists "Open insert partner costs" on public.partner_upgrade_costs;
create policy "Open insert partner costs"
  on public.partner_upgrade_costs for insert
  with check (true);

drop policy if exists "Open update partner costs" on public.partner_upgrade_costs;
create policy "Open update partner costs"
  on public.partner_upgrade_costs for update
  using (true)
  with check (true);

drop policy if exists "Open delete partner costs" on public.partner_upgrade_costs;
create policy "Open delete partner costs"
  on public.partner_upgrade_costs for delete
  using (true);

do $$
begin
  alter publication supabase_realtime add table public.partner_upgrade_costs;
exception
  when duplicate_object then null;
end $$;
