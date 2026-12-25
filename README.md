# Naruto Wiki · Cẩm Nang, Nhiệm Vụ & Video

Trang web tĩnh (thuần HTML/CSS/JS, không cần build tool). Có thể mở trực tiếp `index.html` hoặc deploy lên Netlify / Cloudflare Pages / GitHub Pages.

## 1. Các trang chính
- **`index.html`** — **Wiki tổng hợp** (80 trang chia theo 6 danh mục: *Trang chủ & Bắt đầu*, *Thông tin cơ bản*, *Shop & Đấu trường*, *Chiêu mộ đồng hành*, *Phân tích đồng hành*, *Khác*).
  - Trang **Lộ Trình Theo Mốc Level (`p10b`)**: timeline tương tác `Lv 1 → 50 → 70 → 85 → 90 → 100 → 110 → 120` có tick tiến độ.
  - Trang **Build Đồng hành (`p40`)**: bảng tổng quan Trang bị Lục Đạo (Lv 50 / 90 / 100), 4 nhóm build (*Main*, *Full Sát Thương*, *Không có CC*, *Tank Dame có CC*), chip đồng hành bấm nhảy thẳng sang bài phân tích tương ứng.
  - Trang **Tier List Đồng Hành (`p40c`)**: tách **3 bảng riêng (PvP / Đánh Boss / Early–Mid)** + tag phối hợp/khắc chế + tự chỉnh hạng lưu local.
  - Đầy đủ bài **Phân tích đồng hành (`p41`–`p80`)** cho toàn bộ **13 SSS**, **26 SS** và **Hanzo S** (thẻ kỹ năng, Ưu/Nhược điểm, nút mở nhanh **Giá nâng bậc** & **Duo Builder**).
  - Công cụ **Tính Build & Ghép cặp Đồng hành (`p40b` — Duo Builder)**: tính tài nguyên nâng bậc, Huyết kế, gợi ý Đồng hành 2 theo % tương thích Thiên phú, **lưu preset**, **so sánh ngang**, **máy tính ngân sách**, đánh dấu đã sở hữu và **copy link chia sẻ** (`#page-p40b&duo=...`).
- **`quests.html`** — **Cẩm nang 119 Nhiệm vụ & Phần thưởng** (Giai đoạn 1, 2 & 3; tìm kiếm, lọc theo phần thưởng, checklist, sửa hướng dẫn, đính kèm video, lịch sử phiên bản).
- **`videos.html`** — **Thư viện Video** (nhúng YouTube, Vimeo, Google Drive, MP4/WebM trực tiếp).

## 2. Cấu trúc file chính
- `wiki.js` / `wiki.css` / `wiki-data.js` — Giao diện, logic và dữ liệu Wiki + Duo Builder
- `partner-defaults.js` — Chi phí nâng cấp đồng hành mặc định
- `app.js` / `styles.css` / `quests-data.js` / `guides.js` — Cẩm nang nhiệm vụ & phần thưởng
- `videos.js` — Thư viện video
- `sync.js` / `config.js` — Đồng bộ Supabase Free Tier (realtime + lịch sử + upload MP4)
- `supabase-*.sql` — Schema cơ sở dữ liệu (bao gồm mẫu `supabase-auth-rls.sql` để khóa quyền ghi khi public)
- `images/` — Toàn bộ ảnh local của Wiki
- `manifest.webmanifest` / `favicon.svg` — Hỗ trợ cài đặt nhanh trên điện thoại (PWA)

## 3. Phím tắt & Mẹo sử dụng
- **`Ctrl + K`** (hoặc **`/`**) trên trang Wiki để nhảy nhanh vào ô tìm kiếm.
- **`←` / `→` / `Esc`** để chuyển hoặc đóng ảnh phóng to (Lightbox).
- Thêm **`?readonly=1`** vào cuối URL để ẩn nút chỉnh sửa khi gửi cho người xem ngoài team.
- Khi muốn khóa quyền ghi trên Supabase cho public, bật **Supabase Auth**, tạo tài khoản admin rồi chạy file `supabase-auth-rls.sql` trong SQL Editor. Xem hướng dẫn deploy tại [DEPLOY.md](DEPLOY.md).
