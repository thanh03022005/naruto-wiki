-- Mẫu khóa quyền ghi trên Supabase khi chuyển trang web ra public.
-- Chỉ chạy trong SQL Editor sau khi đã bật Supabase Auth và tạo tài khoản admin.
-- Người dùng chưa đăng nhập vẫn ĐỌC được toàn bộ dữ liệu bình thường.

-- 1) Danh sách tài khoản được phép chỉnh sửa (admin/editor)
create table if not exists public.wiki_editors (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'editor',
  created_at timestamptz not null default now()
);

alter table public.wiki_editors enable row level security;

drop policy if exists "editors_read_self" on public.wiki_editors;
create policy "editors_read_self"
  on public.wiki_editors for select
  to authenticated
  using (auth.uid() = user_id);

-- Hàm tiện ích kiểm tra quyền ghi
create or replace function public.is_wiki_editor()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.wiki_editors where user_id = auth.uid()
  );
$$;

-- 2) Siết quyền ghi trên các bảng chính (mọi người đọc, chỉ editor ghi)
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'quest_guides',
    'quest_guide_history',
    'quest_overrides',
    'partner_upgrade_costs'
  ] loop
    if exists (select 1 from pg_tables where schemaname = 'public' and tablename = tbl) then
      execute format('alter table public.%I enable row level security', tbl);
      execute format('drop policy if exists "public_read" on public.%I', tbl);
      execute format('create policy "public_read" on public.%I for select using (true)', tbl);
      execute format('drop policy if exists "editor_write" on public.%I', tbl);
      execute format(
        'create policy "editor_write" on public.%I for all to authenticated using (public.is_wiki_editor()) with check (public.is_wiki_editor())',
        tbl
      );
    end if;
  end loop;
end $$;

-- 3) Sau khi tạo user trong Supabase Authentication -> Users, cấp quyền bằng lệnh:
-- insert into public.wiki_editors (user_id, role) values ('<UUID_CUA_ADMIN>', 'admin');
