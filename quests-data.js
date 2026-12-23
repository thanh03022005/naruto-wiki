/**
 * Dữ liệu toàn bộ 119 nhiệm vụ và phần thưởng (Giai đoạn 1, 2 & 3).
 * Không cần sửa file này khi viết hướng dẫn — hãy dùng nút "Sửa hướng dẫn" trên trang web
 * rồi tải về `guides.js`, hoặc chỉnh trực tiếp file `guides.js`.
 */
window.QUEST_PHASES = [
  {
    id: 'p1',
    name: 'Giai đoạn 1 · Khởi động',
    shortName: 'GĐ 1 · Khởi động',
    description: 'Các nhóm nhiệm vụ khởi đầu, lên cấp, sức mạnh, hoạt động, PvP và thử thách chéo.'
  },
  {
    id: 'p2',
    name: 'Giai đoạn 2 · Thăng tiến',
    shortName: 'GĐ 2 · Thăng tiến',
    description: '5 chương thăng tiến tích lũy điểm thưởng và mảnh Thẻ chiêu mộ [Obito Cuồng Nộ].'
  },
  {
    id: 'p3',
    name: 'Giai đoạn 3 · Hồi kết',
    shortName: 'GĐ 3 · Hồi kết',
    description: '15 nhiệm vụ Hồi kết và mốc tổng kết H.M thưởng Khế ước Bát Vĩ, Khế ước Cửu Vĩ & Thức tỉnh Susanoo Indra.'
  }
];

window.QUEST_GROUPS = [
  { id: 'A', phaseId: 'p1', title: 'Nhóm A. Khởi đầu', shortTitle: 'A. Khởi đầu', schedule: 'mở ngày 1' },
  { id: 'B', phaseId: 'p1', title: 'Nhóm B. Đường lên cấp', shortTitle: 'B. Đường lên cấp', schedule: 'mở ngày 1–3' },
  { id: 'BL', phaseId: 'p1', title: 'Nhóm B. Mốc cấp độ (BL10–BL120)', shortTitle: 'BL. Mốc cấp độ', schedule: 'mở ngày 1–14' },
  { id: 'C', phaseId: 'p1', title: 'Nhóm C. Sức mạnh', shortTitle: 'C. Sức mạnh', schedule: 'mở ngày 2–5' },
  { id: 'D', phaseId: 'p1', title: 'Nhóm D. Hoạt động', shortTitle: 'D. Hoạt động', schedule: 'mở ngày 3–7' },
  { id: 'E', phaseId: 'p1', title: 'Nhóm E. PvP và xã hội', shortTitle: 'E. PvP & xã hội', schedule: 'mở ngày 4–10' },
  { id: 'F', phaseId: 'p1', title: 'Nhóm F. Thử thách chéo', shortTitle: 'F. Thử thách chéo', schedule: 'mở ngày 5–14' },
  { id: 'P1', phaseId: 'p2', title: 'Chương 1. Tăng tốc', shortTitle: 'Ch.1 Tăng tốc', schedule: 'Giai đoạn 2' },
  { id: 'P2', phaseId: 'p2', title: 'Chương 2. Bí Truyền', shortTitle: 'Ch.2 Bí Truyền', schedule: 'Giai đoạn 2' },
  { id: 'P3', phaseId: 'p2', title: 'Chương 3. Giác Ngộ', shortTitle: 'Ch.3 Giác Ngộ', schedule: 'Giai đoạn 2' },
  { id: 'P4', phaseId: 'p2', title: 'Chương 4. Tinh túy', shortTitle: 'Ch.4 Tinh túy', schedule: 'Giai đoạn 2' },
  { id: 'P5', phaseId: 'p2', title: 'Chương 5. Truy dấu Obito', shortTitle: 'Ch.5 Truy dấu Obito', schedule: 'Giai đoạn 2' },
  { id: 'H', phaseId: 'p3', title: 'Hồi kết', shortTitle: 'H. Hồi kết', schedule: 'Giai đoạn 3' }
];

// Helper tạo object phần thưởng gọn nhẹ
const r = (name, id, qty) => ({ name, id, qty });

window.QUESTS = [
  // ==================== GIAI ĐOẠN 1 · NHÓM A ====================
  {
    id: 'A1', groupId: 'A', phaseId: 'p1', title: 'Chào làng', edited: true,
    desc: 'Tạo nhân vật, chọn tên và hệ.',
    counter: 'identity/characters ×1',
    rewards: [r('Bạc', 2, 100000), r('Danh vọng', 6, 50000), r('Lễ Kim', 5, 100)]
  },
  {
    id: 'A3', groupId: 'A', phaseId: 'p1', title: 'Tân thủ', edited: true,
    desc: 'Hoàn thành 20 nhiệm vụ chính.',
    counter: 'quests.claim ×20',
    rewards: [r('Bạc', 2, 100000), r('Danh vọng', 6, 50000), r('Lễ Kim', 5, 1000), r('Điểm kỹ năng', 4, 10000)]
  },
  {
    id: 'A4', groupId: 'A', phaseId: 'p1', title: 'Hành trang', edited: true,
    desc: 'Di chuyển hoặc bán đồ trong Túi 10 lần.',
    counter: 'inventory.move/inventory.sell/inventory.layout ×10',
    rewards: [r('Lễ Kim', 5, 100), r('Thẻ biến hình [Shukaku Nhất Vĩ]', 180032, 10)]
  },
  {
    id: 'A5', groupId: 'A', phaseId: 'p1', title: 'Mua sắm', edited: true,
    desc: 'Mua 5 món ở Cửa hàng.',
    counter: 'shop.buy ×5',
    rewards: [r('Bạc', 2, 100000), r('Lễ Kim', 5, 100), r('Thẻ biến hình [Shukaku Nhất Vĩ]', 180032, 10)]
  },
  {
    id: 'A6', groupId: 'A', phaseId: 'p1', title: 'Điểm danh', edited: true,
    desc: 'Điểm danh 3 ngày.',
    counter: 'checkin.days ×3',
    rewards: [r('Lễ Kim', 5, 5000)]
  },
  {
    id: 'A7', groupId: 'A', phaseId: 'p1', title: 'Quà online', edited: true,
    desc: 'Nhận 3 quà online.',
    counter: 'online-gift.tiers.claim ×3',
    rewards: [r('Bạc', 2, 1000000), r('Kinh nghiệm', 1, 500000)]
  },

  // ==================== GIAI ĐOẠN 1 · NHÓM B ====================
  {
    id: 'B1', groupId: 'B', phaseId: 'p1', title: 'Ải đầu', edited: true,
    desc: 'Thắng 5 ải Chiến dịch.',
    counter: 'campaigns.run.finish ×5',
    rewards: [r('Điểm kỹ năng', 4, 10000)]
  },
  {
    id: 'B2', groupId: 'B', phaseId: 'p1', title: 'Chiến dịch liên tiếp', edited: true,
    desc: 'Thắng 10 lượt Chiến dịch.',
    counter: 'campaigns.run.finish ×10',
    rewards: [r('Điểm kỹ năng', 4, 10000), r('Danh vọng', 6, 100000), r('Lễ Kim', 5, 100), r('Bạc', 2, 100000)]
  },
  {
    id: 'B3', groupId: 'B', phaseId: 'p1', title: 'Quà ải', edited: true,
    desc: 'Nhận quà lần đầu vượt ải 3 lần.',
    counter: 'campaigns.result/campaigns.result.cards ×3',
    rewards: [r('Điểm chiêu mộ', 22, 1000), r('Điểm Nhẫn Giả', 24, 1000)]
  },
  {
    id: 'B4', groupId: 'B', phaseId: 'p1', title: 'Làm mới', edited: true,
    desc: 'Làm mới một ải phó bản (cần VIP5).',
    counter: 'campaigns.reset ×1',
    rewards: [r('Bạc', 2, 100000), r('Lễ Kim', 5, 500)]
  },
  {
    id: 'B5', groupId: 'B', phaseId: 'p1', title: 'Bản đồ thế giới', edited: true,
    desc: 'Thắng 100 lần ải phó bản trên bản đồ thế giới.',
    counter: 'dungeons.finish ×100',
    rewards: [r('Lễ Kim', 5, 100), r('Danh vọng', 6, 100000), r('Bạc', 2, 100000), r('Điểm kỹ năng', 4, 10000)]
  },
  {
    id: 'B6', groupId: 'B', phaseId: 'p1', title: 'Cốt truyện', edited: true,
    desc: 'Thắng 5 trận Phó bản cốt truyện: đánh lại màn đã 5 sao hay Quét nhanh cũng tính.',
    counter: 'lượt thắng phó bản cốt truyện ×5, kể cả đánh lại và Quét nhanh (story_progress.clears)',
    rewards: [r('Thẻ Ấn chú', 250017, 100), r('Điểm Nhẫn Giả', 24, 10000), r('Điểm chiêu mộ', 22, 1000)]
  },
  {
    id: 'B7', groupId: 'B', phaseId: 'p1', title: 'Hoàn hảo', edited: true,
    desc: 'Đạt 3 sao 3 mục cốt truyện.',
    counter: 'story-dungeons.chapters.difficulties.perfect.claim ×3',
    rewards: [r('Bạc', 2, 1000000), r('Danh vọng', 6, 100000), r('Lễ Kim', 5, 200), r('Điểm kỹ năng', 4, 5000)]
  },
  {
    id: 'B8', groupId: 'B', phaseId: 'p1', title: 'Quét nhanh', edited: true,
    desc: 'Quét nhanh phó bản 10 lần.',
    counter: 'sweeps/sweep ×10',
    rewards: [r('Lễ Kim', 5, 150), r('Bạc', 2, 100000), r('Kinh nghiệm', 1, 500000)]
  },
  {
    id: 'B9', groupId: 'B', phaseId: 'p1', title: 'Tinh anh', edited: true,
    desc: 'Thắng 3 chương Tinh anh.',
    counter: 'elite.finish ×3',
    rewards: [r('Bạc', 2, 100000), r('Lễ Kim', 5, 100), r('Danh vọng', 6, 100000)]
  },
  {
    id: 'B10', groupId: 'B', phaseId: 'p1', title: 'Tháp', edited: true,
    desc: 'Leo tới tầng 15 Tháp.',
    counter: 'tower.finish ×15',
    rewards: [r('Tsukuyomi', 250200, 1000), r('Tinh túy lục đạo', 250701, 1000), r('Tinh túy vĩ thú', 250702, 1000), r('Linh thú quả', 250018, 10000)]
  },
  {
    id: 'B11', groupId: 'B', phaseId: 'p1', title: 'Thể lực', edited: true,
    desc: 'Mua thể lực một lần.',
    counter: 'vigour.buy ×1',
    rewards: [r('Lễ Kim', 5, 1000), r('Ramen: 200 tinh thần', 260033, 5)]
  },

  // ==================== GIAI ĐOẠN 1 · NHÓM BL (CẤP ĐỘ) ====================
  {
    id: 'BL10', groupId: 'BL', phaseId: 'p1', title: 'Cấp 10', edited: true,
    desc: 'Đạt cấp 10.',
    counter: 'cấp nhân vật ≥ 10',
    rewards: [r('Lễ Kim', 5, 100), r('Danh vọng', 6, 10000), r('Bạc', 2, 10000)]
  },
  {
    id: 'BL20', groupId: 'BL', phaseId: 'p1', title: 'Cấp 20', edited: true,
    desc: 'Đạt cấp 20.',
    counter: 'cấp nhân vật ≥ 20',
    rewards: [r('Lễ Kim', 5, 100), r('Danh vọng', 6, 10000), r('Điểm kỹ năng', 4, 10000), r('Điểm biến thân', 18, 10000)]
  },
  {
    id: 'BL30', groupId: 'BL', phaseId: 'p1', title: 'Cấp 30', edited: true,
    desc: 'Đạt cấp 30.',
    counter: 'cấp nhân vật ≥ 30',
    rewards: [r('Ngọc Bảo', 3, 10000), r('Lễ Kim', 5, 1000), r('Danh vọng', 6, 50000), r('Điểm Nhẫn Giả', 24, 25000), r('Điểm biến thân', 18, 25000)]
  },
  {
    id: 'BL40', groupId: 'BL', phaseId: 'p1', title: 'Cấp 40', edited: true,
    desc: 'Đạt cấp 40.',
    counter: 'cấp nhân vật ≥ 40',
    rewards: [r('Ngọc Bảo', 3, 15000), r('Lễ Kim', 5, 1000), r('Danh vọng', 6, 100000), r('Bạc', 2, 10000000), r('Kiếm Kusanagi', 5, 1)]
  },
  {
    id: 'BL50', groupId: 'BL', phaseId: 'p1', title: 'Cấp 50', edited: true,
    desc: 'Đạt cấp 50.',
    counter: 'cấp nhân vật ≥ 50',
    rewards: [r('Ngọc Bảo', 3, 20000), r('Bạc', 2, 10000000), r('Lễ Kim', 5, 2000), r('Danh vọng', 6, 100000), r('Kiếm Kusanagi', 5, 1), r('Khế ước A', 295102, 3)]
  },
  {
    id: 'BL60', groupId: 'BL', phaseId: 'p1', title: 'Cấp 60', edited: true,
    desc: 'Đạt cấp 60.',
    counter: 'cấp nhân vật ≥ 60',
    rewards: [r('Ngọc Bảo', 3, 25000), r('Lễ Kim', 5, 200), r('Danh vọng', 6, 100000), r('Điểm kỹ năng', 4, 75000), r('Điểm chiêu mộ', 22, 5000), r('Quyển chiêu mộ Đồng hành', 119736, 20000)]
  },
  {
    id: 'BL70', groupId: 'BL', phaseId: 'p1', title: 'Cấp 70', edited: true,
    desc: 'Đạt cấp 70.',
    counter: 'cấp nhân vật ≥ 70',
    rewards: [r('Ngọc Bảo', 3, 30000), r('Lễ Kim', 5, 5000), r('Danh vọng', 6, 100000), r('Bạc', 2, 10000000), r('Điểm kỹ năng', 4, 100000), r('Khế ước S', 295103, 5)]
  },
  {
    id: 'BL80', groupId: 'BL', phaseId: 'p1', title: 'Cấp 80', edited: true,
    desc: 'Đạt cấp 80.',
    counter: 'cấp nhân vật ≥ 80',
    rewards: [r('Ngọc Bảo', 3, 10000), r('Bạc', 2, 1000000000), r('Khế ước SS', 295104, 5), r('Danh vọng', 6, 10000000), r('Thiên địa ngọc bài', 119050, 300), r('Cuộn (SS)', 250504, 100)]
  },
  {
    id: 'BL90', groupId: 'BL', phaseId: 'p1', title: 'Cấp 90', edited: true,
    desc: 'Đạt cấp 90.',
    counter: 'cấp nhân vật ≥ 90',
    rewards: [r('Kiếm Hoàng Gia', 10004, 2), r('Khế ước SS', 295104, 5), r('Bạc', 2, 800000000), r('Ngọc vận mệnh', 119051, 200), r('Ngọc bội ba tầng', 119789, 5000), r('Danh vọng', 6, 20000000)]
  },
  {
    id: 'BL100', groupId: 'BL', phaseId: 'p1', title: 'Cấp 100', edited: true,
    desc: 'Đạt cấp 100.',
    counter: 'cấp nhân vật ≥ 100',
    rewards: [r('Kiếm Hoàng Gia', 10004, 1), r('Bạc', 2, 1000000000), r('Danh vọng', 6, 30000000), r('Tinh túy lục đạo', 250701, 10000), r('Tinh túy vĩ thú', 250702, 10000)]
  },
  {
    id: 'BL110', groupId: 'BL', phaseId: 'p1', title: 'Cấp 110', edited: false,
    desc: 'Đạt cấp 110.',
    counter: 'cấp nhân vật ≥ 110',
    rewards: [],
    rewardsNote: 'tính theo công thức'
  },
  {
    id: 'BL120', groupId: 'BL', phaseId: 'p1', title: 'Cấp 120', edited: false,
    desc: 'Đạt cấp 120.',
    counter: 'cấp nhân vật ≥ 120',
    rewards: [],
    rewardsNote: 'tính theo công thức'
  },

  // ==================== GIAI ĐOẠN 1 · NHÓM C ====================
  {
    id: 'C1', groupId: 'C', phaseId: 'p1', title: 'Kỹ năng', edited: true,
    desc: 'Nâng kỹ năng 10 lần.',
    counter: 'skills.upgrade/skills.node ×10',
    rewards: [r('Điểm kỹ năng', 4, 25000)]
  },
  {
    id: 'C2', groupId: 'C', phaseId: 'p1', title: 'Thiên phú', edited: true,
    desc: 'Học và nâng thiên phú 3 lần.',
    counter: 'skills.talents.learn/skills.talents.upgrade ×3',
    rewards: [r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Cuộn (SS)', 250504, 25)]
  },
  {
    id: 'C3', groupId: 'C', phaseId: 'p1', title: 'Kết ấn', edited: true,
    desc: 'Thắp ấn 10 lần.',
    counter: 'seals.try/seals.fast ×10',
    rewards: [r('Điểm kỹ năng', 4, 5000), r('Thẻ Ấn chú', 250017, 150)]
  },
  {
    id: 'C4', groupId: 'C', phaseId: 'p1', title: 'Chiêu mộ', edited: true,
    desc: 'Chiêu mộ 3 đồng hành.',
    counter: 'partners.recruit/partners.recruit-card/hire.pick/ninja-camp.recruit ×3',
    rewards: [r('Điểm chiêu mộ', 22, 1000), r('Bạc', 2, 100000), r('Danh vọng', 6, 100000), r('Lễ Kim', 5, 500), r('Ngọc Bảo', 3, 500)]
  },
  {
    id: 'C6', groupId: 'C', phaseId: 'p1', title: 'Nâng bậc', edited: true,
    desc: 'Nâng bậc đồng hành 3 lần.',
    counter: 'partners.upgrade ×3',
    rewards: [r('Cuộn (S)', 250503, 1), r('Danh vọng', 6, 1), r('Tinh túy lục đạo', 250701, 1), r('Tinh túy vĩ thú', 250702, 1), r('Bạc', 2, 1), r('Ngọc Bảo', 3, 1)]
  },
  {
    id: 'C7', groupId: 'C', phaseId: 'p1', title: 'Huấn luyện', edited: true,
    desc: 'Huấn luyện đồng hành 10 lần.',
    counter: 'fighters.train.free/fighters.train.paid ×10',
    rewards: [r('Phong Ấn Câu Ngọc', 119000, 500), r('Bạc', 2, 100000), r('Danh vọng', 6, 100000), r('Lễ Kim', 5, 100), r('Ngọc Bảo', 3, 200), r('Điểm chiêu mộ', 22, 2000)]
  },
  {
    id: 'C8', groupId: 'C', phaseId: 'p1', title: 'Cường hóa', edited: true,
    desc: 'Cường hóa trang bị 10 lần.',
    counter: 'equipment.enhance ×10',
    rewards: [r('Bạc', 2, 100000), r('Ngọc Bảo', 3, 1000), r('Lễ Kim', 5, 1000)]
  },
  {
    id: 'C9', groupId: 'C', phaseId: 'p1', title: 'Phẩm chất', edited: true,
    desc: 'Nâng phẩm chất trang bị 5 lần.',
    counter: 'equipment.quality.refine ×5',
    rewards: [r('Bạc', 2, 10000000), r('Ngọc Bảo', 3, 500), r('Lễ Kim', 5, 150)]
  },
  {
    id: 'C10', groupId: 'C', phaseId: 'p1', title: 'Hợp thành', edited: true,
    desc: 'Hợp thành 3 trang bị.',
    counter: 'forge.merge/recipes.craft ×3',
    rewards: [r('Kiếm Kusanagi', 5, 1), r('Bạc', 2, 100000), r('Danh vọng', 6, 10000)]
  },
  {
    id: 'C11', groupId: 'C', phaseId: 'p1', title: 'Đá quý', edited: true,
    desc: 'Khảm 3 viên ngọc.',
    counter: 'gems.inlay ×3',
    rewards: [r('Hộp Đá Quý Cấp 1', 250101, 5), r('Hộp Đá Quý Cấp 2', 250106, 5), r('Hộp Đá Quý Cấp 3', 250107, 5)]
  },
  {
    id: 'C12', groupId: 'C', phaseId: 'p1', title: 'Ghép ngọc', edited: true,
    desc: 'Ghép ngọc 3 lần.',
    counter: 'gems.merge/gems.merge-all ×3',
    rewards: [r('Hộp Đá Quý Cấp 3', 250107, 5), r('Hộp Đá Quý Cấp 1', 250101, 5), r('Hộp Đá Quý Cấp 2', 250106, 5)]
  },
  {
    id: 'C13', groupId: 'C', phaseId: 'p1', title: 'Bát môn', edited: true,
    desc: 'Dung hợp Bát môn 3 lần.',
    counter: 'bamen.lianjing.fuse/bamen.lianjing.fuse-all ×3',
    rewards: [r('Mảnh Bát Môn', 13, 500), r('Bạc', 2, 100000)]
  },
  {
    id: 'C14', groupId: 'C', phaseId: 'p1', title: 'Biến thân', edited: true,
    desc: 'Kích hoạt một dạng biến thân.',
    counter: 'transform.activate ×1',
    rewards: [r('Điểm biến thân', 18, 10000), r('Bạc', 2, 10000), r('Danh vọng', 6, 10000), r('Lễ Kim', 5, 50)]
  },
  {
    id: 'C15', groupId: 'C', phaseId: 'p1', title: 'Huyết kế', edited: true,
    desc: 'Nâng một mắt huyết kế.',
    counter: 'bloodline.level/bloodline.eye/bloodline.main ×1',
    rewards: [r('Điểm kỹ năng', 4, 10000), r('Danh vọng', 6, 10000), r('Bạc', 2, 100000), r('Lễ Kim', 5, 25)]
  },
  {
    id: 'C16', groupId: 'C', phaseId: 'p1', title: 'Thú', edited: true,
    desc: 'Mở một khế ước thú trong túi đồ để nhận thú, rồi cho thú ăn.',
    counter: 'thú nhận từ khế ước ×1 (sổ vật phẩm) + beasts.feed ×1',
    rewards: [r('Linh thú quả', 250018, 10000), r('Khế ước S', 295103, 5)]
  },
  {
    id: 'C17', groupId: 'C', phaseId: 'p1', title: 'Ashikase', edited: true,
    desc: 'Mở khóa Ashikase.',
    counter: 'ashikase.unlock ×1',
    rewards: [r('Mảnh Ashikase', 119738, 3)]
  },
  {
    id: 'C18', groupId: 'C', phaseId: 'p1', title: 'Truyền thừa', edited: true,
    desc: 'Truyền thừa Bát môn.',
    counter: 'bamen.inherit ×1',
    rewards: [r('Lễ Kim', 5, 100), r('Tinh túy lục đạo', 250701, 500), r('Tinh túy vĩ thú', 250702, 500)]
  },
  {
    id: 'C19', groupId: 'C', phaseId: 'p1', title: 'Dùng vật phẩm', edited: true,
    desc: 'Dùng 10 vật phẩm tiêu hao.',
    counter: 'items.use ×10',
    rewards: [r('Lễ Kim', 5, 50)]
  },
  {
    id: 'C20', groupId: 'C', phaseId: 'p1', title: 'Buff', edited: true,
    desc: 'Dùng 3 vật phẩm buff (thức ăn, thuốc…), từ túi đồ hay cửa sổ Buff đều tính.',
    counter: 'vật phẩm buff đã dùng ×3 (sổ vật phẩm)',
    rewards: [r('Túi thức ăn ngẫu nhiên', 259112, 20)]
  },

  // ==================== GIAI ĐOẠN 1 · NHÓM D ====================
  {
    id: 'D1', groupId: 'D', phaseId: 'p1', title: 'Quà VIP', edited: true,
    desc: 'Nhận quà VIP.',
    counter: 'vip.gifts.claim ×1',
    rewards: [r('Lễ Kim', 5, 100), r('Bạc', 2, 1000000), r('Danh vọng', 6, 100000), r('Điểm kỹ năng', 4, 50000), r('Điểm biến thân', 18, 25000), r('Điểm chiêu mộ', 22, 1000)]
  },
  {
    id: 'D2', groupId: 'D', phaseId: 'p1', title: 'Nông trại', edited: true,
    desc: 'Làm 10 việc ở Nông trại.',
    counter: 'farm.fields/farm.chest/farm.tree ×10',
    rewards: [r('Bạc', 2, 50000), r('Lễ Kim', 5, 50)]
  },
  {
    id: 'D3', groupId: 'D', phaseId: 'p1', title: 'Trộm rau', edited: true,
    desc: 'Hái trộm nông trại người khác 5 lần.',
    counter: 'farm.friends.fields ×5',
    rewards: [r('Lễ Kim', 5, 100), r('Bạc', 2, 100000)]
  },
  {
    id: 'D4', groupId: 'D', phaseId: 'p1', title: 'Đưa thuyền', edited: true,
    desc: 'Đưa thuyền 3 lần.',
    counter: 'escort.start ×3',
    rewards: [r('Bạc', 2, 500000), r('Danh vọng', 6, 50000)]
  },
  {
    id: 'D5', groupId: 'D', phaseId: 'p1', title: 'Cướp thuyền', edited: true,
    desc: 'Cướp thuyền 3 lần.',
    counter: 'escort.rob ×3',
    rewards: [r('Bạc', 2, 1000000), r('Danh vọng', 6, 100000)]
  },
  {
    id: 'D6', groupId: 'D', phaseId: 'p1', title: 'Event boss', edited: true,
    desc: 'Đánh boss Akatsuki 3 lần.',
    counter: 'events.fight ×3',
    rewards: [r('Danh vọng', 6, 50000), r('Lễ Kim', 5, 350), r('Tinh túy lục đạo', 250701, 1000), r('Tinh túy vĩ thú', 250702, 1000)]
  },
  {
    id: 'D8', groupId: 'D', phaseId: 'p1', title: 'Xúc xắc', edited: true,
    desc: 'Chơi xúc xắc 10 lần.',
    counter: 'dice.start/dice.guess ×10',
    rewards: [r('Lễ Kim', 5, 500)]
  },
  {
    id: 'D9', groupId: 'D', phaseId: 'p1', title: 'Mèo thần tài', edited: true,
    desc: 'Dùng mèo 3 lần.',
    counter: 'fortune-cat.use ×3',
    rewards: [r('Bạc', 2, 1000000), r('Lễ Kim', 5, 100)]
  },
  {
    id: 'D13', groupId: 'D', phaseId: 'p1', title: 'Hokage', edited: true,
    desc: 'Nhận một mốc Con đường Hokage.',
    counter: 'hokage-road.tasks.claim/hokage-road.tiers.claim ×1',
    rewards: [r('Lễ Kim', 5, 100), r('Danh vọng', 6, 100000), r('Bạc', 2, 100000)]
  },
  {
    id: 'D14', groupId: 'D', phaseId: 'p1', title: 'Kế hoạch phát triển', edited: true,
    desc: 'Mua hoặc nhận Quỹ tăng trưởng.',
    counter: 'growth-fund.buy/growth-fund.claim ×1',
    rewards: [r('Lễ Kim', 5, 500)]
  },
  {
    id: 'D15', groupId: 'D', phaseId: 'p1', title: 'Mua chung', edited: true,
    desc: 'Mua một lần Mua chung.',
    counter: 'group-buy.buy/group-buy.sign ×1',
    rewards: [r('Lễ Kim', 5, 100)]
  },
  {
    id: 'D16', groupId: 'D', phaseId: 'p1', title: 'Quà mở server', edited: true,
    desc: 'Nhận một quà Hoạt động mở server.',
    counter: 'open-server.claim ×1',
    rewards: [r('Tinh túy lục đạo', 250701, 10000), r('Tinh túy vĩ thú', 250702, 10000), r('Lễ Kim', 5, 100), r('Danh vọng', 6, 1000000), r('Bạc', 2, 1000000)]
  },
  {
    id: 'D18', groupId: 'D', phaseId: 'p1', title: 'Phản hồi VIP', edited: true,
    desc: 'Mua/nhận ở Phản hồi VIP.',
    counter: 'vip-feedback.buy/vip-feedback.days.claim ×1',
    rewards: [r('Lễ Kim', 5, 100), r('Danh vọng', 6, 100000), r('Tinh túy lục đạo', 250701, 10000), r('Tinh túy vĩ thú', 250702, 10000)]
  },
  {
    id: 'D19', groupId: 'D', phaseId: 'p1', title: 'Rương quà', edited: true,
    desc: 'Mở một rương quà.',
    counter: 'rewards.claim/rewards.claim-all ×1',
    rewards: [r('Bạc', 2, 100000), r('Lễ Kim', 5, 100), r('Danh vọng', 6, 100000)]
  },

  // ==================== GIAI ĐOẠN 1 · NHÓM E ====================
  {
    id: 'E1', groupId: 'E', phaseId: 'p1', title: 'Đấu trường', edited: true,
    desc: 'Đánh 10 trận Đấu trường.',
    counter: 'arena.finish ×10',
    rewards: [r('Điểm đấu trường', 11, 1000), r('Lễ Kim', 5, 100), r('Danh vọng', 6, 100000), r('Huy hiệu Cửu Vĩ', 211009, 1)]
  },
  {
    id: 'E4', groupId: 'E', phaseId: 'p1', title: 'Chat', edited: true,
    desc: 'Gửi 5 tin chat thế giới.',
    counter: 'chat ×5',
    rewards: [r('Lễ Kim', 5, 50)]
  },
  {
    id: 'E5', groupId: 'E', phaseId: 'p1', title: 'Bạn bè', edited: true,
    desc: 'Nhắn 5 tin cho bạn bè.',
    counter: 'friends.messages ×5',
    rewards: [r('999 Bông hoa', 295149, 3)]
  },
  {
    id: 'E6', groupId: 'E', phaseId: 'p1', title: 'Tặng hoa', edited: true,
    desc: 'Tặng hoa 3 lần.',
    counter: 'flower.send ×3',
    rewards: [r('999 Bông hoa', 295149, 1)]
  },
  {
    id: 'E7', groupId: 'E', phaseId: 'p1', title: 'Lập bang', edited: true,
    desc: 'Tạo một bang.',
    counter: 'guild ×1',
    rewards: [r('Danh vọng', 6, 100000), r('Bạc', 2, 100000)]
  },
  {
    id: 'E8', groupId: 'E', phaseId: 'p1', title: 'Cống hiến', edited: true,
    desc: 'Cống hiến bang 3 lần.',
    counter: 'guild.offer ×3',
    rewards: [r('Đại Bang Hội', 210065, 2)]
  },
  {
    id: 'E9', groupId: 'E', phaseId: 'p1', title: 'Tiệc bang', edited: true,
    desc: 'Dự tiệc bang.',
    counter: 'guild.feast ×1',
    rewards: [r('Danh vọng', 6, 100000), r('Lễ Kim', 5, 500)]
  },
  {
    id: 'E10', groupId: 'E', phaseId: 'p1', title: 'Chiến bang', edited: true,
    desc: 'Tham gia chiến bang hoặc boss bang.',
    counter: 'guild-war.fight/guild-war.enter/faction-battle.attend ×1',
    rewards: [r('Bạc', 2, 100000), r('Danh vọng', 6, 100000), r('Lễ Kim', 5, 100)]
  },

  // ==================== GIAI ĐOẠN 1 · NHÓM F ====================
  {
    id: 'F2', groupId: 'F', phaseId: 'p1', title: 'Lục lọi', edited: true,
    desc: 'Dùng 15 tính năng khác nhau trong 1 ngày.',
    counter: '15 thao tác khác nhau trong 1 ngày',
    rewards: [r('Bạc', 2, 100000), r('Lễ Kim', 5, 100), r('Danh vọng', 6, 100000), r('Tinh túy lục đạo', 250701, 1000), r('Tinh túy vĩ thú', 250702, 1000), r('Tsukuyomi', 250200, 1000)]
  },
  {
    id: 'F5', groupId: 'F', phaseId: 'p1', title: 'Quay lại', edited: true,
    desc: 'Đăng xuất, vào lại, mọi thứ vẫn còn.',
    counter: '2 lần đăng nhập cách nhau ≥ 5 phút',
    rewards: [r('Điểm chiêu mộ', 22, 1000), r('Điểm Nhẫn Giả', 24, 1000), r('Điểm biến thân', 18, 100000), r('Lễ Kim', 5, 1000), r('Bạc', 2, 1000000), r('Danh vọng', 6, 100000)]
  },
  {
    id: 'F6', groupId: 'F', phaseId: 'p1', title: 'Điện thoại', edited: true,
    desc: 'Chơi 10 phút trên iPhone/Safari, báo cáo nếu giật hoặc văng.',
    counter: 'iPhone/Safari ≥ 10 phút, ≥ 5 thao tác',
    rewards: [r('Bạc', 2, 1000000), r('Danh vọng', 6, 1000000), r('Tinh túy lục đạo', 250701, 1000), r('Tinh túy vĩ thú', 250702, 1000), r('Cuộn (SS)', 250504, 10), r('Cuộn (S)', 250503, 50)]
  },

  // ==================== GIAI ĐOẠN 2 · CHƯƠNG 1 ====================
  {
    id: 'P1.1', groupId: 'P1', phaseId: 'p2', title: 'Càn quét thế giới', edited: false,
    desc: 'Thắng 60 lần ải Bản đồ thế giới.',
    counter: 'dungeons.finish ×60 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 12000000), r('Tinh túy lục đạo', 250701, 600), r('Tinh túy vĩ thú', 250702, 600), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P1.2', groupId: 'P1', phaseId: 'p2', title: 'Lật trang cốt truyện', edited: false,
    desc: 'Thắng 40 mục Phó bản cốt truyện.',
    counter: 'story-dungeons.sections.finish ×40 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 12000000), r('Tinh túy lục đạo', 250701, 600), r('Tinh túy vĩ thú', 250702, 600), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P1.3', groupId: 'P1', phaseId: 'p2', title: 'Quét nhanh', edited: false,
    desc: 'Quét nhanh 60 lần.',
    counter: 'sweeps/sweep ×60 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 12000000), r('Tinh túy lục đạo', 250701, 600), r('Tinh túy vĩ thú', 250702, 600), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P1.4', groupId: 'P1', phaseId: 'p2', title: 'Chiến dịch', edited: false,
    desc: 'Thắng 25 lượt Chiến dịch.',
    counter: 'campaigns.run.finish ×25 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 12000000), r('Tinh túy lục đạo', 250701, 600), r('Tinh túy vĩ thú', 250702, 600), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P1.5', groupId: 'P1', phaseId: 'p2', title: 'Cấp 65', edited: false,
    desc: 'Đạt cấp 65.',
    counter: 'cấp nhân vật ≥ 65',
    rewards: [r('Kinh nghiệm', 1, 12000000), r('Tinh túy lục đạo', 250701, 600), r('Tinh túy vĩ thú', 250702, 600), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1), r('Ramen: 200 tinh thần', 260033, 4)]
  },
  {
    id: 'P1.M', groupId: 'P1', phaseId: 'p2', title: 'Hoàn thành chương 1', edited: false, milestone: true,
    desc: 'Hoàn thành 5 việc của chương, mở chương sau.',
    counter: '5 việc của chương',
    rewards: [r('Kinh nghiệm', 1, 20000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Cuộn (SS)', 250504, 50), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 3), r('Ramen: 200 tinh thần', 260033, 2)]
  },

  // ==================== GIAI ĐOẠN 2 · CHƯƠNG 2 ====================
  {
    id: 'P2.1', groupId: 'P2', phaseId: 'p2', title: 'Đấu trường', edited: false,
    desc: 'Đánh 20 trận Đấu trường.',
    counter: 'arena.finish ×20 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 22000000), r('Tinh túy lục đạo', 250701, 1000), r('Tinh túy vĩ thú', 250702, 1000), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P2.2', groupId: 'P2', phaseId: 'p2', title: 'Săn Akatsuki', edited: false,
    desc: 'Đánh boss Akatsuki 12 lần.',
    counter: 'events.fight ×12 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 22000000), r('Tinh túy lục đạo', 250701, 1000), r('Tinh túy vĩ thú', 250702, 1000), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P2.3', groupId: 'P2', phaseId: 'p2', title: 'Tinh anh', edited: false,
    desc: 'Thắng 25 chương Tinh anh.',
    counter: 'elite.finish ×25 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 22000000), r('Tinh túy lục đạo', 250701, 1000), r('Tinh túy vĩ thú', 250702, 1000), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P2.4', groupId: 'P2', phaseId: 'p2', title: 'Chinh phục cốt truyện', edited: false,
    desc: 'Thắng 30 trận Phó bản cốt truyện (đánh lại màn đã 5 sao cũng tính).',
    counter: 'trận cốt truyện thắng ×30, dungeon_runs (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 22000000), r('Tinh túy lục đạo', 250701, 1000), r('Tinh túy vĩ thú', 250702, 1000), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P2.5', groupId: 'P2', phaseId: 'p2', title: 'Cấp 70', edited: false,
    desc: 'Đạt cấp 70.',
    counter: 'cấp nhân vật ≥ 70',
    rewards: [r('Kinh nghiệm', 1, 22000000), r('Tinh túy lục đạo', 250701, 1000), r('Tinh túy vĩ thú', 250702, 1000), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1), r('Ramen: 200 tinh thần', 260033, 4)]
  },
  {
    id: 'P2.M', groupId: 'P2', phaseId: 'p2', title: 'Hoàn thành chương 2', edited: false, milestone: true,
    desc: 'Hoàn thành 5 việc của chương, mở chương sau.',
    counter: '5 việc của chương',
    rewards: [r('Kinh nghiệm', 1, 40000000), r('Tinh túy lục đạo', 250701, 3000), r('Tinh túy vĩ thú', 250702, 3000), r('Quyển Bí Truyền', 900301, 3), r('Tinh Thể Giác Ngộ', 900302, 50), r('Cuộn (SS)', 250504, 50), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 3), r('Ramen: 200 tinh thần', 260033, 2)]
  },

  // ==================== GIAI ĐOẠN 2 · CHƯƠNG 3 ====================
  {
    id: 'P3.1', groupId: 'P3', phaseId: 'p2', title: 'Khai mở', edited: false,
    desc: 'Mở khóa một thiên phú nhân vật chính.',
    counter: 'skills.talents.learn ×1 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 40000000), r('Tinh túy lục đạo', 250701, 1500), r('Tinh túy vĩ thú', 250702, 1500), r('Tinh Thể Giác Ngộ', 900302, 40), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P3.2', groupId: 'P3', phaseId: 'p2', title: 'Rèn thiên phú', edited: false,
    desc: 'Nâng thiên phú nhân vật chính 30 lần.',
    counter: 'skills.talents.upgrade ×30 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 40000000), r('Tinh túy lục đạo', 250701, 1500), r('Tinh túy vĩ thú', 250702, 1500), r('Tinh Thể Giác Ngộ', 900302, 40), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P3.3', groupId: 'P3', phaseId: 'p2', title: 'Bát môn', edited: false,
    desc: 'Dung hợp Bát môn 20 lần.',
    counter: 'bamen.lianjing.fuse/bamen.lianjing.fuse-all ×20 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 40000000), r('Tinh túy lục đạo', 250701, 1500), r('Tinh túy vĩ thú', 250702, 1500), r('Tinh Thể Giác Ngộ', 900302, 40), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P3.4', groupId: 'P3', phaseId: 'p2', title: 'Leo tháp', edited: false,
    desc: 'Thắng 40 tầng Tháp.',
    counter: 'tower.finish ×40 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 40000000), r('Tinh túy lục đạo', 250701, 1500), r('Tinh túy vĩ thú', 250702, 1500), r('Tinh Thể Giác Ngộ', 900302, 40), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P3.5', groupId: 'P3', phaseId: 'p2', title: 'Cấp 75', edited: false,
    desc: 'Đạt cấp 75.',
    counter: 'cấp nhân vật ≥ 75',
    rewards: [r('Kinh nghiệm', 1, 40000000), r('Tinh túy lục đạo', 250701, 1500), r('Tinh túy vĩ thú', 250702, 1500), r('Tinh Thể Giác Ngộ', 900302, 40), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1), r('Ramen: 200 tinh thần', 260033, 4)]
  },
  {
    id: 'P3.M', groupId: 'P3', phaseId: 'p2', title: 'Hoàn thành chương 3', edited: false, milestone: true,
    desc: 'Hoàn thành 5 việc của chương, mở chương sau.',
    counter: '5 việc của chương',
    rewards: [r('Kinh nghiệm', 1, 70000000), r('Tinh túy lục đạo', 250701, 4500), r('Tinh túy vĩ thú', 250702, 4500), r('Tinh Thể Giác Ngộ', 900302, 100), r('Cuộn (SS)', 250504, 50), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 3), r('Ramen: 200 tinh thần', 260033, 2)]
  },

  // ==================== GIAI ĐOẠN 2 · CHƯƠNG 4 ====================
  {
    id: 'P4.1', groupId: 'P4', phaseId: 'p2', title: 'Vòng quay', edited: false,
    desc: 'Quay vòng quay 40 lượt.',
    counter: 'lotteries.spin ×40 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 75000000), r('Tinh túy lục đạo', 250701, 2500), r('Tinh túy vĩ thú', 250702, 2500), r('Tinh Thể Giác Ngộ', 900302, 30), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P4.2', groupId: 'P4', phaseId: 'p2', title: 'Xúc xắc Tsunade', edited: false,
    desc: 'Chơi xúc xắc 100 lượt.',
    counter: 'dice.start/dice.guess ×100 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 75000000), r('Tinh túy lục đạo', 250701, 2500), r('Tinh túy vĩ thú', 250702, 2500), r('Tinh Thể Giác Ngộ', 900302, 30), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P4.3', groupId: 'P4', phaseId: 'p2', title: 'Đồng hành', edited: false,
    desc: 'Nâng bậc đồng hành 30 lần.',
    counter: 'partners.upgrade ×30 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 75000000), r('Tinh túy lục đạo', 250701, 2500), r('Tinh túy vĩ thú', 250702, 2500), r('Tinh Thể Giác Ngộ', 900302, 30), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P4.4', groupId: 'P4', phaseId: 'p2', title: 'Đường thủy', edited: false,
    desc: 'Đưa hoặc cướp thuyền 10 lần.',
    counter: 'escort.start/escort.rob ×10 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 75000000), r('Tinh túy lục đạo', 250701, 2500), r('Tinh túy vĩ thú', 250702, 2500), r('Tinh Thể Giác Ngộ', 900302, 30), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P4.5', groupId: 'P4', phaseId: 'p2', title: 'Cấp 80', edited: false,
    desc: 'Đạt cấp 80.',
    counter: 'cấp nhân vật ≥ 80',
    rewards: [r('Kinh nghiệm', 1, 75000000), r('Tinh túy lục đạo', 250701, 2500), r('Tinh túy vĩ thú', 250702, 2500), r('Tinh Thể Giác Ngộ', 900302, 30), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1), r('Ramen: 200 tinh thần', 260033, 4)]
  },
  {
    id: 'P4.M', groupId: 'P4', phaseId: 'p2', title: 'Hoàn thành chương 4', edited: false, milestone: true,
    desc: 'Hoàn thành 5 việc của chương, mở chương sau.',
    counter: '5 việc của chương',
    rewards: [r('Kinh nghiệm', 1, 125000000), r('Tinh túy lục đạo', 250701, 7500), r('Tinh túy vĩ thú', 250702, 7500), r('Quyển Bí Truyền', 900301, 2), r('Tinh Thể Giác Ngộ', 900302, 100), r('Cuộn (SS)', 250504, 50), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 3), r('Ramen: 200 tinh thần', 260033, 2)]
  },

  // ==================== GIAI ĐOẠN 2 · CHƯƠNG 5 ====================
  {
    id: 'P5.1', groupId: 'P5', phaseId: 'p2', title: 'Nhẫn giới đại chiến', edited: false,
    desc: 'Đánh 20 trận cứ điểm Chiến nhẫn giới.',
    counter: 'ninja-war.strongholds.challenge ×20 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 150000000), r('Tinh túy lục đạo', 250701, 600), r('Tinh túy vĩ thú', 250702, 600), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P5.2', groupId: 'P5', phaseId: 'p2', title: 'Chiến phe', edited: false,
    desc: 'Tham gia Chiến phe 3 lần.',
    counter: 'faction-battle.attend ×3 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 150000000), r('Tinh túy lục đạo', 250701, 600), r('Tinh túy vĩ thú', 250702, 600), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P5.3', groupId: 'P5', phaseId: 'p2', title: 'Biến thân', edited: false,
    desc: 'Huấn luyện biến thân 15 lần.',
    counter: 'transform.train ×15 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 150000000), r('Tinh túy lục đạo', 250701, 600), r('Tinh túy vĩ thú', 250702, 600), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P5.4', groupId: 'P5', phaseId: 'p2', title: 'Con đường Hokage', edited: false,
    desc: 'Nhận 40 việc Con đường Hokage.',
    counter: 'hokage-road.tasks.claim ×40 (từ lúc chương mở)',
    rewards: [r('Kinh nghiệm', 1, 150000000), r('Tinh túy lục đạo', 250701, 600), r('Tinh túy vĩ thú', 250702, 600), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1)]
  },
  {
    id: 'P5.5', groupId: 'P5', phaseId: 'p2', title: 'Cấp 85', edited: false,
    desc: 'Đạt cấp 85.',
    counter: 'cấp nhân vật ≥ 85',
    rewards: [r('Kinh nghiệm', 1, 150000000), r('Tinh túy lục đạo', 250701, 600), r('Tinh túy vĩ thú', 250702, 600), r('Cuộn (SS)', 250504, 10), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 1), r('Ramen: 200 tinh thần', 260033, 4)]
  },
  {
    id: 'P5.M', groupId: 'P5', phaseId: 'p2', title: 'Thăng tiến', edited: false, milestone: true,
    desc: 'Hoàn thành 5 việc của chương, xong cả Giai đoạn 2.',
    counter: '5 việc của chương',
    rewards: [r('Kinh nghiệm', 1, 250000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Quyển Bí Truyền', 900301, 5), r('Tinh Thể Giác Ngộ', 900302, 50), r('Cuộn (SS)', 250504, 50), r('Thẻ chiêu mộ [Obito Cuồng Nộ]', 90911, 3), r('Ramen: 200 tinh thần', 260033, 2)]
  },

  // ==================== GIAI ĐOẠN 3 · HỒI KẾT ====================
  {
    id: 'H.1', groupId: 'H', phaseId: 'p3', title: 'Trận cuối', edited: false,
    desc: 'Đánh 20 trận Đấu trường.',
    counter: 'arena.finish ×20 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.2', groupId: 'H', phaseId: 'p3', title: 'Ashikase', edited: false,
    desc: 'Đeo Ashikase 3 lần.',
    counter: 'ashikase.equip ×3 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.3', groupId: 'H', phaseId: 'p3', title: 'Rèn binh khí', edited: false,
    desc: 'Cường hóa trang bị 40 lần.',
    counter: 'equipment.enhance ×40 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.4', groupId: 'H', phaseId: 'p3', title: 'Đội hình', edited: false,
    desc: 'Nâng bậc đồng hành 40 lần.',
    counter: 'partners.upgrade ×40 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.5', groupId: 'H', phaseId: 'p3', title: 'Đỉnh tháp', edited: false,
    desc: 'Thắng 30 tầng Tháp.',
    counter: 'tower.finish ×30 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.6', groupId: 'H', phaseId: 'p3', title: 'Bản đồ thế giới', edited: false,
    desc: 'Thắng 25 lần ải Bản đồ thế giới.',
    counter: 'dungeons.finish ×25 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.7', groupId: 'H', phaseId: 'p3', title: 'Cốt truyện', edited: false,
    desc: 'Thắng 50 mục Phó bản cốt truyện.',
    counter: 'story-dungeons.sections.finish ×50 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.8', groupId: 'H', phaseId: 'p3', title: 'Chiến dịch', edited: false,
    desc: 'Thắng 25 lượt Chiến dịch.',
    counter: 'campaigns.run.finish ×25 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.9', groupId: 'H', phaseId: 'p3', title: 'Tinh anh', edited: false,
    desc: 'Thắng 25 chương Tinh anh.',
    counter: 'elite.finish ×25 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.10', groupId: 'H', phaseId: 'p3', title: 'Săn Akatsuki', edited: false,
    desc: 'Đánh boss Akatsuki 12 lần.',
    counter: 'events.fight ×12 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.11', groupId: 'H', phaseId: 'p3', title: 'Nhẫn giới đại chiến', edited: false,
    desc: 'Đánh 15 trận cứ điểm Chiến nhẫn giới.',
    counter: 'ninja-war.strongholds.challenge ×15 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.12', groupId: 'H', phaseId: 'p3', title: 'Đường thủy', edited: false,
    desc: 'Đưa hoặc cướp thuyền 6 lần.',
    counter: 'escort.start/escort.rob ×6 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.13', groupId: 'H', phaseId: 'p3', title: 'Bát môn', edited: false,
    desc: 'Luyện Bát môn 40 lần.',
    counter: 'bamen.train ×40 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.14', groupId: 'H', phaseId: 'p3', title: 'Con đường Hokage', edited: false,
    desc: 'Nhận 10 việc Con đường Hokage.',
    counter: 'hokage-road.tasks.claim ×10 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.15', groupId: 'H', phaseId: 'p3', title: 'Khảm ngọc', edited: false,
    desc: 'Khảm đá quý 25 lần.',
    counter: 'gems.inlay ×25 (từ lúc Hồi kết mở)',
    rewards: [r('Kinh nghiệm', 1, 300000000), r('Tinh túy lục đạo', 250701, 2000), r('Tinh túy vĩ thú', 250702, 2000), r('Điểm kỹ năng', 4, 40000), r('Cuộn (SS)', 250504, 20), r('Bạc', 2, 80000000), r('Danh vọng', 6, 8000000), r('Lễ Kim', 5, 200)]
  },
  {
    id: 'H.M', groupId: 'H', phaseId: 'p3', title: 'Hồi kết', edited: false, milestone: true,
    desc: 'Hoàn thành 15 việc của Hồi kết.',
    counter: '15 việc của chương',
    rewards: [
      r('Kinh nghiệm', 1, 4600000000),
      r('Tinh túy lục đạo', 250701, 20000),
      r('Tinh túy vĩ thú', 250702, 20000),
      r('Điểm kỹ năng', 4, 400000),
      r('Cuộn (SS)', 250504, 200),
      r('Bạc', 2, 800000000),
      r('Danh vọng', 6, 80000000),
      r('Lễ Kim', 5, 2000),
      r('Khế ước Bát Vĩ', 295047, 1),
      r('Khế ước Cửu Vĩ', 295048, 1),
      r('Thức tỉnh Susanoo Indra', 900105, 1)
    ]
  }
];
