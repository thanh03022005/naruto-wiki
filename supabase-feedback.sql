-- ============================================================================
-- BẢNG GÓP Ý (FEEDBACK) CHO CẨM NANG NHIỆM VỤ
-- Cách dùng: Mở Supabase Dashboard -> SQL Editor -> New query -> Dán hết -> Run
-- ============================================================================

create table if not exists public.quest_feedback (
  id         bigserial primary key,
  quest_id   text,
  category   text not null default 'tip',
  message    text not null,
  sender     text not null default 'Ẩn danh',
  status     text not null default 'open',
  reply      text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_quest_feedback_created
  on public.quest_feedback (created_at desc);

grant select, insert, update, delete on table public.quest_feedback to anon, authenticated;
grant usage, select on sequence public.quest_feedback_id_seq to anon, authenticated;

alter table public.quest_feedback enable row level security;

drop policy if exists "Open read feedback" on public.quest_feedback;
create policy "Open read feedback"
  on public.quest_feedback for select
  using (true);

drop policy if exists "Open insert feedback" on public.quest_feedback;
create policy "Open insert feedback"
  on public.quest_feedback for insert
  with check (true);

drop policy if exists "Open update feedback" on public.quest_feedback;
create policy "Open update feedback"
  on public.quest_feedback for update
  using (true)
  with check (true);

drop policy if exists "Open delete feedback" on public.quest_feedback;
create policy "Open delete feedback"
  on public.quest_feedback for delete
  using (true);

do $$
begin
  alter publication supabase_realtime add table public.quest_feedback;
exception
  when duplicate_object then null;
end $$;
