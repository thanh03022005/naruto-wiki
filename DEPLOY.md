# Hướng dẫn deploy miễn phí cho nhiều người cùng sửa & upload MP4

Hệ thống dùng **Cloudflare Pages / Netlify** (hosting miễn phí) + **Supabase Free Tier** (database Postgres + đồng bộ realtime + Storage upload MP4). Tổng chi phí: **0 đồng / tháng**, không cần VPS.

---

## Bước 1 — Tạo backend miễn phí trên Supabase (~3 phút)
1. Vào [supabase.com](https://supabase.com) → đăng nhập (bằng GitHub hoặc Google) → bấm **New project**.
2. Chọn tên project (ví dụ `ninja-quest-guide`), đặt mật khẩu database, chọn vùng gần Việt Nam (**Singapore**), bấm **Create new project**.
3. Đợi ~1 phút tạo xong, vào mục **SQL Editor** → **New query**.
4. Mở file `supabase-schema.sql` trong thư mục này, copy toàn bộ nội dung dán vào → bấm **Run**.
   - Nó tự tạo bảng `quest_guides`, bảng lịch sử `quest_guide_history`, bật **Realtime**, và tạo bucket `quest-videos` cho phép upload `.mp4` (tối đa **50 MB / file** trên gói Free).

## Bước 2 — Điền thông tin kết nối vào `config.js`
1. Trong Supabase Dashboard, vào **Project Settings → API** (hoặc nút **Connect**).
2. Copy:
   - **Project URL** (dạng `https://xxxx.supabase.co`)
   - **anon / public key** (chuỗi dài bắt đầu bằng `eyJ...` hoặc `sb_publishable_...`)
3. Mở file `config.js` và điền vào:
```js
window.APP_CONFIG = {
  SUPABASE_URL: 'https://xxxx.supabase.co',
  SUPABASE_ANON_KEY: 'DAN_ANON_KEY_VAO_DAY',
  STORAGE_BUCKET: 'quest-videos',
  MAX_VIDEO_MB: 50
};
```

## Bước 3 — Deploy web lên mạng miễn phí (~1 phút)
Chọn **1 trong 2 cách**:
- **Netlify Drop (nhanh nhất)**: Vào [app.netlify.com/drop](https://app.netlify.com/drop) → kéo thả **nguyên thư mục `ninja-quest-guide`** vào → xong! Bạn có ngay link `https://...netlify.app` để gửi cả team.
- **Cloudflare Pages**: Vào Cloudflare Dashboard → **Workers & Pages → Create → Pages → Upload assets** → upload thư mục `ninja-quest-guide` → có link `https://...pages.dev` (băng thông không giới hạn!).

## Mẹo dùng cho team nội bộ
- Ai vào link cũng có thể đặt **tên hiển thị** (góc trên bên phải) để trang ghi lại *ai vừa sửa nhiệm vụ nào*.
- Khi 2 người mở sửa cùng 1 nhiệm vụ, nếu người kia lưu trước thì web sẽ **cảnh báo xung đột** (không bị ghi đè mất bài nhau).
- Mỗi lần lưu đều tự tạo **lịch sử phiên bản** → bấm nút **Lịch sử** trên từng nhiệm vụ để xem lại hoặc **khôi phục bản cũ**.
- Gói Supabase Free có **1 GB Storage** và giới hạn **50 MB / file MP4**. Nếu video dài/nặng hơn, có thể nén nhẹ (ví dụ HandBrake 720p) hoặc up lên YouTube (chế độ *Không công khai*) rồi dán link trực tiếp — không tốn dung lượng!
- Khi muốn gửi link **chỉ xem** cho người chơi ngoài team, thêm `?readonly=1` vào cuối URL.
- **Lưu ý bảo mật khi chuyển ra public**: hiện chế độ đang mở tự do nội bộ (ai có link đều sửa được). Khi nào muốn khóa quyền sửa bằng mật khẩu / tài khoản, báo mình bật Supabase Auth + RLS chỉ cho admin/editor ghi là xong!
