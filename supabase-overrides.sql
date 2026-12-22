-- ============================================================================
-- BẢNG TÙY CHỈNH TÊN NHIỆM VỤ & PHẦN THƯỞNG (CHO TEAM TỰ SỬA TRÊN WEB)
-- Cách dùng: Mở Supabase Dashboard -> SQL Editor -> New query -> Dán hết -> Run
-- ============================================================================

create table if not exists public.quest_overrides (
  quest_id     text primary key,
  title        text,
  description  text,
  counter      text,
  edited       boolean,
  rewards      jsonb,
  rewards_note text,
  updated_by   text not null default 'Ẩn danh',
  updated_at   timestamptz not null default now()
);

grant select, insert, update, delete on table public.quest_overrides to anon, authenticated;

alter table public.quest_overrides enable row level security;

drop policy if exists "Open read overrides" on public.quest_overrides;
create policy "Open read overrides"
  on public.quest_overrides for select
  using (true);

drop policy if exists "Open insert overrides" on public.quest_overrides;
create policy "Open insert overrides"
  on public.quest_overrides for insert
  with check (true);

drop policy if exists "Open update overrides" on public.quest_overrides;
create policy "Open update overrides"
  on public.quest_overrides for update
  using (true)
  with check (true);

drop policy if exists "Open delete overrides" on public.quest_overrides;
create policy "Open delete overrides"
  on public.quest_overrides for delete
  using (true);

do $$
begin
  alter publication supabase_realtime add table public.quest_overrides;
exception
  when duplicate_object then null;
end $$;
