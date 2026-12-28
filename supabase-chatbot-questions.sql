-- ============================================================================
-- BẢNG LƯU CÂU HỎI CHATBOT CHƯA TRẢ LỜI ĐƯỢC (ĐỂ GỬI TỔNG HỢP DISCORD MỖI NGÀY)
-- Cách dùng: Mở Supabase Dashboard -> SQL Editor -> New query -> Dán hết -> Run
-- ============================================================================

create table if not exists public.chatbot_questions (
  id         bigserial primary key,
  question   text not null,
  match_type text not null default 'unanswered',
  bot_answer text not null default '',
  page_path  text not null default '',
  status     text not null default 'open',
  created_at timestamptz not null default now()
);

alter table public.chatbot_questions
  add column if not exists bot_answer text not null default '';

create index if not exists idx_chatbot_questions_status_created
  on public.chatbot_questions (status, created_at desc);

grant select, insert, update on table public.chatbot_questions to anon, authenticated;
grant usage, select on sequence public.chatbot_questions_id_seq to anon, authenticated;

alter table public.chatbot_questions enable row level security;

drop policy if exists "Open read chatbot questions" on public.chatbot_questions;
create policy "Open read chatbot questions"
  on public.chatbot_questions for select
  using (true);

drop policy if exists "Open insert chatbot questions" on public.chatbot_questions;
create policy "Open insert chatbot questions"
  on public.chatbot_questions for insert
  with check (true);

drop policy if exists "Open update chatbot questions" on public.chatbot_questions;
create policy "Open update chatbot questions"
  on public.chatbot_questions for update
  using (true)
  with check (true);
