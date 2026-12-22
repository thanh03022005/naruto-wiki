-- ============================================================================
-- SCHEMA SUPABASE CHO CẨM NANG NHIỆM VỤ (CHẾ ĐỘ MỞ TỰ DO NỘI BỘ + UPLOAD MP4)
-- Cách dùng: Mở Supabase Dashboard -> SQL Editor -> New query -> Dán hết -> Run
-- ============================================================================

-- 1. Bảng lưu hướng dẫn hiện tại của từng nhiệm vụ
create table if not exists public.quest_guides (
  quest_id   text primary key,
  steps      text not null default '',
  note       text not null default '',
  videos     jsonb not null default '[]'::jsonb,
  updated_by text not null default 'Ẩn danh',
  version    integer not null default 1,
  updated_at timestamptz not null default now()
);

-- 2. Bảng lịch sử phiên bản (tự lưu bản cũ mỗi lần có người sửa -> không lo mất bài)
create table if not exists public.quest_guide_history (
  id         bigserial primary key,
  quest_id   text not null,
  steps      text not null default '',
  note       text not null default '',
  videos     jsonb not null default '[]'::jsonb,
  updated_by text not null default 'Ẩn danh',
  version    integer not null default 1,
  created_at timestamptz not null default now()
);

create index if not exists idx_quest_guide_history_qid
  on public.quest_guide_history (quest_id, created_at desc);

-- 3. Cấp quyền API & bật Row Level Security (mở tự do cho team nội bộ)
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on table public.quest_guides to anon, authenticated;
grant select, insert on table public.quest_guide_history to anon, authenticated;
grant usage, select on sequence public.quest_guide_history_id_seq to anon, authenticated;

alter table public.quest_guides enable row level security;
alter table public.quest_guide_history enable row level security;

drop policy if exists "Open read guides" on public.quest_guides;
create policy "Open read guides"
  on public.quest_guides for select
  using (true);

drop policy if exists "Open insert guides" on public.quest_guides;
create policy "Open insert guides"
  on public.quest_guides for insert
  with check (true);

drop policy if exists "Open update guides" on public.quest_guides;
create policy "Open update guides"
  on public.quest_guides for update
  using (true)
  with check (true);

drop policy if exists "Open delete guides" on public.quest_guides;
create policy "Open delete guides"
  on public.quest_guides for delete
  using (true);

drop policy if exists "Open read history" on public.quest_guide_history;
create policy "Open read history"
  on public.quest_guide_history for select
  using (true);

drop policy if exists "Open insert history" on public.quest_guide_history;
create policy "Open insert history"
  on public.quest_guide_history for insert
  with check (true);

-- 4. Bật Realtime để mọi người đang mở trang thấy cập nhật tức thì
do $$
begin
  alter publication supabase_realtime add table public.quest_guides;
exception
  when duplicate_object then null;
end $$;

-- 5. Tạo Storage bucket public để upload trực tiếp video .mp4 / .webm / .ogg / .mov
-- (Gói Free giới hạn tối đa 50 MB mỗi file = 52428800 bytes)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'quest-videos',
  'quest-videos',
  true,
  52428800,
  array['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 52428800,
  allowed_mime_types = array['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'];

-- Quyền xem & upload video trong bucket quest-videos (mở cho nội bộ)
drop policy if exists "Public read quest videos" on storage.objects;
create policy "Public read quest videos"
  on storage.objects for select
  using (bucket_id = 'quest-videos');

drop policy if exists "Open upload quest videos" on storage.objects;
create policy "Open upload quest videos"
  on storage.objects for insert
  with check (bucket_id = 'quest-videos');

-- 6. Bảng góp ý người chơi / team nội bộ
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

-- 7. Bảng chỉnh sửa tên nhiệm vụ & phần thưởng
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

-- 8. Bảng giá nâng cấp đồng hành (chung theo hạng + ngoại lệ đồng hành đặc biệt)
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
create policy "Open read partner costs" on public.partner_upgrade_costs for select using (true);

drop policy if exists "Open insert partner costs" on public.partner_upgrade_costs;
create policy "Open insert partner costs" on public.partner_upgrade_costs for insert with check (true);

drop policy if exists "Open update partner costs" on public.partner_upgrade_costs;
create policy "Open update partner costs" on public.partner_upgrade_costs for update using (true) with check (true);

drop policy if exists "Open delete partner costs" on public.partner_upgrade_costs;
create policy "Open delete partner costs" on public.partner_upgrade_costs for delete using (true);

do $$
begin
  alter publication supabase_realtime add table public.partner_upgrade_costs;
exception
  when duplicate_object then null;
end $$;
