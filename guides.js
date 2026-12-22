/**
 * FILE NỘI DUNG HƯỚNG DẪN & VIDEO ĐÍNH KÈM
 * ----------------------------------------
 * Cách cập nhật:
 *   Cách 1 (Khuyên dùng): Mở trang `index.html`, bấm nút "Sửa hướng dẫn" trên từng nhiệm vụ,
 *   nhập cách làm & gắn link video (YouTube, Google Drive, file .mp4 trong thư mục videos/...).
 *   Sau đó bấm nút "Lưu & Xuất" -> "Tải guides.js" rồi ghi đè file này!
 *
 *   Cách 2 (Sửa tay): Thêm phần tử theo mã nhiệm vụ (ví dụ "A1", "B6", "P1.1") bên dưới:
 *
 *   "A1": {
 *     steps: "1. Mở trang chủ và bấm **Tạo nhân vật**.\n2. Chọn tên và hệ yêu thích.\n> Mẹo: Nên kiểm tra kỹ tên nhân vật vì không đổi được sau.",
 *     note: "Cần làm đầu tiên",
 *     videos: [
 *       { title: "Video hướng dẫn A1", url: "https://www.youtube.com/watch?v=VIDEO_ID" }
 *       // Hoặc file local: { title: "Demo nội bộ", url: "videos/a1.mp4" }
 *     ]
 *   }
 */
window.QUEST_GUIDES = {};
