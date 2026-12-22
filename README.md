# Hướng dẫn sử dụng trang Cẩm nang Nhiệm vụ & Phần thưởng

Trang web tĩnh (mở trực tiếp `index.html` không cần cài đặt server).

## 1. Cấu trúc thư mục
- `index.html` — Giao diện chính
- `styles.css` — Giao diện / chủ đề màu (tối & sáng)
- `quests-data.js` — Toàn bộ **103 nhiệm vụ** và phần thưởng (Giai đoạn 1 & Giai đoạn 2)
- `guides.js` — Nơi lưu **cách làm** và **video đính kèm** do bạn viết
- `app.js` — Xử lý tìm kiếm, lọc, trình sửa hướng dẫn, nhúng video, tổng hợp thưởng
- `videos/` — (Tùy chọn) Thư mục chứa file video `.mp4` / `.webm` nội bộ nếu bạn không upload lên YouTube

## 2. Cách viết hướng dẫn & gắn video
1. Mở `index.html` bằng trình duyệt.
2. Bấm **Sửa hướng dẫn** trên bất kỳ nhiệm vụ nào để nhập:
   - **Cách làm**: hỗ trợ định dạng đơn giản (`**in đậm**`, `*in nghiêng*`, `` `code` ``, `1. ` bước đánh số, `- ` gạch đầu dòng, `> ` ghi chú/mẹo, link `[tên](https://...)`).
   - **Nhãn lưu ý ngắn**: ví dụ `Cần VIP5`, `Mẹo nhanh`, `Quan trọng`.
   - **Video hướng dẫn** (có thể gắn nhiều video cho 1 nhiệm vụ):
     - YouTube (`youtube.com/watch?v=...`, `youtu.be/...`, `youtube.com/shorts/...`) → tự động nhúng phát trực tiếp
     - Vimeo, Google Drive (`drive.google.com/file/d/.../view`) → tự động nhúng xem trước
     - Link/đường dẫn file video trực tiếp (`.mp4`, `.webm`, `.ogg`, ví dụ `videos/b6.mp4`) → tự động tạo trình phát `<video>`
     - Link khác (TikTok, Facebook...) → hiện nút mở video đẹp mắt
3. Mọi chỉnh sửa **tự động lưu trong trình duyệt (`localStorage`)** ngay lập tức.

## 3. Cách lưu cố định để gửi cho người khác
1. Bấm nút **Lưu & Xuất** trên thanh công cụ.
2. Bấm **Tải file `guides.js`** và chép đè vào file `guides.js` cạnh `index.html`.
3. Gửi cả thư mục (hoặc upload lên GitHub Pages / Netlify / Cloudflare Pages).
4. Khi gửi cho người xem, bạn có thể thêm `?readonly=1` vào cuối URL để ẩn nút chỉnh sửa.

> **Lưu ý về vật phẩm trùng mã `#5`**: Trong dữ liệu gốc, mã `#5` xuất hiện cho cả **Lễ Kim** và **Kiếm Kusanagi** — bảng *Tổng hợp phần thưởng* tách riêng theo cặp `(tên, mã)` để không cộng gộp sai.
