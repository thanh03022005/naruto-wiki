/**
 * CẤU HÌNH KẾT NỐI CHUNG (Supabase Free Tier)
 * --------------------------------------------
 * - Để chạy cục bộ trên máy (chưa deploy): để trống hai dòng URL và ANON_KEY.
 * - Để mở cho nhiều người cùng sửa & upload MP4 miễn phí:
 *   1. Làm theo file DEPLOY.md (mất ~5 phút, không cần thẻ tín dụng).
 *   2. Dán Project URL và anon public key vào bên dưới.
 */
window.APP_CONFIG = {
  // Ví dụ: 'https://abcdefghijklmno.supabase.co'
  SUPABASE_URL: 'https://hgesbulqhkakmrcxehea.supabase.co',

  // Khóa "anon" / "public" (an toàn để đặt phía client khi dùng nội bộ)
  SUPABASE_ANON_KEY: 'sb_publishable_NngObWFkMZfq1Fn3PYuMbw_znlm41vG',

  // Tên bucket lưu video MP4 trên Supabase Storage (tạo sẵn bởi supabase-schema.sql)
  STORAGE_BUCKET: 'quest-videos',

  // Giới hạn dung lượng upload MP4 (gói Supabase Free hỗ trợ tối đa 50 MB / file)
  MAX_VIDEO_MB: 50
};
