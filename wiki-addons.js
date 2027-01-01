(() => {
  'use strict';

  const GOLD_EVENTS = [
    { name: 'Điểm Đấu trường', windows: [[0, 0, 23, 55]], timeText: '00:00 – 23:55', reward: 'Danh vọng (tối đa 36.000/ngày + 3.000 khi hạ hết bảng)', pid: 'p12' },
    { name: 'Đại chiến Bang hội (Lv.35+)', windows: [[0, 15, 0, 45]], timeText: '00:15 – 00:45', reward: 'Hộp quà (Bạc, Bí thuật, Danh vọng) + BXH tuần', pid: 'p12' },
    { name: 'Đại Chiến Làng Lá', windows: [[1, 0, 1, 30], [14, 0, 14, 30], [17, 0, 17, 30]], timeText: '01:00 · 14:00 · 17:00', reward: 'Konoha vs Akatsuki (bảng Lv.30–49 & Lv.50+)', pid: 'p10b' },
    { name: 'Boss Akatsuki (Konan / Pain)', windows: [[6, 0, 6, 30]], timeText: '06:00', reward: 'EXP + Danh vọng theo sát thương gây ra', pid: 'p12' },
    { name: 'Boss Akatsuki (Itachi / Kisame)', windows: [[8, 0, 8, 30], [21, 0, 21, 30]], timeText: '08:00 · 21:00', reward: 'EXP + Danh vọng theo sát thương gây ra', pid: 'p12' },
    { name: 'Hoang mạc Lục Đạo', windows: [[10, 0, 10, 30], [13, 0, 13, 30], [16, 0, 16, 30], [22, 0, 22, 30]], timeText: '10:00 · 13:00 · 16:00 · 22:00', reward: 'Điểm biến thân, Điểm kỹ năng, Danh vọng, Thiên địa ngọc bài', pid: 'p12' },
    { name: 'Nhẫn Giới Đại Chiến (x5)', windows: [[10, 0, 12, 0], [15, 0, 17, 0]], timeText: '10:00–12:00 · 15:00–17:00', reward: 'Tinh túy lục đạo, Tinh túy vĩ thú, Quyển nâng cấp, Điểm kỹ năng', pid: 'p12' },
    { name: 'Boss Akatsuki (Deidara / Sasori)', windows: [[11, 0, 11, 30]], timeText: '11:00', reward: 'EXP + Danh vọng theo sát thương gây ra', pid: 'p12' },
    { name: 'Uchiha Phản Tộc', windows: [[12, 0, 12, 30], [18, 30, 19, 0]], timeText: '12:00–12:30 · 18:30–19:00', reward: 'Mảnh Susanoo, Tinh Thể Susanoo, TTLĐ, TTVT (cả khi thua)', anchor: 'addon-uchiha-detail' },
    { name: 'Thuyền kho báu (x3)', windows: [[15, 0, 16, 0], [21, 0, 22, 0]], timeText: '15:00–16:00 · 21:00–22:00', reward: 'Bạc & Danh vọng x3 (Vàng đi route 4, Tím đi route 5)', pid: 'p12' },
    { name: 'Boss Akatsuki (Kakuzu / Hidan)', windows: [[18, 0, 18, 30]], timeText: '18:00', reward: 'EXP + Danh vọng theo sát thương gây ra', pid: 'p12' },
    { name: 'Boss Bang hội (Lv.30+)', windows: [[19, 0, 20, 30]], timeText: '19:00–20:30', reward: 'Dấu ấn hiến tế, Bạc, Bí thuật, DV (cần ở bang ≥ 48h)', pid: 'p12' },
    { name: 'Nhẫn Giới Đại Chiến (x8)', windows: [[20, 0, 22, 0]], timeText: '20:00–22:00', reward: 'Quà chiếm Nhẫn giới x8 (tối đa 4 tiếng/lần)', pid: 'p12' },
    { name: 'Boss Akatsuki (Zetsu / Tobi)', windows: [[23, 0, 23, 30]], timeText: '23:00', reward: 'EXP + Danh vọng theo sát thương gây ra', pid: 'p12' }
  ];

  const DAILY_TASKS = [
    { id: 'cd', label: 'Đánh ải Chiến dịch (EXP)' },
    { id: 'bt', label: 'Đánh Phó bản Tinh Anh / Biến thân (Điểm biến thân)' },
    { id: 'thap', label: 'Leo Tháp Thất Lạc (Mảnh khế, TTLĐ, TTVT, Tsukuyomi)' },
    { id: 'arena', label: 'Đánh Đấu trường (36.000 DV/ngày + hạ hết bảng +3.000)' },
    { id: 'boat', label: 'Đi Thuyền kho báu giờ vàng (15h–16h / 21h–22h)' },
    { id: 'ng', label: 'Chiếm Nhẫn Giới Đại Chiến giờ x5 / x8' },
    { id: 'boss', label: 'Cắn Buff EXP (xanh/vàng) trước khi ăn Boss Akatsuki' },
    { id: 'farm', label: 'Thu hoạch Nông trại (300/300 Sức sống) & quay Mèo may mắn' }
  ];

  const ASHIKASE_SETS = [
    { page: 1, name: 'Tiên Nhân Huyền Thoại', ninjas: ['Jiraiya', 'Orochimaru', 'Tsunade'], bonus: 'Công hệ phái +3.000, Tốc độ +500', cat: 'atk,spd' },
    { page: 1, name: 'Bất tử', ninjas: ['Hidan', 'Kakuzu'], bonus: 'Công kỹ năng +2.000, Phòng kỹ năng +3.000', cat: 'atk,def' },
    { page: 2, name: 'Akatsuki Huyền Thoại', ninjas: ['Itachi', 'Kisame'], bonus: 'Công kỹ năng +2.000, Chống đỡ +500', cat: 'atk,def' },
    { page: 2, name: 'Sapphire', ninjas: ['Sasori', 'Deidara'], bonus: 'Bạo kích +1.000, Tất sát +500', cat: 'crit' },
    { page: 3, name: 'Sự Cô Đơn của Làng Mưa', ninjas: ['Pain', 'Konan'], bonus: 'Dẻo dai +1.500, Kháng Cấm Thuật +1.500', cat: 'def' },
    { page: 3, name: 'Sức mạnh tình bạn', ninjas: ['Pain', 'Naruto Chakra Cửu Vĩ'], bonus: 'Công hệ phái +3.000, Tất sát +1.000', cat: 'atk,crit' },
    { page: 4, name: 'Tình cảm của cha', ninjas: ['Minato Namikaze', 'Naruto Chakra Cửu Vĩ'], bonus: 'Tốc độ +2.000, Né tránh +1.000', cat: 'spd' },
    { page: 4, name: 'Mối liên kết vĩnh cửu', ninjas: ['Naruto Chakra Cửu Vĩ', 'Sasuke Lưu Vong'], bonus: 'Bạo kích +1.000, Né tránh +1.000', cat: 'crit,spd' },
    { page: 5, name: 'Ý Chí Hỏa', ninjas: ['Hashirama Senju', 'Tobirama Senju', 'Sarutobi Hiruzen', 'Minato Namikaze', 'Tsunade'], bonus: 'Máu +50.000, Bạo kích +2.000', cat: 'def,crit' },
    { page: 5, name: 'Bậc thầy Ninjutsu', ninjas: ['Jiraiya', 'Naruto Chakra Cửu Vĩ', 'Kazekage Gaara', 'Tsuchikage Onoki', 'Sarutobi Hiruzen'], bonus: 'Chính xác +2.000, Tất sát +1.000', cat: 'crit' },
    { page: 6, name: 'Bậc thầy Genjutsu', ninjas: ['Orochimaru', 'Sasuke Lưu Vong', 'Itachi', 'Tobirama Senju', 'Uchiha Obito'], bonus: 'Dẻo dai +3.000, Tốc độ +1.500', cat: 'def,spd' },
    { page: 6, name: 'Sức mạnh Hiền nhân', ninjas: ['Obito Thập Vĩ', 'Madara Lục Đạo'], bonus: 'Bạo kích +3.000, Tất sát +1.500', cat: 'crit' },
    { page: 7, name: 'Con Đường Kazekage', ninjas: ['Gaara', 'Kazekage Gaara', 'Gaara Jinchuriki Nhất Vĩ'], bonus: 'Phòng kỹ năng +5.000, Chống đỡ +2.000', cat: 'def' },
    { page: 7, name: 'Nhẫn giả mạnh nhất', ninjas: ['Naruto Jinchuriki Cửu Vĩ', 'Madara Lục Đạo'], bonus: 'Máu +150.000, Phòng kỹ năng +15.000', cat: 'def' },
    { page: 8, name: 'Gia tộc Uchiha', ninjas: ['Itachi', 'Sasuke Lưu Vong', 'Uchiha Obito', 'Madara'], bonus: 'Né tránh +3.000, Chính xác +3.000', cat: 'spd' },
    { page: 8, name: 'Chakra Vĩ Thú', ninjas: ['Hashirama Senju', 'Naruto Chakra Cửu Vĩ', 'Kisame', 'Kinkaku và Ginkaku'], bonus: 'Chakra +200, Phòng kỹ năng +5.000', cat: 'cc,def' },
    { page: 9, name: 'Âm và Dương', ninjas: ['Sasuke', 'Naruto'], bonus: 'Phòng hệ phái +2.000, Dẻo dai +500', cat: 'def' },
    { page: 9, name: 'Kiếm Sống', ninjas: ['Zabuza', 'Haku'], bonus: 'Công TT +2.000, Kháng Khống Chế +1.500', cat: 'atk,cc' },
    { page: 10, name: 'Tương lai của Konoha', ninjas: ['Rock Lee', 'Hyuga Hinata', 'Shikamaru', 'Aburame Shino', 'Sakura'], bonus: 'Công kỹ năng +2.000, Máu +10.000', cat: 'atk,def' },
    { page: 10, name: 'Sức mạnh tuổi trẻ', ninjas: ['Gai', 'Rock Lee'], bonus: 'Chính xác +1.000, Tốc độ +500', cat: 'spd' },
    { page: 11, name: 'Đội 7', ninjas: ['Kakashi', 'Naruto', 'Sasuke', 'Sakura'], bonus: 'Công hệ phái +3.000, Bạo kích +500', cat: 'atk,crit' },
    { page: 11, name: 'Câu đố', ninjas: ['Zetsu', 'Tobi'], bonus: 'Né tránh +1.000, Chính xác Câm lặng +2.000', cat: 'spd,cc' },
    { page: 12, name: 'Đối thủ vĩnh cửu', ninjas: ['Gai', 'Kakashi'], bonus: 'Công hệ phái +2.000, Công kỹ năng +1.000', cat: 'atk' },
    { page: 12, name: 'Anh em Uchiha', ninjas: ['Itachi', 'Sasuke'], bonus: 'Công hệ phái +4.000, Chính xác Khống chế +1.500', cat: 'atk,cc' },
    { page: 13, name: 'Ngũ Kage', ninjas: ['Mizukage Terumi Mei', 'Kazekage Gaara', 'Raikage Ay', 'Tsuchikage Onoki', 'Hokage Tsunade'], bonus: 'Công kỹ năng +5.000, Phòng kỹ năng +5.000', cat: 'atk,def' },
    { page: 13, name: 'Bậc thầy Taijutsu', ninjas: ['Gai', 'Minato Namikaze', 'Hokage Tsunade', 'Hashirama Senju', 'Obito Thập Vĩ'], bonus: 'Chính xác +2.000, Chống đỡ +1.000', cat: 'def' },
    { page: 14, name: 'Phòng Thủ của Nagato', ninjas: ['Súc Sinh Đạo', 'Địa Ngục Đạo', 'Ngạ Quỷ Đạo'], bonus: 'Máu +25.000, Phòng kỹ năng +2.500', cat: 'def' },
    { page: 14, name: 'Tấn công của Nagato', ninjas: ['Pain', 'Súc Sinh Đạo', 'Nhân Gian Đạo', 'Tu La Đạo'], bonus: 'Chakra +75, Bạo kích +1.000', cat: 'cc,crit' },
    { page: 15, name: 'Sức mạnh Rinnegan', ninjas: ['Súc Sinh Đạo', 'Địa Ngục Đạo', 'Ngạ Quỷ Đạo', 'Nhân Gian Đạo', 'Tu La Đạo'], bonus: 'Né tránh +1.500, Chống đỡ +1.500', cat: 'spd,def' },
    { page: 15, name: 'Anh Em Sấm Sét', ninjas: ['Raikage Ay', 'Killer Bee Jinchuriki Bát Vĩ'], bonus: 'Chakra +150, Tốc độ +3.000', cat: 'cc,spd' },
    { page: 16, name: 'Edo-Jinchuriki', ninjas: ['Yagura Jinchuriki Tam Vĩ', 'Roshi Jinchuriki Tứ Vĩ', 'Han Jinchuriki Ngũ Vĩ', 'Utakata Jinchuriki Lục Vĩ', 'Fuu Jinchuriki Thất Vĩ'], bonus: 'Công kỹ năng +10.000, Phòng kỹ năng +10.000', cat: 'atk,def' },
    { page: 16, name: 'Sức Mạnh Con Rối', ninjas: ['Kankuro', 'Sasori', 'Bà Chiyo'], bonus: 'Máu +25.000, Chính xác Khống chế +2.500', cat: 'def,cc' },
    { page: 17, name: 'Tứ Diện Obito', ninjas: ['Obito Niên Thiếu', 'Tobi', 'Uchiha Obito', 'Obito Thập Vĩ'], bonus: 'Công kỹ năng +8.000, Tất sát +2.000', cat: 'atk,crit' },
    { page: 17, name: 'Đồng Đội Năm Xưa', ninjas: ['Obito Niên Thiếu', 'Kakashi'], bonus: 'Chính xác +1.500, Công kỹ năng +1.500', cat: 'atk' },
    { page: 18, name: 'Đội Minato', ninjas: ['Minato Namikaze', 'Kakashi', 'Obito Niên Thiếu'], bonus: 'Tốc độ +2.000, Né tránh +2.000', cat: 'spd' },
    { page: 18, name: 'Mộc Độn Ký Sinh', ninjas: ['Obito Niên Thiếu', 'Hashirama Senju', 'Zetsu'], bonus: 'Phòng kỹ năng +6.000, Chống đỡ +2.500', cat: 'def' },
    { page: 19, name: 'Kế Hoạch Nguyệt Nhãn', ninjas: ['Obito Niên Thiếu', 'Madara', 'Zetsu'], bonus: 'Kháng Khống Chế +3.000, Dẻo dai +2.000', cat: 'cc,def' }
  ];

  const SHOP_TABS = [
    {
      id: 'thiendia',
      label: 'Thiên Địa (9)',
      currency: 'Thiên địa ngọc bài',
      items: [
        ['Thẻ [Naruto Tiên Nhân]', '100 Thiên địa ngọc bài', 'Đổi đồng hành S đặc biệt'],
        ['Thẻ [Sasuke Nguyền Ấn]', '100 Thiên địa ngọc bài', 'Đổi đồng hành S đặc biệt'],
        ['Thẻ [Gaara Quái Thú]', '100 Thiên địa ngọc bài', 'Đổi đồng hành S đặc biệt'],
        ['Cuộn (SS)', '20 Thiên địa ngọc bài', 'Nguyên liệu nâng bậc SS'],
        ['Cuộn (S)', '4 Thiên địa ngọc bài', 'Nguyên liệu nâng bậc S'],
        ['Mảnh khế ước SS', '3 Thiên địa ngọc bài', 'Ghép khế ước SS'],
        ['Mảnh khế ước S', '2 Thiên địa ngọc bài', 'Ghép khế ước S'],
        ['Ngọc vận mệnh', '2 Thiên địa ngọc bài', 'Vật phẩm bổ trợ'],
        ['Hồn triệu hồi A', '1 Thiên địa ngọc bài', 'Triệu hồi A']
      ]
    },
    {
      id: 'nguyenlieu',
      label: 'Nguyên liệu (37)',
      currency: 'Ngọc Bảo / Bạc / Quy đổi',
      items: [
        ['Lệnh - Xanh lá', '3 Lệnh - Trắng', 'Quy đổi lệnh 3:1'],
        ['Lệnh - Xanh dương', '3 Lệnh - Xanh lá', 'Quy đổi lệnh 3:1'],
        ['Lệnh - Tím', '3 Lệnh - Xanh dương', 'Quy đổi lệnh 3:1'],
        ['Lệnh - Vàng', '3 Lệnh - Tím', 'Quy đổi lệnh 3:1'],
        ['Lệnh Trắng / Xanh lá / Xanh dương / Tím / Vàng', '20 / 60 / 180 / 540 / 1.620 NB', 'Mua trực tiếp bằng Ngọc Bảo'],
        ['Tinh túy lục đạo', '20 Ngọc Bảo', 'Hoặc 100 Quyển chiêu mộ ĐH / 1 Tsukuyomi'],
        ['Tinh túy vĩ thú', '40 Ngọc Bảo', 'Hoặc quy đổi 2 Tinh túy lục đạo'],
        ['Sách Đổi tên', '300 Ngọc Bảo', 'Đổi tên nhân vật'],
        ['Linh thú quả', '15 Ngọc Bảo', 'Nuôi Thông linh thú'],
        ['Ramen: 50 tinh thần', '25 Ngọc Bảo', 'Hồi thể lực quét map'],
        ['Lệnh Mỹ thực / Triệu hồi Hòa bình / Lệnh tấn công', '5 Ngọc Bảo', 'Vật phẩm tác vụ'],
        ['Triệu hồi Chiến tranh', '25 Ngọc Bảo', 'Chiến tranh Nhẫn giới'],
        ['Phong Ấn Câu Ngọc', '20 Ngọc Bảo', 'Cường hóa / ghép ngọc'],
        ['Cuộn (B)', '55 Ngọc Bảo', 'Nâng bậc đồng hành B'],
        ['Cuộn Phong ấn Kinjutsu', '1.500 Ngọc Bảo', 'Hoặc 15.000 Điểm Nhẫn Giả'],
        ['Đu đủ / Bánh gạo / Bánh quy / Thẻ / Ấn / Cuộn EXP', '50 / 100 / 250 / 500 / 1.000 / 2.000 NB', 'Thức ăn tăng EXP đồng hành'],
        ['Hộp May Mắn 1 / 2 / 3 / 4', '1.000 / 1.000 / 1.000 / 1.500 NB', 'Mở quà ngẫu nhiên'],
        ['Gói biến hình A / S / SS', '250.000 / 500.000 / 2.000.000 Bạc', 'Mua trực tiếp bằng Bạc']
      ]
    },
    {
      id: 'trangbi',
      label: 'Trang bị (18)',
      currency: 'Điểm Nhẫn Giả',
      items: [
        ['Kiếm Kusanagi C', '5.000 Điểm Nhẫn Giả', 'Vũ khí khởi đầu'],
        ['Kiếm Lửa', '15.000 Điểm Nhẫn Giả', 'Vũ khí bậc trung'],
        ['Kiếm Hoàng Gia', '25.000 Điểm Nhẫn Giả', 'Vũ khí bậc cao'],
        ['Cuộn Phong ấn Kinjutsu', '15.000 Điểm Nhẫn Giả', 'Giới hạn SL: 1'],
        ['Vĩ thú triệu hồi', '1.000 Điểm Nhẫn Giả', 'SL: 100'],
        ['Ki Bán Hồn', '328 Điểm Nhẫn Giả', 'SL: 100'],
        ['Túi thức ăn ngẫu nhiên', '100 Điểm Nhẫn Giả', 'SL: 100'],
        ['Cuộn Ninja 1 / 2 / 3', '15 Điểm Nhẫn Giả', 'SL: 2.000 mỗi loại'],
        ['Bình vũ khí hệ Đất / Gió / Nước / Sét / Lửa / Băng', '5 / 10 / 20 / 35 / 50 / 65 Điểm Nhẫn Giả', 'SL: 1.000 mỗi hệ'],
        ['Bình vũ khí / Bình vũ khí huyền bí', '80 Điểm Nhẫn Giả', 'SL: 1.000 mỗi loại']
      ]
    },
    {
      id: 'botro',
      label: 'Bổ trợ (45)',
      currency: '5.000 Lễ Kim / món',
      items: [
        ['Cánh, Trí Tuệ Lục Đạo (VIP), Tuyết Sớm, Đầu bí ngô 1 & 2, Ông già Noel', '5.000 Lễ Kim', 'Huy hiệu / Ngoại trang'],
        ['12 Cung Hoàng Đạo (Chuột, Trâu, Hổ, Mão, Rồng, Rắn, Ngựa, Dê, Khỉ, Gà, Chó, Hợi)', '5.000 Lễ Kim', 'Đồng giá 5.000 LK'],
        ['Huy hiệu Chiến thắng, Lễ hội, World Cup, Hy Lạp, Độc lập, Ấm áp, Năm mới, Kỷ niệm', '5.000 Lễ Kim', 'Đồng giá 5.000 LK'],
        ['Socola, Bánh Trung thu, Sinh nhật, Kỷ niệm, Tài Phú, Tiểu thiên tài, Trăng tròn, Đường trăng, Hồn Shinobi, Sức mạnh và Danh dự, Hiền nhân', '5.000 Lễ Kim', 'Tổng cộng 45 món đồng giá 5.000 LK']
      ]
    },
    {
      id: 'sukien',
      label: 'Sự kiện (Nổi bật)',
      currency: 'Chuông năm mới & Quy đổi đặc biệt',
      items: [
        ['Huy hiệu Năm mới (VIP)', '15.000 Chuông năm mới', 'SL: 10'],
        ['Thẻ [Naruto Jinchuriki Cửu Vĩ] / [Kabuto Tiên Nhân] / [Madara]', '2.500 Chuông năm mới', 'SL: 5 mỗi loại'],
        ['Thẻ [Killer Bee Jinchuriki Bát Vĩ]', '2.000 Chuông năm mới', 'SL: 5'],
        ['Thẻ Jinchuriki Nhất Vĩ → Thất Vĩ', '1.500 Chuông năm mới', 'SL: 5 mỗi loại'],
        ['Thẻ [Naruto TN] / [Sasuke NA] / [Gaara QT]', '3.000 Chuông năm mới', 'SL: 1 mỗi loại'],
        ['Tinh túy lục đạo / Tinh túy vĩ thú', '25 / 50 Chuông năm mới', 'SL: 2.000 / 1.000'],
        ['Tài phú / Uy tín / Tri thức', '2.000 NL Bát Môn / 20.000 DV / 2.000 Điểm KN', 'SL: 100 mỗi loại'],
        ['Hyuga / Uchiha / Senju', '500 / 2.000 / 4.000 Ngọc Bảo', 'SL: 100 mỗi loại'],
        ['Khế ước Nhất Vĩ → Lục Vĩ / Thất Vĩ / Cửu Vĩ', '2 Khế ước SS / 3 Khế ước SS / 2 Khế ước Bát Vĩ', 'Quy đổi khế ước Vĩ Thú']
      ]
    },
    {
      id: 'danhvong',
      label: 'Danh vọng (7 tab)',
      currency: 'Danh vọng / Ngọc Bảo / Tinh túy vĩ thú',
      items: [
        ['Set Lục Đạo Lv.50', '100 Ngọc Bảo / món', 'Tab Lục đạo 50 (Gama / Manda / Katsuyu)'],
        ['Set Lục Đạo Lv.90', '400 – 500 Tinh túy vĩ thú / món', 'Tab Lục đạo 90 (Nhẫn / Thể / Ảo)'],
        ['Thất Kiếm Sương Mù (Lv.100)', '1.000 Tinh túy vĩ thú / thanh', 'Tab Thất kiếm 100'],
        ['Trang bị Lv.60', '25.000 – 35.000 Danh vọng / món', 'Tab LV. 60'],
        ['Trang bị Lv.80', '100.000 – 200.000 Danh vọng / món', 'Tab LV. 80'],
        ['Trang bị Lv.100', '450.000 – 550.000 Danh vọng / món', 'Tab LV. 100'],
        ['Trang bị Lv.120', '1.800.000 – 2.200.000 Danh vọng / món', 'Tab LV. 120']
      ]
    },
    {
      id: 'synthesis',
      label: 'Tiền tệ & Hợp thành',
      currency: 'Quy tắc chung',
      items: [
        ['Hợp thành (Trang bị, Đá quý, Thần khí)', '5 món cùng phẩm chất → 1 món bậc cao hơn (80% / VIP 4: 100%)', 'Thất bại chỉ mất 4 món phụ; đồ khảm đá không ghép được; hoàn lại Bạc cường hóa'],
        ['Chế tạo Thần khí (Lv.50 & Lv.80)', 'Kéo công thức từ Túi đồ vào tab Thần khí', 'Giữ nguyên cấp cường hóa chuyển sang Thần khí'],
        ['Lệnh 5 cấp (Trắng → Xanh lá → Dương → Tím → Vàng)', 'Tỷ lệ ghép 3:1', '3 Trắng = 1 Xanh lá ... 3 Tím = 1 Vàng'],
        ['Tinh túy Lục Đạo ↔ Tinh túy Vĩ Thú', '2 TTLĐ = 1 TTVT', 'Hoặc 100 Quyển chiêu mộ ĐH / 1 Tsukuyomi = 1 TTLĐ'],
        ['Đổi Thiên Địa Ngọc Bài', 'Farm Hoang mạc Lục Đạo + Nhiệm vụ', 'Ưu tiên Cuộn SS (20) hoặc Thẻ S đặc biệt (100)'],
        ['Điểm Nhẫn Giả', 'Bán Lệnh Mỹ thực (1.000 điểm/quả) / nhiệm vụ', 'Dùng mua Trứng linh thú, Cuộn Ninja, Bình vũ khí'],
        ['Tab Mua lại & Hạn mức Sự kiện/VIP', 'Chuộc đồ lỡ bán ở tab Mua lại', 'Tab Sự kiện & VIP làm mới hạn mức mỗi nửa tháng']
      ]
    }
  ];

  function getVnNow() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utcMs + 7 * 3600000);
  }

  function getEventState(ev, vnDate) {
    const curMin = vnDate.getHours() * 60 + vnDate.getMinutes();
    let active = false;
    let nextIn = Infinity;
    for (const [sh, sm, eh, em] of ev.windows) {
      const s = sh * 60 + sm;
      const e = eh * 60 + em;
      if (curMin >= s && curMin <= e) { active = true; break; }
      if (s > curMin && s - curMin < nextIn) nextIn = s - curMin;
    }
    if (active) return { cls: 'badge-guided', text: '🔥 Đang mở' };
    if (nextIn <= 60) return { cls: 'badge-edited', text: `⏳ Mở sau ${nextIn}p` };
    return { cls: 'badge-note', text: 'Theo khung giờ' };
  }

  function renderPageAddon(page, h) {
    const slug = page?.slug || '';
    const { esc, linkifyPartnerNamesHtml } = h;

    if (slug === 'thông-tin-cơ-bản/tips-chơi-game') {
      const vn = getVnNow();
      const pad = n => String(n).padStart(2, '0');
      const dateKey = `${vn.getFullYear()}-${pad(vn.getMonth() + 1)}-${pad(vn.getDate())}`;
      const timeStr = `${pad(vn.getHours())}:${pad(vn.getMinutes())} (UTC+7)`;
      let doneSet = new Set();
      try {
        const raw = JSON.parse(localStorage.getItem('naruto_daily_check_v1') || '{}');
        if (raw.date === dateKey && Array.isArray(raw.ids)) doneSet = new Set(raw.ids);
      } catch {}

      return `
        <section class="wiki-sec-card" id="addon-gold-hours">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">⏰</span><span>Lịch Giờ Vàng &amp; Sự Kiện Hằng Ngày (Giờ máy chủ: ${esc(timeStr)})</span></h3>
            <span class="badge badge-guided">${doneSet.size}/${DAILY_TASKS.length} việc hôm nay</span>
          </div>
          <div class="wiki-sec-body">
            <div class="bg-table-wrap">
              <table class="summary-table bg-table">
                <thead>
                  <tr><th>Hoạt động / Sự kiện</th><th>Khung giờ (UTC+7)</th><th>Trạng thái</th><th>Phần thưởng &amp; Ghi chú</th></tr>
                </thead>
                <tbody>
                  ${GOLD_EVENTS.map(ev => {
                    const st = getEventState(ev, vn);
                    const navBtn = ev.anchor
                      ? `<button type="button" class="wiki-inline-partner" data-scroll="${esc(ev.anchor)}">${esc(ev.name)} ↓</button>`
                      : (ev.pid ? `<button type="button" class="wiki-inline-partner" data-jump="${esc(ev.pid)}">${esc(ev.name)} ↗</button>` : `<strong>${linkifyPartnerNamesHtml(esc(ev.name))}</strong>`);
                    return `<tr>
                      <td>${navBtn}</td>
                      <td><code>${esc(ev.timeText)}</code></td>
                      <td><span class="badge ${st.cls}">${esc(st.text)}</span></td>
                      <td>${esc(ev.reward)}</td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
            <div style="margin-top:10px">
              <div style="font-weight:700;font-size:13.5px;margin-bottom:8px">✅ Checklist việc cần làm hôm nay (${esc(dateKey)})</div>
              <div class="tl-mistakes-grid">
                ${DAILY_TASKS.map(t => `
                  <label class="duo-tp-item ${doneSet.has(t.id) ? 'is-checked' : ''}" style="padding:8px 10px">
                    <input type="checkbox" class="addon-daily-cb" data-did="${esc(t.id)}" data-ddate="${esc(dateKey)}" ${doneSet.has(t.id) ? 'checked' : ''} />
                    <span style="font-size:13px">${esc(t.label)}</span>
                  </label>`).join('')}
              </div>
            </div>
            <div class="w-callout" id="addon-uchiha-detail" style="margin-top:12px">
              <strong>⚔️ Chi tiết Event Uchiha Phản Tộc (Cấp 30+ · 12:00–12:30 &amp; 18:30–19:00 · 30 phút/đợt):</strong><br/>
              • Cả máy chủ giữ <strong>3 cổng làng</strong> (bảng 3 cổng ở góc phải có nút <em>Đến</em>). Hạ quái đánh cổng (1 đấu 1) rồi hạ lần lượt 3 boss: <strong>Obito → Madara → Madara Lục Đạo</strong> trước phút 30. <strong>1 cổng sập là cả máy chủ thua.</strong><br/>
              • Thua trận cá nhân bị suy yếu một lúc hoặc hồi sinh ngay. Sau mỗi trận nhận Bạc, Bí thuật, Danh vọng theo sát thương gây ra; cuối đợt (kể cả khi thua) nhận Hộp quà gồm <strong>Mảnh Susanoo, Tinh Thể Susanoo, Tinh túy lục đạo, Tinh túy vĩ thú</strong>.<br/>
              • <strong>Mẹo:</strong> Gom đủ mảnh <strong>Susanoo Itachi</strong> hoặc <strong>Indra</strong> sẽ tự ghép thành <em>Thức tỉnh Susanoo</em>, mở ra pet Susanoo.
            </div>
          </div>
        </section>`;
    }

    if (slug === 'thông-tin-cơ-bản/ashi') {
      return `
        <section class="wiki-sec-card" id="addon-ashikase">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">🔗</span><span>Bảng Tra Cứu 37 Bộ Liên Kết Ashikase (19 Trang)</span></h3>
            <span class="badge badge-milestone" id="ashiCountBadge">37/37 bộ</span>
          </div>
          <div class="wiki-sec-body">
            <div class="w-callout" style="margin-bottom:10px"><strong>Cơ chế (mở Cấp 40):</strong> Mỗi nhẫn giả có <strong>3 ô Ashikase</strong> (ô đầu mở sẵn; ô 2 &amp; 3 mở bằng <em>Mảnh Ashikase</em> nhận khi kích hoạt liên kết). Mỗi bộ liên kết chỉ <strong>1 người đeo tại một lúc</strong>.</div>
            <div class="char-filter-bar" style="margin-bottom:10px">
              <div class="char-filter-top">
                <input type="search" class="char-filter-input" id="ashiSearchInput" placeholder="Tìm tên bộ liên kết, tên nhẫn giả hoặc chỉ số (VD: Obito, Minato, Tốc độ, Máu)..." autocomplete="off" />
              </div>
              <div class="char-filter-chips" id="ashiCatChips">
                <span class="char-filter-label">Nhóm chỉ số:</span>
                <button type="button" class="chip active" data-acat="all">Tất cả</button>
                <button type="button" class="chip" data-acat="atk">Công</button>
                <button type="button" class="chip" data-acat="def">Phòng / Máu</button>
                <button type="button" class="chip" data-acat="spd">Tốc độ / Né / CX</button>
                <button type="button" class="chip" data-acat="crit">Bạo / Tất sát</button>
                <button type="button" class="chip" data-acat="cc">Chakra / Khống chế</button>
              </div>
            </div>
            <div class="bg-table-wrap">
              <table class="summary-table bg-table" id="ashiTable">
                <thead><tr><th>Trang</th><th>Tên bộ liên kết</th><th>Nhẫn giả yêu cầu</th><th>Chỉ số cộng thêm</th></tr></thead>
                <tbody>
                  ${ASHIKASE_SETS.map(s => `
                    <tr data-ashi-row="1" data-acat="${esc(s.cat)}" data-atext="${esc(h.norm(`${s.name} ${s.ninjas.join(' ')} ${s.bonus}`))}">
                      <td>${s.page}/19</td>
                      <td><strong>${esc(s.name)}</strong></td>
                      <td>${s.ninjas.map(n => linkifyPartnerNamesHtml(esc(n))).join(' · ')}</td>
                      <td><span style="color:var(--gold,#facc15);font-weight:600">${esc(s.bonus)}</span></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>`;
    }

    if (slug === 'shop') {
      return `
        <section class="wiki-sec-card" id="addon-shop-guide">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">🏪</span><span>Tra Cứu Cửa Hàng (8 Tab), Tiền Tệ &amp; Công Thức Hợp Thành</span></h3>
          </div>
          <div class="wiki-sec-body">
            <div class="char-filter-chips" id="shopTabChips" style="margin-bottom:10px">
              ${SHOP_TABS.map((t, i) => `<button type="button" class="chip ${i === 0 ? 'active' : ''}" data-shoptab="${esc(t.id)}">${esc(t.label)}</button>`).join('')}
            </div>
            <input type="search" class="char-filter-input" id="shopSearchInput" placeholder="Lọc nhanh vật phẩm trong tab đang xem (VD: Cuộn SS, Lệnh, Bình vũ khí, Hợp thành)..." style="margin-bottom:10px" autocomplete="off" />
            <div id="shopTabBody"></div>
          </div>
        </section>`;
    }

    if (slug === 'thông-tin-cơ-bản/8-môn') {
      return `
        <section class="wiki-sec-card" id="addon-bat-mon">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">⚡</span><span>Bảng 8 Cổng Bát Môn &amp; Công Thức Nâng Cấp</span></h3>
          </div>
          <div class="wiki-sec-body">
            <div class="w-callout"><strong>Cơ chế:</strong> Mở từ <strong>Cấp 36</strong>, riêng cho từng nhẫn giả. Dùng <strong>Năng lượng</strong> &amp; <strong>Mảnh Bát môn</strong> (<code>1.000 Năng lượng = 1.000 EXP</code>). Có <strong>Truyền thừa Bát môn</strong> giúp chuyển bậc sang cổng khác của <em>cùng 1 nhân vật</em>.</div>
            <div class="bg-table-wrap">
              <table class="summary-table bg-table">
                <thead><tr><th>STT</th><th>Tên cổng Bát Môn</th><th>Chỉ số tăng chuyên biệt</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td><strong>Khai Mở</strong></td><td>Phòng thủ / Phòng kỹ năng</td></tr>
                  <tr><td>2</td><td><strong>Thương Môn</strong></td><td>Kháng</td></tr>
                  <tr><td>3</td><td><strong>Sinh Mệnh</strong></td><td>Né tránh (ưu tiên cho Hanzo đánh Boss)</td></tr>
                  <tr><td>4</td><td><strong>Đau Khổ</strong></td><td>Bạo kích</td></tr>
                  <tr><td>5</td><td><strong>Giới Hạn</strong></td><td>Kháng</td></tr>
                  <tr><td>6</td><td><strong>Cảnh Môn</strong></td><td>Chính xác (ưu tiên cho DPS &amp; Hanzo)</td></tr>
                  <tr><td>7</td><td><strong>Kỳ Tích</strong></td><td>Phá kích</td></tr>
                  <tr><td>8</td><td><strong>Tử</strong></td><td>Chakra</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>`;
    }

    if (slug === 'thông-tin-cơ-bản/kenkei') {
      const kenkeiNodes = [
        ['Hồn Kiên Cường', '0/99', 'Huyết kế cấp 1', 'Máu +1.100 / cấp', 'Tất cả trận'],
        ['Mộc Linh', '0/9', 'Hồn Kiên Cường ≥ 9', 'HP +7% (cấp 1)', 'Chỉ PvP'],
        ['Lực Tinh Thần', '0/9', 'Hồn Kiên Cường ≥ 9', 'Hồi phục HP +7% (hút máu, hồi sinh)', 'Chỉ PvP'],
        ['Hỏa Nộ', '0/9', 'Hồn Kiên Cường ≥ 9', 'Tỷ lệ kích hoạt bị động +4%', 'Chỉ PvP'],
        ['Mê Cung Kim Cương', '0/9', 'Hồn Kiên Cường ≥ 9', 'Sát thương kỹ năng -4%', 'Chỉ PvP'],
        ['Tinh Túy Đồng Thuật', '0/9', 'Hồn Kiên Cường ≥ 9', 'Hồi +7 Chakra / vòng', 'Tất cả trận'],
        ['Luân Hồi Mới', '0/9', 'Hồn Kiên Cường ≥ 9', '10% cơ hội giảm hồi chiêu 1 lượt (tối đa 3 lần/trận)', 'Tất cả trận'],
        ['Bão Lực', '0/9', 'Hồn Kiên Cường ≥ 9', 'Chính xác khống chế & Kháng khống chế +5%', 'Tất cả trận'],
        ['Kamui Tĩnh Lặng', '0/9', 'Hồn Kiên Cường ≥ 9', 'Chính xác & Kháng Câm lặng +5%', 'Tất cả trận']
      ];
      return `
        <section class="wiki-sec-card" id="addon-kenkei-struct">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">🧬</span><span>Cấu Trúc 9 Nút Huyết Kế (Tối đa Lv.179)</span></h3>
          </div>
          <div class="wiki-sec-body">
            <div class="w-callout">Tăng cấp bằng <strong>Bí thuật + EXP</strong>, tối đa <strong>Lv.179</strong> (179 điểm, có nút <strong>Đặt lại</strong>). Nâng <em>Hồn Kiên Cường</em> lên cấp 9 để mở 8 nhánh phụ bên ngoài. Tính chi phí nhanh trong <button type="button" class="wiki-inline-partner" data-jump="p40b">Duo Builder</button>.</div>
            <div class="bg-table-wrap">
              <table class="summary-table bg-table">
                <thead><tr><th>Nút Huyết Kế</th><th>Giới hạn</th><th>Điều kiện mở</th><th>Hiệu ứng (mốc cấp 1)</th><th>Phạm vi</th></tr></thead>
                <tbody>
                  ${kenkeiNodes.map(n => `
                    <tr>
                      <td><strong>${esc(n[0])}</strong></td>
                      <td><code>${esc(n[1])}</code></td>
                      <td>${esc(n[2])}</td>
                      <td>${esc(n[3])}</td>
                      <td><span class="badge ${n[4] === 'Chỉ PvP' ? 'badge-edited' : 'badge-guided'}">${esc(n[4])}</span></td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>`;
    }

    if (slug === 'nạp-xèng-code') {
      const vipRows = [
        ['VIP 1', '10', '60%', '+5%', '2', '3', '4', '6', '20', '0', 'Làm mới Đấu trường, Thẻ VIP, Tăng tốc quét'],
        ['VIP 2', '500', '70%', '+8%', '4', '3', '5', '7', '40', '0', 'Quà VIP 2 tặng Thẻ chiêu mộ Jiraiya'],
        ['VIP 3', '1.000', '80%', '+12%', '6', '4', '5', '8', '60', '2', 'Cường hóa 100%, Tự đánh Tháp Thất Lạc, Reset Tinh anh x2'],
        ['VIP 4', '2.000', '90%', '+15%', '8', '4', '6', '9', '80', '3', 'Hợp thành 100%, Săn kho báu tức thì, Nung chảy nhanh'],
        ['VIP 5', '5.000', '90%', '+20%', '15', '4', '6', '10', '100', '4', 'Bạo kích cường hóa (nhảy +2 cấp), +1 Uy tín Đấu trường'],
        ['VIP 6', '10.000', '90%', '+25%', '30', '5', '7', '11', '120', '5', 'Xem kết quả trận đấu, Ghép đá quý nhanh, Reset Tinh anh x3'],
        ['VIP 7', '20.000', '90%', '+30%', '50', '5', '7', '12', '140', '6', 'Reset chiến dịch phó bản x1'],
        ['VIP 8', '50.000', '90%', '+35%', '80', '5', '8', '13', '160', '7', 'Nhận đủ thưởng Tìm mã Kate dù nhập sai'],
        ['VIP 9', '100.000', '90%', '+40%', '100', '6', '8', '14', '180', '8', 'Chuyển Giao Hoàn Hảo (hoàn trả 100% chi phí nâng ĐH)'],
        ['VIP 10', '200.000', '90%', '+45%', '120', '6', '8', '15', '200', '8', 'Mở khóa tối đa đa số giới hạn cơ bản'],
        ['VIP 11', '500.000', '90%', '+50%', '150', '6', '8', '16', '220', '8', 'Reset chiến dịch x3 · EXP nhiệm vụ +11%'],
        ['VIP 12', '1.000.000', '90%', '+55%', '200', '6', '8', '17', '240', '10', 'Mức tối đa mọi chỉ số & đặc quyền VIP']
      ];
      return `
        <section class="wiki-sec-card" id="addon-vip-perks">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">👑</span><span>Bảng Quyền Lợi &amp; Mốc Điểm VIP 1–12 (1 Ngọc Bảo = 1 điểm VIP)</span></h3>
          </div>
          <div class="wiki-sec-body">
            <div class="w-callout"><strong>Mốc VIP đáng giá:</strong> <strong>VIP 3</strong> (Cường hóa 100%, Tự đánh Tháp), <strong>VIP 4</strong> (Hợp thành 100%, Săn kho báu tức thì), <strong>VIP 6</strong> (Ghép ngọc nhanh), <strong>VIP 9</strong> (Chuyển Giao Hoàn Hảo 100% chi phí nâng đồng đội). <em>Lưu ý: VIP tính riêng cho từng nhân vật; Quà VIP cấp cao vẫn nhận được gói các cấp thấp hơn; Quà nạp đầu tặng thẻ Uzumaki Naruto.</em></div>
            <div class="bg-table-wrap">
              <table class="summary-table bg-table">
                <thead>
                  <tr><th>Cấp</th><th>Điểm NB</th><th>QTE Auto</th><th>EXP Quái</th><th>Mèo</th><th>Thuyền</th><th>Cướp</th><th>Kết ấn</th><th>Kim Vũ</th><th>Reset Tháp</th><th>Đặc quyền nổi bật</th></tr>
                </thead>
                <tbody>
                  ${vipRows.map(r => `<tr><td><strong>${esc(r[0])}</strong></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td>${esc(r[5])}</td><td>${esc(r[6])}</td><td>${esc(r[7])}</td><td>${esc(r[8])}</td><td>${esc(r[9])}</td><td>${esc(r[10])}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>`;
    }

    if (slug === 'thông-tin-cơ-bản/cấm-thuật') {
      return `
        <section class="wiki-sec-card" id="addon-cam-thuat">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">🌀</span><span>Cơ Chế Kỹ Năng, Cấm Thuật, Thiên Phú &amp; Biến Thân</span></h3>
          </div>
          <div class="wiki-sec-body">
            <ul class="w-list">
              <li><strong>Kỹ năng (1–4, mở Lv.20):</strong> Dùng <em>Điểm kỹ năng + Bí thuật</em> thắp sáng các ngọc thuộc tính để nâng cấp; các nút nhỏ cộng chỉ số cho <strong>cả nhân vật chính lẫn mọi đồng hành</strong>. <em>Thẻ Ấn chú</em> cho thêm lượt Kết ấn.</li>
              <li><strong>Cấm thuật:</strong> Thắp sáng toàn bộ ngọc thuộc tính để kích hoạt rồi kéo biểu tượng vào ô chiến đấu (VD: Bát Môn Độn Giáp: Máu +100, kích hoạt cần 625 bí thuật).</li>
              <li><strong>Thiên phú (Bồi dưỡng):</strong> Học các nhánh như <em>Cường hóa</em> (% Thể/Nhẫn/Ảo), <em>Cuồng Nộ</em> (% Thiên phú/Sinh lực/Chakra). Đủ <strong>1.200 điểm</strong> sẽ lên bậc kế (<code>C → B → A → S → SS</code>).</li>
              <li><strong>Biến thân:</strong> Chỉ cộng chỉ số cho <strong>nhân vật chính</strong>, dùng <em>Điểm biến thân</em> kiếm từ Phó bản Tinh Anh / Hoang mạc Lục Đạo.</li>
            </ul>
          </div>
        </section>`;
    }

    if (slug === 'thông-tin-cơ-bản/how-to-cày') {
      return `
        <section class="wiki-sec-card" id="addon-farm-guide">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">🌾</span><span>Cẩm Nang Đấu Trường, Nông Trại, Mèo May Mắn &amp; Kế Hoạch Phát Triển</span></h3>
          </div>
          <div class="wiki-sec-body">
            <div class="tl-mistakes-grid">
              <div class="tl-mistake-card is-tip">
                <h4>⚔️ Đấu trường &amp; Nông trại</h4>
                <ul>
                  <li><strong>Đấu trường (Lv.22):</strong> Tự làm mới danh sách <strong>mỗi giờ</strong>, chốt hạng <strong>00:00</strong>; thắng đối thủ <strong>Truy nã</strong> giúp hồi đầy máu đội. Giới hạn <strong>36.000 DV/ngày</strong> (+3.000 khi hạ hết 6 đối thủ); Hạng 1 ngày nhận <code>120.000 DV + 3,6 tr EXP + 1 Huy hiệu Vĩ Thú + 1 Rương Vàng</code>.</li>
                  <li><strong>Liên trảm Đấu trường:</strong> Mốc chuỗi hạ gục <code>3 / 5 / 10 / 15 / 20 / 30 / 50 / 99</code> thưởng EXP (360k → 12,96 tr), Cuộn (B) và 1–30 Điểm Đấu trường (mốc 99 nhận danh hiệu).</li>
                  <li><strong>Nông trại (Lv.13, Xã hội):</strong> <strong>300/300 Sức sống</strong>, tối đa <strong>12 ô đất</strong>. Cây chín sau <code>08:00:00</code> (quá 24h sẽ thối), thu 5 quả = <code>2.500 Bạc + 2 Linh thú quả</code>; <strong>Cây kinh nghiệm</strong> cho <code>24.000 EXP</code>.</li>
                  <li><strong>Bang hội (Lv.28):</strong> Phí lập <code>1.000.000 Bạc</code>. <strong>Boss Bang hội</strong> (Lv.30, 19:00–20:30) cần ở bang <strong>đủ 48 giờ</strong> mới nhận thưởng; <strong>Đại chiến Bang hội</strong> (Lv.35) mở 00:15–00:45.</li>
                </ul>
              </div>
              <div class="tl-mistake-card">
                <h4>🐱 Mèo May Mắn, Kho Báu &amp; Vượt Ải</h4>
                <ul>
                  <li><strong>Mèo may mắn &amp; Kế hoạch phát triển:</strong> Mèo quay 2 → 200 lượt theo VIP; 2 gói đầu tư <strong>1.888 NB</strong> &amp; <strong>5.888 NB</strong> hoàn <strong>250%–300%</strong> từ Lv.30–65.</li>
                  <li><strong>Đại Hải Trình / Săn kho báu (Lv.41):</strong> 5 đảo (<em>Đảo Rùa, Đảo Ruru, Căn cứ, Đảo Lốc, Đảo Quặng</em>). Bị cướp tối đa <strong>2 lần/chuyến</strong> (mất <strong>20%</strong> thưởng/lần); bạn hộ tống nhận <strong>10% DV</strong> nếu thuyền không bị cướp.</li>
                  <li><strong>Hành trình Nhẫn giả (Lv.25, 500 sao):</strong> 8 mốc rương sao (<code>30 / 60 / 100 / 150 / 210 / 280 / 380 / 500</code>) nhận Bạc &amp; Lễ Kim, reset 0:00.</li>
                  <li><strong>Đua Top Vượt Ải &amp; Tinh Anh &amp; Tsunade:</strong> Top 10 vượt 5★ toàn chương (45 sao) nhận đồ <strong>SSS Tân Thủ</strong>; <em>Phó bản Tinh Anh (Lv.24)</em> gồm <strong>11 chương</strong> (quét nhanh cần VIP 3); <em>Tsunade</em> chơi <strong>3 ván/ngày</strong>, lưu chuỗi miễn phí 3 lần/ngày, mốc quà <code>10 → 100</code>.</li>
                </ul>
              </div>
            </div>
            <div style="margin-top:12px">
              <div style="font-weight:700;font-size:13.5px;margin-bottom:6px">🗼 Tháp Thất Lạc (100 Tầng) — Cơ chế Cầu máu &amp; 5 Cụm Rương Thưởng</div>
              <div class="w-callout" style="margin-bottom:8px"><strong>Cơ chế Cầu máu:</strong> Máu khởi đầu = <code>50% + Thưởng Đồng đội</code> (C: <code>+2%</code>, B: <code>+5%</code>, A: <code>+10%</code>, S: <code>+25%</code>). Thất bại trừ <code>20% HP</code>; VIP 3+ mở Tự đánh và Reset Tháp.</div>
              <div class="bg-table-wrap">
                <table class="summary-table bg-table">
                  <thead><tr><th>Cụm tầng</th><th>Mốc rương</th><th>Phần thưởng nổi bật</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Tầng 1–20</strong></td><td>5, 10, 15, 20</td><td>Trái Thú, Hồn Linh Thú C, Đan Dược Thú Đặc Biệt</td></tr>
                    <tr><td><strong>Tầng 21–40</strong></td><td>25, 30, 35, 40</td><td>Trái Thú, Hồn Linh Thú B, Đan Dược Thú Đặc Biệt</td></tr>
                    <tr><td><strong>Tầng 41–60</strong></td><td>45, 50, 55, 60</td><td>Trái Thú, Hồn Linh Thú A, Đan Dược Thú Đặc Biệt</td></tr>
                    <tr><td><strong>Tầng 61–80</strong></td><td>65, 70, 75, 80</td><td>Trái Thú, Hồn Linh Thú S, Đan Dược Thú Đặc Biệt</td></tr>
                    <tr><td><strong>Tầng 81–100</strong></td><td>85, 90, 95, 100</td><td>Mảnh Lục Đạo, Mảnh Vĩ Thú, Mặt nạ biến hình, Mắt Mặt Trăng, Mặt dây chuyền vũ trụ</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div style="margin-top:14px">
              <div style="font-weight:700;font-size:13.5px;margin-bottom:8px">🔥 5 Hoạt Động Lớn &amp; Sự Kiện Định Kỳ</div>
              <div class="tl-mistakes-grid">
                <div class="tl-mistake-card is-tip">
                  <h4>🎡 Bí Cảnh Lục Đạo &amp; Mua Chung &amp; Bảng Hoa</h4>
                  <ul>
                    <li><strong>Bí cảnh Lục Đạo (ngày 1 &amp; 16 hàng tháng):</strong> Vòng quay 18 ô (4 ô góc hiếm) dùng <em>Hắc Ám Câu Ngọc</em> hoặc NB. Quay trượt tích <em>Điểm phúc</em>; nút <em>Phúc lành</em> tốn <code>100 NB/LK</code> tăng tỷ lệ ra ô hiếm.</li>
                    <li><strong>Mua chung:</strong> Đăng ký <strong>Thứ 2–Thứ 5</strong> (chỉ cần đủ số dư, chưa trừ NB), mua giá sàn <strong>Thứ 6–Chủ nhật</strong> (đủ 100 người giảm tới giá sàn, VD <code>300 NB → 100 NB</code>).</li>
                    <li><strong>Bảng hoa:</strong> Đua tuần từ <code>0:00 Thứ 2</code> (2 bảng: Hoa tặng &amp; Hoa nhận), 4 mức tặng <code>1 / 9 / 99 / 999</code> bông.</li>
                  </ul>
                </div>
                <div class="tl-mistake-card">
                  <h4>⚔️ Đại Chiến Nhẫn Giả &amp; Đấu Liên Máy Chủ</h4>
                  <ul>
                    <li><strong>Đại chiến Nhẫn giả (Lv.60+):</strong> 9 khu vực, tối đa <strong>20/20 Lệnh tấn công</strong>, <strong>5 ô mỏ</strong>. Chiếm mỏ giữ tối đa <strong>4 giờ</strong> (bảo vệ 15 phút đầu), phát quà <code>0:00</code> (giờ vàng x5/x8).</li>
                    <li><strong>Đấu liên máy chủ (Lv.50+):</strong> Vòng loại tự động (thua 3 trận bị loại); Top 32 đánh <strong>BO5</strong> (có thể điều khiển tay nếu vào phòng trước khi trận bắt đầu). Thưởng <em>Thiên địa ngọc bài, DV, Điểm biến thân, Bạc</em>.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>`;
    }

    if (slug === 'thông-tin-cơ-bản/đá-quý') {
      const tamLucTuPhong = [
        ['Cấp 1', 'Lv.1', '+20', '+11'],
        ['Cấp 2', 'Lv.20', '+30', '+16'],
        ['Cấp 3', 'Lv.35', '+40', '+25'],
        ['Cấp 4', 'Lv.45', '+55', '+37'],
        ['Cấp 5', 'Lv.55', '+75', '+52'],
        ['Cấp 6', 'Lv.60', '+100', '+71'],
        ['Cấp 7', 'Lv.65', '+130', '+92'],
        ['Cấp 8', 'Lv.70', '+165', '+117'],
        ['Cấp 9', 'Lv.75', '+200', '+146'],
        ['Cấp 10', 'Lv.80', '+245', '+177'],
        ['Cấp 11', 'Lv.85', '+295', '+212'],
        ['Cấp 12', 'Lv.90', '+350', '+250']
      ];
      const otherGems = [
        ['Đá công hệ phái', 'Công hệ phái', '+50 (Lv.1)', '+400 (Lv.60)', '+1.200 (Lv.80)', '+2.000 (Lv.90)'],
        ['Đá công kỹ năng', 'Công kỹ năng', '+15 (Lv.30)', '+120 (Lv.60)', '+360 (Lv.80)', '+600 (Lv.90)'],
        ['Đá phòng hệ phái', 'Phòng hệ phái', '+30 (Lv.1)', '+240 (Lv.60)', '+720 (Lv.80)', '+1.200 (Lv.90)'],
        ['Đá phòng kỹ năng', 'Phòng kỹ năng', '+45 (Lv.35)', '+360 (Lv.60)', '+1.080 (Lv.80)', '+1.800 (Lv.90)'],
        ['Đá máu', 'Máu (HP)', '+1.000 (Lv.50)', '+6.000 (Lv.60)', '+12.500 (Lv.80)', '+20.000 (Lv.90)'],
        ['Đá dẻo', 'Dẻo dai', '+50 (Lv.1)', '+300 (Lv.60)', '+500 (Lv.80)', '+600 (Lv.90)'],
        ['Đá chính xác', 'Chính xác', '+50 (Lv.1)', '+300 (Lv.60)', '+500 (Lv.80)', '+600 (Lv.90)'],
        ['Đá phá kích', 'Phá kích', '+50 (Lv.1)', '+300 (Lv.60)', '+500 (Lv.80)', '+600 (Lv.90)'],
        ['Đá chakra', 'Chakra', '+1 (Lv.1)', '+6 (Lv.60)', '+12 (Lv.80)', '+16 (Lv.90)'],
        ['Đá tốc', 'Tốc độ', '+100 (Lv.1)', '+500 (Lv.60)', '+1.090 (Lv.80)', '+1.500 (Lv.90)'],
        ['Đá né', 'Né tránh', '+25 (Lv.1)', '+105 (Lv.60)', '+255 (Lv.80)', '+360 (Lv.90)'],
        ['Đá bạo kích', 'Bạo kích', '+50 (Lv.1)', '+225 (Lv.60)', '+425 (Lv.80)', '+555 (Lv.90)'],
        ['Đá chống đỡ', 'Chống đỡ', '+50 (Lv.1)', '+225 (Lv.60)', '+425 (Lv.80)', '+555 (Lv.90)'],
        ['Đá quý Kháng', 'Kháng khống chế', '+100 (Lv.1)', '+250 (Lv.50)', '+600 (Lv.70)', '+1.000 (Lv.80)'],
        ['Đá bị động', 'Tỷ lệ KN bị động', '+0,5% (Lv.1)', '+2,25% (Lv.50)', '+4% (Lv.70)', '+5% (Lv.80)']
      ];
      return `
        <section class="wiki-sec-card" id="addon-gems-list">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">💎</span><span>Bảng Chỉ Số Đầy Đủ 17 Dòng Đá Quý (Cấp 1 – Cấp 12)</span></h3>
          </div>
          <div class="wiki-sec-body">
            <div class="w-callout"><strong>Hợp thành Đá quý (mở Cấp 34):</strong> Mỗi món trang bị <strong>không gắn được 2 đá cùng loại</strong>. Ghép 5 viên cùng cấp lên 1 viên cấp cao hơn (VIP 1–3 tỷ lệ 80%, <strong>VIP 4+ đạt 100%</strong>; VIP 6+ mở <strong>Ghép ngọc nhanh</strong>).</div>
            <div style="font-weight:700;font-size:13.5px;margin:10px 0 6px">🔥 Đá quý Tam Lực (Tất sát) &amp; Đá quý Tứ Phong Ấn (Giảm sát thương phải nhận)</div>
            <div class="bg-table-wrap">
              <table class="summary-table bg-table">
                <thead><tr><th>Cấp đá</th><th>Lv yêu cầu</th><th>Đá Tam Lực (Tất sát)</th><th>Đá Tứ Phong Ấn (Giảm ST nhận)</th></tr></thead>
                <tbody>
                  ${tamLucTuPhong.map(r => `<tr><td><strong>${esc(r[0])}</strong></td><td>${esc(r[1])}</td><td><span style="color:var(--gold,#facc15);font-weight:600">${esc(r[2])}</span></td><td><span style="color:var(--gold,#facc15);font-weight:600">${esc(r[3])}</span></td></tr>`).join('')}
                </tbody>
              </table>
            </div>
            <div style="font-weight:700;font-size:13.5px;margin:12px 0 6px">💠 Toàn bộ 15 dòng Đá quý còn lại (Mốc Cấp 1 · Cấp 6 · Cấp 10 · Cấp 12)</div>
            <div class="bg-table-wrap">
              <table class="summary-table bg-table">
                <thead><tr><th>Loại Đá Quý</th><th>Thuộc tính</th><th>Cấp 1</th><th>Cấp 6</th><th>Cấp 10</th><th>Cấp 12</th></tr></thead>
                <tbody>
                  ${otherGems.map(g => `<tr><td><strong>${esc(g[0])}</strong></td><td>${esc(g[1])}</td><td>${esc(g[2])}</td><td>${esc(g[3])}</td><td>${esc(g[4])}</td><td><span style="color:var(--gold,#facc15);font-weight:600">${esc(g[5])}</span></td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>`;
    }

    if (slug === 'thông-tin-cơ-bản/item-cơ-bản-tác-vụ-cơ-bản-của-game') {
      return `
        <section class="wiki-sec-card" id="addon-training-synthesis">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">⚒️</span><span>Bồi Dưỡng, Truyền Thừa, Chất Lượng Trang Bị &amp; Hợp Thành</span></h3>
          </div>
          <div class="wiki-sec-body">
            <div class="tl-mistakes-grid">
              <div class="tl-mistake-card is-tip">
                <h4>💪 Bồi Dưỡng &amp; Truyền Thừa Đồng Hành</h4>
                <ul>
                  <li><strong>Bồi dưỡng:</strong> Tăng 4 dòng chỉ số gốc, giới hạn tối đa = <code>5 × Cấp nhân vật chính</code> (Lv.120 tối đa <code>600</code>). Tốn <strong>Phong Ấn Câu Ngọc</strong> hoặc <strong>5 LK / 5 NB</strong> mỗi lần.</li>
                  <li><strong>Truyền thừa (từ Lv.50, đồng hành B+):</strong> <strong>Huyết kế của 2 đồng hành đổi chỗ cho nhau</strong>; tài nguyên nâng bậc hoàn qua Hộp thư, Bát Môn hoàn về kho.</li>
                  <li><strong>Truyền thừa thường (2.000.000 Bạc):</strong> Chuyển <strong>80%</strong> điểm Bồi dưỡng &amp; Bát Môn.</li>
                  <li><strong>Truyền thừa hoàn mỹ (2.000 LK/NB + VIP 9):</strong> Chuyển <strong>100%</strong> điểm Bồi dưỡng &amp; Bát Môn.</li>
                </ul>
              </div>
              <div class="tl-mistake-card">
                <h4>✨ Chất Lượng Trang Bị &amp; Hợp Thành / Thần Khí</h4>
                <ul>
                  <li><strong>Chất lượng (Cường hóa → Chất lượng):</strong> Cộng % toàn bộ thuộc tính trang bị: <code>B +5%</code> · <code>A +8%</code> · <code>S +12%</code> · <code>SS +15%</code> · <code>SSS +20%</code>.</li>
                  <li><strong>Hợp thành Trang bị:</strong> Ghép 5 món cùng màu (<code>80%</code> thường, <strong>VIP 4 đạt 100%</strong>). Cấp cường hóa về 0 nhưng <strong>hoàn lại Bạc đã cường hóa</strong>; thất bại chỉ mất 4 món phụ; đồ đã khảm đá không ghép được.</li>
                  <li><strong>Chế tạo Thần khí:</strong> Dùng công thức trong Túi đồ cho trang bị vàng <strong>cấp 50 &amp; 80</strong>, <strong>giữ nguyên cấp cường hóa</strong> chuyển sang Thần khí.</li>
                </ul>
              </div>
            </div>
            <div style="margin-top:12px">
              <div style="font-weight:700;font-size:13.5px;margin-bottom:6px">🔓 Bảng Mốc Mở Tính Năng Chính Xác &amp; Thời Hạn Quan Trọng</div>
              <div class="w-callout" style="margin-bottom:8px">
                <strong>Quy tắc ẩn hay nhầm:</strong> Hộp thư giữ quà tối đa <strong>30 ngày</strong> · <em>Điểm danh (Lv.1)</em> bù tốn <strong>10 LK</strong> · <em>Bạn bè (Lv.11)</em> tối đa <strong>50 bạn &amp; 50 chặn</strong> cùng server · <em>Kế hoạch phát triển</em> &amp; <em>Lễ kim lễ hội</em> chỉ bán <strong>30 ngày đầu mở server</strong> · <em>Quà 7 ngày theo kỳ</em> (ngày 1 &amp; 16) bỏ ngày là mất, còn <em>Quà 7 ngày tân thủ</em> Ngày 1 tặng <strong>Sách Đổi tên</strong> · <em>Biến thân</em> đã Tiến hóa sẽ <strong>vĩnh viễn</strong>.
              </div>
              <div class="bg-table-wrap">
                <table class="summary-table bg-table">
                  <thead><tr><th>Cấp mở</th><th>Tính năng mở khóa</th><th>Cấp mở</th><th>Tính năng mở khóa</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Lv.6</strong></td><td>Bố trận (3 vị trí)</td><td><strong>Lv.36</strong></td><td>Bát môn (có Truyền thừa cùng người)</td></tr>
                    <tr><td><strong>Lv.13</strong></td><td>Nông trại (300/300 Sức sống)</td><td><strong>Lv.40</strong></td><td>Chiến dịch · Ashikase · Thuyền · Sách A</td></tr>
                    <tr><td><strong>Lv.25</strong></td><td>Hành trình Nhẫn giả (500 sao)</td><td><strong>Lv.41</strong></td><td>Săn kho báu (Đại Hải Trình)</td></tr>
                    <tr><td><strong>Lv.28</strong></td><td>Bang hội (1.000.000 Bạc)</td><td><strong>Lv.50</strong></td><td>Thông linh thú · Sách S · Đấu liên SV</td></tr>
                    <tr><td><strong>Lv.30</strong></td><td>Boss Bang · Uchiha · Chiến trường phe · Sách B</td><td><strong>Lv.60</strong></td><td>Đại chiến Nhẫn giả (9 khu vực)</td></tr>
                    <tr><td><strong>Lv.31–35</strong></td><td>Phó bản cốt truyện (31) · Đá quý (34) · Đại chiến Bang (35)</td><td><strong>Lv.70</strong></td><td>Huyết kế (mở theo Hồn Kiên Cường)</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div style="margin-top:14px">
              <div style="font-weight:700;font-size:13.5px;margin-bottom:6px">🎭 Biến Thân (69 Dạng · 8 Nhóm) &amp; Shop 42 Thẻ Biến Thân</div>
              <div class="w-callout" style="margin-bottom:8px">
                <strong>Cơ chế:</strong> Chỉ cộng chỉ số cho <strong>nhân vật chính</strong>, có ô tick <em>Biến thân không đổi skill</em>. Nâng cấp bằng <strong>Điểm biến thân</strong>. Đạt đủ số lần biến thân (<code>Akatsuki</code> 100 lần, <code>Nhất Vĩ</code> 50 lần) hoặc bấm <em>Tiến hóa</em> (<code>1 NB</code>) sẽ mở <strong>vĩnh viễn không giới hạn thời gian</strong>.
              </div>
              <div class="bg-table-wrap">
                <table class="summary-table bg-table">
                  <thead><tr><th>Giá (Mặt nạ biến thân)</th><th>Thẻ biến thân tương ứng (42 thẻ)</th></tr></thead>
                  <tbody>
                    <tr><td><strong>10 Mặt nạ</strong></td><td>Jiraiya, Tsunade, Orochimaru, Itachi Uchiha, Kisame, Deidara, Sasori, Kakuzu, Hidan, Zetsu, Tobi, Konan</td></tr>
                    <tr><td><strong>15 – 20 Mặt nạ</strong></td><td>Hanzo (15) · Naruto Tiên Nhân, Sasuke Nguyền Rủa (20)</td></tr>
                    <tr><td><strong>50 – 60 Mặt nạ</strong></td><td>Shukaku Nhất Vĩ (50) · Naruto Chakra Cửu Vĩ, Sasuke Kẻ Phản Bội, Minato Namikaze (60)</td></tr>
                    <tr><td><strong>80 – 85 Mặt nạ</strong></td><td>Ngũ Kage: Mei, Gaara, Raikage A, Onoki, Hokage Tsunade (80) · Bà Chiyo, Hiruzen, Kinkaku &amp; Ginkaku (85)</td></tr>
                    <tr><td><strong>100 Mặt nạ</strong></td><td>Tobirama Senju, Hashirama Senju, Obito Thập Vĩ</td></tr>
                    <tr><td><strong>150 Mặt nạ</strong></td><td>9 Jinchuriki Nhất Vĩ → Cửu Vĩ (Gaara, Yugito, Yagura, Roshi, Han, Utakata, Fuu, Killer Bee, Naruto)</td></tr>
                    <tr><td><strong>200 – 250 Mặt nạ</strong></td><td>Kabuto Tiên Nhân Thuật, Madara (200) · Madara Tiên Nhân Thuật (250)</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>`;
    }

    if (slug === 'thông-tin-cơ-bản/pet-linh-thú') {
      return `
        <section class="wiki-sec-card" id="addon-pet-rules">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">🐾</span><span>Quy Tắc Thông Linh Thú (Cấp 50) &amp; Chi Tiết Pet Susanoo</span></h3>
          </div>
          <div class="wiki-sec-body">
            <ul class="w-list">
              <li><strong>Hạ cấp Thông linh thú:</strong> Có thể hạ cấp thú để <strong>thu hồi lại một phần Linh thú quả</strong> đã nuôi.</li>
              <li><strong>Cẩn thận khi Tẩy luyện:</strong> Tẩy luyện sao có thể ra <strong>ít sao hơn</strong> hiện tại, nên kiểm tra kỹ kết quả trước khi bấm <strong>Lưu</strong>.</li>
            </ul>
            <div class="tl-mistakes-grid" style="margin-top:10px">
              <div class="tl-mistake-card is-tip">
                <h4>⚡ Susanoo Indra (4★ · Lv.1)</h4>
                <ul>
                  <li><strong>Chỉ số:</strong> Máu <code>+10.625</code> · Công hệ <code>+5.100</code> · Công KN <code>+6.800</code> · Phòng KN <code>+1.700</code> · Chakra <code>+85</code>.</li>
                  <li><strong>Kỹ năng 1 (Cấp 4):</strong> +<code>3.400</code> Công kỹ năng.</li>
                  <li><strong>Kỹ năng 2 (Cấp 4):</strong> +<code>1.700</code> Chính xác.</li>
                  <li><strong>Kỹ năng 3 (Cấp 4):</strong> +<code>10%</code> Kháng Câm lặng.</li>
                  <li><strong>Kỹ năng 4 (Susanoo: Tụ Lực):</strong> Cứ mỗi lần thi triển kỹ năng tích 1 tầng; đến <strong>đòn thứ 3 tăng +30% sát thương</strong>.</li>
                </ul>
              </div>
              <div class="tl-mistake-card">
                <h4>🛡️ Susanoo Itachi (2★ · Lv.1)</h4>
                <ul>
                  <li><strong>Chỉ số:</strong> Máu <code>+12.100</code> · Phòng hệ <code>+2.200</code> · Phòng KN <code>+6.600</code> · Dẻo dai <code>+633</code> · Chakra <code>+41</code>.</li>
                  <li><strong>Kỹ năng 1 (Cấp 2):</strong> +<code>2.200</code> Phòng kỹ năng.</li>
                  <li><strong>Kỹ năng 2 (Cấp 2):</strong> +<code>550</code> Dẻo dai.</li>
                  <li><strong>Kỹ năng 3 (Kiếm Totsuka):</strong> Kỹ năng tấn công (kể cả bị động) có <strong>11%</strong> gây choáng 1 lượt.</li>
                  <li><strong>Kỹ năng 4 (Yata — Phản Kích):</strong> Lần đầu máu xuống dưới <strong>50%</strong> mà còn sống, đòn kế tiếp <strong>chắc chắn trúng &amp; gây choáng 1 lượt</strong> (1 lần/trận).</li>
                </ul>
              </div>
            </div>
          </div>
        </section>`;
    }

    if (slug === 'chiêu-mộ-đồng-hành/shop-chiêu-mộ') {
      const recruitTabs = [
        { id: 'hocvien', label: 'Học viên (17)' },
        { id: 'akatsuki', label: 'Akatsuki (10)' },
        { id: 'kage', label: 'Kage (19)' },
        { id: 'jinchuuriki', label: 'Jinchuuriki (12)' }
      ];
      return `
        <section class="wiki-sec-card" id="addon-shop-chieu-mo">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">🎴</span><span>Chiêu Mộ (3 Mức Lật Thẻ) &amp; Shop Chiêu Mộ (4 Tab · 58 Vật Phẩm)</span></h3>
          </div>
          <div class="wiki-sec-body">
            <div class="w-callout" style="margin-bottom:10px">
              <strong>3 Mức Lật Thẻ Chiêu Mộ (mỗi mức <code>1 lượt miễn phí/ngày</code>):</strong> <strong>10 NB/LK</strong> (Thẻ ĐH B) · <strong>100 NB/LK</strong> (100% Thẻ ĐH A) · <strong>500 NB</strong> (100% Thẻ ĐH S/SS). Sách hạng B/A/S mở ở <strong>Cấp 30 / 40 / 50</strong>. Trong Sách Nhẫn Giả (71 tướng) đã hiện 2 tướng <em>(Sắp ra mắt)</em>: <strong>Naruto Lục Đạo</strong> &amp; <strong>Sasuke Mangekyou Sharingan</strong>.
            </div>
            <div class="char-filter-chips" id="recruitTabChips" style="margin-bottom:10px">
              ${recruitTabs.map((t, i) => `<button type="button" class="chip ${i === 0 ? 'active' : ''}" data-rtab="${esc(t.id)}">${esc(t.label)}</button>`).join('')}
            </div>
            <input type="search" class="char-filter-input" id="recruitSearchInput" placeholder="Lọc nhanh tên đồng hành hoặc loại tiền tệ (VD: Tsukuyomi, Minato, Hanzo, 250)..." style="margin-bottom:10px" autocomplete="off" />
            <div id="recruitTabBody"></div>
          </div>
        </section>`;
    }

    return '';
  }

  function wirePageAddon(art, page, h) {
    const slug = page?.slug || '';
    const { esc, alignNumericTableCells, matchesQueryWithAliases } = h;

    if (slug === 'thông-tin-cơ-bản/tips-chơi-game') {
      art.querySelectorAll('[data-scroll]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.getElementById(btn.dataset.scroll)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      art.querySelectorAll('.addon-daily-cb').forEach(cb => {
        cb.addEventListener('change', () => {
          const dateKey = cb.dataset.ddate;
          let raw = { date: dateKey, ids: [] };
          try {
            const parsed = JSON.parse(localStorage.getItem('naruto_daily_check_v1') || '{}');
            if (parsed.date === dateKey && Array.isArray(parsed.ids)) raw = parsed;
          } catch {}
          const set = new Set(raw.ids);
          if (cb.checked) set.add(cb.dataset.did);
          else set.delete(cb.dataset.did);
          localStorage.setItem('naruto_daily_check_v1', JSON.stringify({ date: dateKey, ids: [...set] }));
          cb.closest('.duo-tp-item')?.classList.toggle('is-checked', cb.checked);
        });
      });
    }

    if (slug === 'thông-tin-cơ-bản/ashi') {
      let curCat = 'all';
      let curQ = '';
      const filterAshi = () => {
        const rows = [...art.querySelectorAll('[data-ashi-row="1"]')];
        let vis = 0;
        for (const r of rows) {
          const okCat = curCat === 'all' || (r.dataset.acat || '').split(',').includes(curCat);
          const okQ = !curQ.trim() || matchesQueryWithAliases(r.dataset.atext || '', curQ);
          const show = okCat && okQ;
          r.style.display = show ? '' : 'none';
          if (show) vis++;
        }
        const b = art.querySelector('#ashiCountBadge');
        if (b) b.textContent = `${vis}/${rows.length} bộ`;
      };
      art.querySelector('#ashiSearchInput')?.addEventListener('input', e => { curQ = e.target.value; filterAshi(); });
      art.querySelector('#ashiCatChips')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-acat]');
        if (!btn) return;
        curCat = btn.dataset.acat;
        art.querySelectorAll('#ashiCatChips .chip').forEach(c => c.classList.toggle('active', c === btn));
        filterAshi();
      });
    }

    if (slug === 'shop') {
      let activeTab = SHOP_TABS[0].id;
      let shopQ = '';
      const drawShopTab = () => {
        const tab = SHOP_TABS.find(t => t.id === activeTab) || SHOP_TABS[0];
        const box = art.querySelector('#shopTabBody');
        if (!box) return;
        const rows = tab.items.filter(it => !shopQ.trim() || matchesQueryWithAliases(h.norm(it.join(' ')), shopQ));
        box.innerHTML = `
          <div class="field-hint" style="margin-bottom:8px">Đơn vị chính: <strong>${esc(tab.currency)}</strong> · Hiển thị ${rows.length}/${tab.items.length} mục</div>
          <div class="bg-table-wrap">
            <table class="summary-table bg-table">
              <thead><tr><th>Vật phẩm / Cơ chế</th><th>Giá / Công thức</th><th>Ghi chú</th></tr></thead>
              <tbody>
                ${rows.length
                  ? rows.map(r => `<tr><td><strong>${esc(r[0])}</strong></td><td><span style="color:var(--gold,#facc15);font-weight:600">${esc(r[1])}</span></td><td>${esc(r[2])}</td></tr>`).join('')
                  : '<tr><td colspan="3" style="text-align:center;color:var(--text-3)">Không có vật phẩm khớp từ khóa.</td></tr>'}
              </tbody>
            </table>
          </div>`;
        alignNumericTableCells(box);
      };
      art.querySelector('#shopTabChips')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-shoptab]');
        if (!btn) return;
        activeTab = btn.dataset.shoptab;
        art.querySelectorAll('#shopTabChips .chip').forEach(c => c.classList.toggle('active', c === btn));
        drawShopTab();
      });
      art.querySelector('#shopSearchInput')?.addEventListener('input', e => {
        shopQ = e.target.value;
        drawShopTab();
      });
      drawShopTab();
    }

    if (slug === 'chiêu-mộ-đồng-hành/shop-chiêu-mộ') {
      const RECRUIT_DATA = {
        hocvien: {
          currency: 'Điểm chiêu mộ',
          items: [
            ['Sasuke, Sakura, Naruto, Shikamaru, Hyuga Hinata, Rock Lee', '40 Điểm chiêu mộ', 'Nhóm Học viên C–B'],
            ['Aburame Shino', '100 Điểm chiêu mộ', 'Hạng A'],
            ['Guy, Gaara, Kakashi', '120 Điểm chiêu mộ', 'Hạng A'],
            ['Yamato, Darui, Kimimaro', '250 Điểm chiêu mộ', 'Hạng A cao'],
            ['Tsunade, Jiraiya, Orochimaru', '600 Điểm chiêu mộ', 'Tam Nhẫn S'],
            ['Hanzo', '750 Điểm chiêu mộ', 'Hạng S ăn Boss']
          ]
        },
        akatsuki: {
          currency: 'Tsukuyomi',
          items: [
            ['Itachi, Kisame, Deidara, Sasori, Kakuzu, Hidan, Zetsu, Tobi, Konan, Pain', '20 Tsukuyomi / thẻ', 'Đủ 10 thành viên Akatsuki (SS)']
          ]
        },
        kage: {
          currency: 'TTLĐ / Tsukuyomi / Thiên địa ngọc bài / TTVT',
          items: [
            ['Thẻ chiêu mộ [Obito Niên Thiếu]', '150 Tinh túy lục đạo', 'Hạng SS'],
            ['Chứng nhận Mizukage / Kazekage / Raikage / Tsuchikage', '200 Tinh túy lục đạo', 'Đổi Kage SS'],
            ['Chứng nhận Hokage', '250 Tinh túy lục đạo', 'Đổi Hokage Tsunade SS'],
            ['Thẻ chiêu mộ [Bà Chiyo]', '25 Tsukuyomi', 'Hạng S'],
            ['Thẻ chiêu mộ [Kinkaku và Ginkaku]', '50 Tsukuyomi', 'Hạng SS'],
            ['Thẻ [Naruto Tiên Nhân] / [Sasuke Nguyền Ấn] / [Gaara Quái Thú]', '100 Thiên địa ngọc bài', 'Hạng S đặc biệt'],
            ['[Naruto với chakra Cửu Vĩ] / [Sasuke Tiên nhân]', '250 Thiên địa ngọc bài', 'Hạng SS đặc biệt'],
            ['[Tobirama Senju] / [Uchiha Obito] / [Minato Namikaze] / [Sarutobi Hiruzen]', '250 Tinh túy vĩ thú', 'Nhóm SSP'],
            ['Thẻ chiêu mộ [Hashirama Senju]', '300 Tinh túy vĩ thú', 'Nhóm SSP'],
            ['Thẻ chiêu mộ [Obito Thập Vĩ]', '400 Tinh túy vĩ thú', 'Nhóm SSP']
          ]
        },
        jinchuuriki: {
          currency: 'Tsukuyomi',
          items: [
            ['Gaara (Nhất Vĩ) → Fuu (Thất Vĩ) (7 thẻ)', '150 Tsukuyomi / thẻ', 'Jinchuriki 1–7 Vĩ (SSS)'],
            ['Killer Bee Jinchuriki Bát Vĩ', '200 Tsukuyomi', 'Jin8 (SSS)'],
            ['Naruto Jinchuriki Cửu Vĩ / Kabuto Tiên Nhân / Madara', '250 Tsukuyomi / thẻ', 'Top SSS'],
            ['Madara Lục Đạo', '300 Tsukuyomi', 'SSS tối thượng']
          ]
        }
      };
      let rTab = 'hocvien';
      let rQ = '';
      const drawRecruitTab = () => {
        const data = RECRUIT_DATA[rTab] || RECRUIT_DATA.hocvien;
        const box = art.querySelector('#recruitTabBody');
        if (!box) return;
        const rows = data.items.filter(it => !rQ.trim() || matchesQueryWithAliases(h.norm(it.join(' ')), rQ));
        box.innerHTML = `
          <div class="field-hint" style="margin-bottom:8px">Đơn vị đổi: <strong>${esc(data.currency)}</strong> · ${rows.length}/${data.items.length} mục</div>
          <div class="bg-table-wrap">
            <table class="summary-table bg-table">
              <thead><tr><th>Thẻ đồng hành / Chứng nhận</th><th>Giá đổi</th><th>Nhóm / Ghi chú</th></tr></thead>
              <tbody>
                ${rows.length
                  ? rows.map(r => `<tr><td><strong>${esc(r[0])}</strong></td><td><span style="color:var(--gold,#facc15);font-weight:600">${esc(r[1])}</span></td><td>${esc(r[2])}</td></tr>`).join('')
                  : '<tr><td colspan="3" style="text-align:center;color:var(--text-3)">Không có mục khớp từ khóa.</td></tr>'}
              </tbody>
            </table>
          </div>`;
        alignNumericTableCells(box);
      };
      art.querySelector('#recruitTabChips')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-rtab]');
        if (!btn) return;
        rTab = btn.dataset.rtab;
        art.querySelectorAll('#recruitTabChips .chip').forEach(c => c.classList.toggle('active', c === btn));
        drawRecruitTab();
      });
      art.querySelector('#recruitSearchInput')?.addEventListener('input', e => {
        rQ = e.target.value;
        drawRecruitTab();
      });
      drawRecruitTab();
    }

    alignNumericTableCells(art);
  }

  function getSearchText(slug) {
    if (slug === 'thông-tin-cơ-bản/ashi') {
      return ASHIKASE_SETS.map(s => `${s.name} ${s.ninjas.join(' ')} ${s.bonus}`).join(' ');
    }
    if (slug === 'shop') {
      return SHOP_TABS.map(t => `${t.label} ${t.currency} ${t.items.map(i => i.join(' ')).join(' ')}`).join(' ');
    }
    if (slug === 'shop/shop-sự-kiện' || slug === 'shop/shop-thiên-địa-ngọc-bài' || slug === 'shop/shop-nb-lễ-kim' || slug === 'shop/shop-điểm-mỹ-thực') {
      const live = window.WIKI_SHOPS_LIVE || {};
      const pool = slug === 'shop/shop-sự-kiện'
        ? [...(live.suKien || []), ...(live.vip6 || [])]
        : slug === 'shop/shop-thiên-địa-ngọc-bài'
          ? (live.thienDia || [])
          : slug === 'shop/shop-nb-lễ-kim'
            ? [...(live.nguyenLieu || []), ...(live.boTro || []), ...(live.boTroVip || [])]
            : (live.trangBi || []);
      return pool.map(it => `${it.name} ${it.price} ${it.desc || ''}`).join(' ');
    }
    if (slug === 'thông-tin-cơ-bản/tips-chơi-game') {
      return `${GOLD_EVENTS.map(e => `${e.name} ${e.timeText} ${e.reward}`).join(' ')} Manh Susanoo Itachi Indra Thuc tinh Susanoo 3 cong lang`;
    }
    if (slug === 'thông-tin-cơ-bản/8-môn') {
      return 'Bat mon 8 cong Khai Mo Thuong Mon Sinh Menh Dau Kho Gioi Han Canh Mon Ky Tich Tu 1000 nang luong exp';
    }
    if (slug === 'thông-tin-cơ-bản/kenkei') {
      return 'Hon Kien Cuong Moc Linh Luc Tinh Than Hoa No Me Cung Kim Cuong Tinh Tuy Dong Thuat Luan Hoi Moi Bao Luc Kamui Tinh Lang Lv.179';
    }
    if (slug === 'nạp-xèng-code') {
      return 'VIP 1 VIP 2 VIP 3 VIP 4 VIP 5 VIP 6 VIP 7 VIP 8 VIP 9 VIP 10 VIP 11 VIP 12 Hop thanh 100% Chuyen giao hoan hao Meo chieu tai';
    }
    if (slug === 'thông-tin-cơ-bản/đá-quý') {
      return 'Da quy Tam Luc tat sat Tu Phong An giam sat thuong Da cong he phai cong ky nang phong he phai phong ky nang mau deo chinh xac pha kich chakra toc ne bao kich chong do khang khong che bi dong cap 12';
    }
    if (slug === 'thông-tin-cơ-bản/how-to-cày') {
      return 'Dau truong 36000 danh vong lien tram nong trai 300 suc song 12 o dat meo may man ke hoach phat trien 1888 5888 nb Thap That Lac 100 tang Dai Hai Trinh Dao Rua Bang hoi 48h Hanh trinh Nhan gia 500 sao SSS Tan Thu Bi canh Luc Dao Mua chung Bang hoa Dau lien may chu Dai chien Nhan gia 9 khu vuc 20 lenh';
    }
    if (slug === 'thông-tin-cơ-bản/item-cơ-bản-tác-vụ-cơ-bản-của-game') {
      return 'Boi duong Phong An Cau Ngoc Truyen thua 2000000 Bac hoan my VIP 9 Chat luong trang bi B 5% A 8% S 12% SS 15% SSS 20% Hop thanh Than khi cap 50 80 Moc mo tinh nang Lv.6 Lv.70 Hop thu 30 ngay Bien than 69 dang 42 the mat na bien than';
    }
    if (slug === 'thông-tin-cơ-bản/pet-linh-thú') {
      return 'Thong linh thu cap 50 ha cap tra lai linh thu qua tay luyen sao Susanoo Indra Susanoo Itachi Kiem Totsuka Yata Phan Kich Tu Luc';
    }
    if (slug === 'chiêu-mộ-đồng-hành/shop-chiêu-mộ') {
      return 'Shop chieu mo Hoc vien Akatsuki Kage Jinchuuriki Tsukuyomi Diem chieu mo 10NB 100NB 500NB Naruto Luc Dao Sasuke Mangekyou Sharingan';
    }

    return '';
  }

  function parseArenaShopBlocks(page, safeUrl) {
    const sets = [];
    let curSet = null;
    let curItem = null;
    let mode = '';
    let imgBuf = [];
    const buildGuides = [];
    let curGuide = null;
    const lbImages = (page.imgs || []).map((im, i) => ({
      src: safeUrl(typeof im === 'string' ? im : im.src),
      alt: (typeof im === 'object' && im.alt) ? im.alt : `${page.title} — ảnh ${i + 1}`
    })).filter(x => x.src);
    const srcToLb = new Map(lbImages.map((im, i) => [im.src, i]));

    const flushImgBufToSetPool = () => {
      if (!imgBuf.length) return;
      if (curSet) curSet.craftPool.push(...imgBuf);
      imgBuf = [];
    };

    const ensureSet = (title) => {
      const s = { id: `aset-${sets.length + 1}`, title: title || page.title, items: [], craftPool: [], extraCraftImgs: [] };
      sets.push(s);
      curSet = s;
      return s;
    };

    for (const b of (page.blocks || [])) {
      if (!b) continue;
      if (b.type === 'img') {
        const src = safeUrl(b.src);
        if (src) imgBuf.push({ src, lbIdx: srcToLb.has(src) ? srcToLb.get(src) : 0 });
        continue;
      }
      const line = String(b.text || '').replace(/\u00a0/g, ' ').trim();
      if (!line || /^-+$/.test(line)) continue;
      const low = line.toLowerCase();
      if (low === 'naruto wiki' || low === 'trang chủ' || low === 'more' || low === page.title.toLowerCase()) continue;

      if (/^(Cách tự build Thất Kiếm|Chỉ Số 7 kiếm)/i.test(line)) {
        curItem = null;
        mode = /^Cách tự build/i.test(line) ? 'buildGuide' : '';
        continue;
      }

      if (mode === 'buildGuide') {
        const gm = line.match(/^Cây\s*(\d+)\s*[:(]/i);
        if (gm) {
          curGuide = { idx: Number(gm[1]) - 1, lines: [] };
          buildGuides.push(curGuide);
        } else if (curGuide) {
          curGuide.lines.push(line);
        }
        continue;
      }

      if (/^(ĐỒ\s+.+|THẤT KIẾM SƯƠNG MÙ)/i.test(line) || (line.startsWith('SHOP ĐẤU TRƯỜNG') && !curSet)) {
        if (line.startsWith('SHOP ĐẤU TRƯỜNG')) continue;
        flushImgBufToSetPool();
        ensureSet(line);
        curItem = null;
        mode = '';
        continue;
      }

      const tm = line.match(/^Tên\s*:\s*(.+)$/i);
      if (tm) {
        if (!curSet) ensureSet(page.title);
        // The last image right before "Tên:" is this item's Arena Shop icon; earlier buffered images are crafted product tooltips in order
        const shopImg = imgBuf.length ? imgBuf.pop() : null;
        if (imgBuf.length) curSet.craftPool.push(...imgBuf);
        imgBuf = [];
        curItem = { name: tm[1].trim(), price: '', stats: [], materials: [], shopImg, craftImgs: [] };
        curSet.items.push(curItem);
        mode = '';
        continue;
      }

      if (!curItem) continue;
      const pm = line.match(/^Giá\s*:\s*(.+)$/i);
      if (pm) { curItem.price = pm[1].trim(); mode = ''; continue; }

      const sm = line.match(/^Công dụng\s*:\s*(.*)$/i);
      if (sm) {
        mode = 'stats';
        if (sm[1].trim()) curItem.stats.push(sm[1].trim());
        continue;
      }

      const mm = line.match(/^NGUYÊN LIỆU\s*:\s*(.*)$/i);
      if (mm) {
        mode = 'materials';
        if (mm[1].trim()) curItem.materials.push(mm[1].trim());
        continue;
      }

      if (mode === 'stats') curItem.stats.push(line);
      else if (mode === 'materials') curItem.materials.push(line.replace(/-+$/, '').trim());
    }
    flushImgBufToSetPool();

    // Distribute crafted product images 1-to-1 in order beside each item in the set
    // and apply official Vietnamese in-game item names
    const OFFICIAL_SHOP_NAMES = {
      'shop/đấu-trường-đồ-lục-đạo/shop-lvl-50-đồ-lục-đạo': [
        ['Manda: Kiếm', 'Manda: Giáp', 'Manda: Đai Lưng', 'Manda: Mặt Dây Chuyền', 'Manda: Băng Đeo', 'Manda: Bùa'],
        ['Cóc: Lưỡi Kiếm', 'Cóc: Giáp', 'Cóc: Đai Lưng', 'Cóc: Mặt Dây Chuyền', 'Cóc: Băng Đeo', 'Cóc: Bùa'],
        ['Katsuyu: Găng Tay', 'Katsuyu: Trang phục', 'Katsuyu: Đai lưng', 'Katsuyu: Mặt dây chuyền', 'Katsuyu: Băng trán', 'Katsuyu: Bùa hộ mệnh']
      ],
      'shop/đấu-trường-đồ-lục-đạo/shop-lvl-90-đồ-lục-đạo': [
        ['Lời nguyền - Kiếm Thất Tinh', 'Giáp Lời nguyền', 'Đai Lưng Lời nguyền', 'Dây Chuyền Lời nguyền', 'Băng Trán Lời nguyền', 'Bùa Lời nguyền'],
        ['Tăng Cường - Quạt Chuối', 'Giáp Tăng cường', 'Đai Lưng Tăng cường', 'Dây Chuyền Tăng cường', 'Băng Trán Tăng cường', 'Bùa Tăng cường'],
        ['Phong Ấn - Hồ Lô Son', 'Giáp Phong Ấn', 'Đai Lưng Phong Ấn', 'Dây Chuyền Phong Ấn', 'Băng Đeo Phong Ấn', 'Bùa Phong Ấn']
      ],
      'shop/đấu-trường-đồ-lục-đạo/shop-lvl-100-thất-kiếm': [
        ['Kubikiribocho', 'Nuibari', 'Shibuki', 'Kiba', 'Kabutowari', 'Hiramekarei', 'Samehada']
      ]
    };
    const nameSets = OFFICIAL_SHOP_NAMES[page.slug] || [];
    for (let sIdx = 0; sIdx < sets.length; sIdx++) {
      const s = sets[sIdx];
      const officialList = nameSets[sIdx] || [];
      s.items.forEach((it, idx) => {
        if (s.craftPool[idx]) it.craftImgs.push(s.craftPool[idx]);
        if (officialList[idx]) {
          it.slotHint = it.name;
          it.name = officialList[idx];
        }
        const bg = buildGuides.find(g => g.idx === idx);
        if (bg && bg.lines.length) it.buildNotes = bg.lines;
      });
      if (s.craftPool.length > s.items.length) {
        s.extraCraftImgs = s.craftPool.slice(s.items.length);
      }
    }

    return { sets: sets.filter(s => s.items.length > 0), lbImages };
  }

  function renderArenaShopPage(art, page, prev, next, cat, catHubPage, h) {
    const { PAGES, esc, norm, safeUrl, selectPage, openLightbox, findPageIdBySlug, setLbImages, setMediaTab } = h;
    const { sets, lbImages } = parseArenaShopBlocks(page, safeUrl);
    setLbImages(lbImages);

    const s50 = findPageIdBySlug('shop-lvl-50-đồ-lục-đạo');
    const s90 = findPageIdBySlug('shop-lvl-90-đồ-lục-đạo');
    const s100 = findPageIdBySlug('shop-lvl-100-thất-kiếm');
    const buildId = findPageIdBySlug('build-đồng-hành') || 'p40';
    const duoId = findPageIdBySlug('tính-build-cặp-đồng-hành') || 'p40b';

    let activeSetId = 'all';
    let q = '';

    const draw = () => {
      const qNorm = norm(q.trim());
      const visibleSets = activeSetId === 'all' ? sets : sets.filter(s => s.id === activeSetId);

      const setsHtml = visibleSets.map(s => {
        const filteredItems = s.items.filter(it => {
          if (!qNorm) return true;
          const hay = norm(`${s.title} ${it.name} ${it.price} ${it.stats.join(' ')} ${it.materials.join(' ')}`);
          return qNorm.split(/\s+/).every(t => hay.includes(t));
        });
        if (!filteredItems.length) return '';
        return `
          <div class="ashop-set-banner">
            <h3>⚔️ ${esc(s.title)}</h3>
            <span class="badge badge-milestone">${filteredItems.length} món</span>
          </div>
          <div class="ashop-grid">
            ${filteredItems.map(it => {
              const craft = it.craftImgs[0] || null;
              return `
                <article class="ashop-card">
                  <div class="ashop-head">
                    <div class="ashop-title-wrap">
                      <h4>${esc(it.name)}</h4>
                      <div class="ashop-meta">
                        ${it.price ? `<span class="badge badge-edited">💰 ${esc(it.price)}</span>` : ''}
                        ${it.slotHint && it.slotHint.toLowerCase() !== it.name.toLowerCase() ? `<span class="badge badge-note">${esc(it.slotHint)}</span>` : ''}
                      </div>
                    </div>
                  </div>
                  ${(it.shopImg || craft) ? `
                    <div class="ashop-imgs-pair">
                      ${it.shopImg ? `
                        <div class="ashop-img-box" data-lbidx="${it.shopImg.lbIdx}" title="Bấm để phóng to">
                          <span>🛒 Đồ trong Đấu trường</span>
                          <img src="${esc(it.shopImg.src)}" alt="${esc(it.name)} (Đấu trường)" loading="lazy" />
                        </div>` : ''}
                      ${craft ? `
                        <div class="ashop-img-box" data-lbidx="${craft.lbIdx}" title="Bấm để phóng to">
                          <span>🔨 Sản phẩm sau khi ghép</span>
                          <img src="${esc(craft.src)}" alt="${esc(it.name)} (Sau khi ghép)" loading="lazy" />
                        </div>` : ''}
                    </div>` : ''}
                  ${it.stats.length ? `
                    <div class="ashop-stats">
                      ${it.stats.map(st => `<div>• ${esc(st)}</div>`).join('')}
                    </div>` : ''}
                  ${it.materials.length ? `
                    <div>
                      <div class="ashop-mats-title">Nguyên liệu chế tạo</div>
                      <div class="ashop-mats">
                        ${it.materials.map(m => `<span class="ashop-mat-chip">${esc(m)}</span>`).join('')}
                      </div>
                    </div>` : ''}
                  ${it.buildNotes?.length ? `
                    <div class="w-callout" style="margin:0;font-size:12.5px;line-height:1.5">
                      <strong>💡 Gợi ý dùng:</strong><br/>
                      ${it.buildNotes.map(n => esc(n)).join('<br/>')}
                    </div>` : ''}
                </article>`;
            }).join('')}
          </div>
          ${(!qNorm && s.extraCraftImgs.length) ? `
            <div class="ashop-set-gallery">
              <div class="ashop-set-gallery-title">🔨 Ảnh sản phẩm sau khi ghép thêm của ${esc(s.title.split('(')[0].trim())} (${s.extraCraftImgs.length})</div>
              <div class="ashop-set-gallery-row">
                ${s.extraCraftImgs.map((im, idx) => `
                  <div class="ashop-img-box" data-lbidx="${im.lbIdx}" title="Bấm để phóng to">
                    <span>Sản phẩm #${idx + 1}</span>
                    <img src="${esc(im.src)}" alt="Sản phẩm sau khi ghép" loading="lazy" />
                  </div>`).join('')}
              </div>
            </div>` : ''}`;
      }).join('');

      art.innerHTML = `
        <div class="wiki-doc-layout no-rail">
          <div class="wiki-doc-body">
            <header class="wiki-art-head">
              <div class="wiki-breadcrumb">
                <button type="button" class="wiki-bc-btn" data-jump="${esc(PAGES[0].id)}">Trang chủ</button>
                ${cat ? `<span>›</span>${catHubPage && catHubPage.id !== page.id ? `<button type="button" class="wiki-bc-btn" data-jump="${esc(catHubPage.id)}">${esc(cat.title)}</button>` : `<span>${esc(cat.title)}</span>`}` : ''}
                <span>›</span><span>${esc(page.title)}</span>
              </div>
              <h2>🏟️ ${esc(page.title)}</h2>
              <div class="bg-quick-actions">
                ${s50 ? `<button type="button" class="btn btn-sm ${page.id === s50 ? 'btn-primary' : 'btn-ghost'}" data-jump="${esc(s50)}">Shop Lv.50</button>` : ''}
                ${s90 ? `<button type="button" class="btn btn-sm ${page.id === s90 ? 'btn-primary' : 'btn-ghost'}" data-jump="${esc(s90)}">Shop Lv.90</button>` : ''}
                ${s100 ? `<button type="button" class="btn btn-sm ${page.id === s100 ? 'btn-primary' : 'btn-ghost'}" data-jump="${esc(s100)}">Shop Lv.100 (Thất Kiếm)</button>` : ''}
                <button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(buildId)}">⚔️ Build Đồng hành</button>
                <button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(duoId)}">🛠️ Duo Builder</button>
              </div>
            </header>

            <div class="wiki-media-tabs" id="wikiMediaTabs">
              <button type="button" class="tab active" data-mtab="all">Giao diện Thẻ (Gọn)</button>
              <button type="button" class="tab" data-mtab="text">Nguyên văn</button>
              ${lbImages.length ? `<button type="button" class="tab" data-mtab="imgs">Thư viện ảnh <span class="tab-count">${lbImages.length}</span></button>` : ''}
            </div>

            <div class="char-filter-bar" style="margin-bottom:12px">
              <div class="char-filter-top">
                <input type="search" class="char-filter-input" id="ashopSearch" placeholder="Tìm nhanh tên trang bị, chỉ số hoặc nguyên liệu (VD: Vũ khí, Mũ, Gama, TTLĐ, Phóng lợn)..." value="${esc(q)}" autocomplete="off" />
              </div>
              ${sets.length > 1 ? `
                <div class="char-filter-chips" id="ashopSetChips">
                  <span class="char-filter-label">Bộ trang bị:</span>
                  <button type="button" class="chip ${activeSetId === 'all' ? 'active' : ''}" data-aset="all">Tất cả (${sets.length})</button>
                  ${sets.map(s => `<button type="button" class="chip ${activeSetId === s.id ? 'active' : ''}" data-aset="${esc(s.id)}">${esc(s.title.split('(')[0].trim())}</button>`).join('')}
                </div>` : ''}
            </div>

            <div id="ashopSetsWrap">${setsHtml || '<div class="fb-empty">Không tìm thấy trang bị nào khớp từ khóa.</div>'}</div>

            <div class="wiki-pager">
              ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
              ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
            </div>
          </div>
        </div>`;

      art.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => selectPage(btn.dataset.jump)));
      art.querySelectorAll('[data-lbidx]').forEach(el => el.addEventListener('click', () => openLightbox(Number(el.dataset.lbidx))));
      art.querySelector('#wikiMediaTabs')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-mtab]');
        if (!btn) return;
        setMediaTab(btn.dataset.mtab);
      });
      art.querySelector('#ashopSetChips')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-aset]');
        if (!btn) return;
        activeSetId = btn.dataset.aset;
        draw();
      });
      art.querySelector('#ashopSearch')?.addEventListener('input', e => {
        q = e.target.value;
        const wrap = art.querySelector('#ashopSetsWrap');
        if (!wrap) { draw(); return; }
        const qNorm2 = norm(q);
        const visibleSets2 = (activeSetId === 'all' ? sets : sets.filter(s => s.id === activeSetId));
        const filteredHtml = visibleSets2.map(s => {
          const items = s.items.filter(it => {
            if (!qNorm2) return true;
            const hay = norm(`${it.name} ${it.price} ${it.stats.join(' ')} ${it.materials.join(' ')} ${s.title}`);
            return hay.includes(qNorm2);
          });
          if (!items.length) return '';
          return `
            <div class="ashop-set-head">
              <h3>${esc(s.title)}</h3>
              <span class="badge badge-guided">${items.length} món</span>
            </div>
            <div class="ashop-grid">
              ${items.map(it => {
                const imgs = it.imgs || [];
                const isSingle = imgs.length === 1;
                return `
                  <article class="ashop-card">
                    <div class="ashop-card-top">
                      <div class="ashop-title-wrap">
                        <h4>${esc(it.name)}</h4>
                        <div class="ashop-meta">${it.price ? `<span class="badge badge-edited">💰 ${esc(it.price)}</span>` : ''}</div>
                      </div>
                    </div>
                    ${imgs.length ? `
                      <div class="ashop-imgs-row ${isSingle ? 'is-single' : ''}">
                        ${imgs.map((im, idx) => `
                          <div class="ashop-img-box" data-lbidx="${im.lbIdx}" title="Bấm để phóng to">
                            <span>${imgs.length > 1 ? (idx === 0 ? '🛒 Đồ trong Đấu trường' : '🔨 Sản phẩm sau khi ghép') : '🛒 Đồ trong Đấu trường'}</span>
                            <img src="${esc(im.src)}" alt="${esc(it.name)}" loading="lazy" />
                          </div>`).join('')}
                      </div>` : ''}
                    ${it.stats.length ? `<div class="ashop-stats">${it.stats.map(st => `<div>• ${esc(st)}</div>`).join('')}</div>` : ''}
                    ${it.materials.length ? `
                      <div class="ashop-mats">
                        <div class="ashop-mats-lbl">Nguyên liệu chế tạo</div>
                        <div class="ashop-mats-list">${it.materials.map(m => `<span class="ashop-mat-chip">${esc(m)}</span>`).join('')}</div>
                      </div>` : ''}
                  </article>`;
              }).join('')}
            </div>
            ${(!qNorm2 && s.extraCraftImgs.length) ? `
              <div class="ashop-set-gallery">
                <div class="ashop-set-gallery-title">🔨 Ảnh sản phẩm sau khi ghép thêm của ${esc(s.title.split('(')[0].trim())} (${s.extraCraftImgs.length})</div>
                <div class="ashop-set-gallery-row">
                  ${s.extraCraftImgs.map((im, idx) => `
                    <div class="ashop-img-box" data-lbidx="${im.lbIdx}" title="Bấm để phóng to">
                      <span>Sản phẩm #${idx + 1}</span>
                      <img src="${esc(im.src)}" alt="Sản phẩm sau khi ghép" loading="lazy" />
                    </div>`).join('')}
                </div>
              </div>` : ''}`;
        }).join('');
        wrap.innerHTML = filteredHtml || '<div class="fb-empty">Không tìm thấy trang bị nào khớp từ khóa.</div>';
        wrap.querySelectorAll('[data-lbidx]').forEach(el => el.addEventListener('click', () => openLightbox(Number(el.dataset.lbidx))));
      });
    };

    draw();
  }

  function parseSimpleShopBlocks(page, safeUrl) {
    const items = [];
    let cur = null;
    let pendingImg = null;
    let mode = '';
    const lbImages = (page.imgs || []).map((im, i) => ({
      src: safeUrl(typeof im === 'string' ? im : im.src),
      alt: (typeof im === 'object' && im.alt) ? im.alt : `${page.title} — ảnh ${i + 1}`
    })).filter(x => x.src);
    const srcToLb = new Map(lbImages.map((im, i) => [im.src, i]));

    const NOISE = new Set(['shop sự kiện', 'shop thiên địa ngọc bài', 'trang đầu', 'trang kế', 'quay lại', 'naruto wiki', 'trang chủ', 'more', 'shop']);
    for (const b of (page.blocks || [])) {
      if (!b) continue;
      if (b.type === 'img') {
        const src = safeUrl(b.src);
        if (src) pendingImg = { src, lbIdx: srcToLb.has(src) ? srcToLb.get(src) : 0 };
        continue;
      }
      const line = String(b.text || '').replace(/\u00a0/g, ' ').trim();
      if (!line || /^-+$/.test(line)) continue;
      if (NOISE.has(line.toLowerCase())) continue;

      const gm = line.match(/^Giá\s*:\s*(.+)$/i);
      if (gm && cur) { cur.price = gm[1].trim(); mode = 'price'; continue; }
      const dm = line.match(/^Công dụng\s*:\s*(.*)$/i);
      if (dm && cur) {
        mode = 'desc';
        if (dm[1].trim()) cur.desc.push(dm[1].trim());
        continue;
      }
      // If we have a pending image OR line looks like a new item header (not continuing desc)
      if (pendingImg || !cur || (mode === 'desc' && line === line.toUpperCase() && line.length <= 45 && !/\d{3,}/.test(line))) {
        cur = { name: line, price: '', desc: [], img: pendingImg, cat: 'other' };
        pendingImg = null;
        items.push(cur);
        mode = 'name';
      } else if (mode === 'desc') {
        cur.desc.push(line);
      } else if (!cur.price) {
        cur.desc.push(line);
      }
    }

    for (const it of items) {
      const n = it.name.toLowerCase();
      if (/^(xu |gói |buff |vé )/.test(n)) it.cat = 'pack';
      else if (/cuộn|tinh túy|tsu|lệnh|ngọc|mặt nạ|bán hồn/.test(n)) it.cat = 'mat';
      else if (/exp|kinh nghiệm|đu đủ|bánh|thẻ kinh|ấn kinh|cuộn kinh|điểm|ramen|đá /.test(n)) it.cat = 'exp';
      else if (/thẻ|khế|trứng|ashikase|đồng hành|hồn/.test(n)) it.cat = 'partner';
    }
    return { items, lbImages };
  }

  function renderGeneralShopPage(art, page, prev, next, cat, catHubPage, h) {
    const { PAGES, esc, norm, safeUrl, selectPage, openLightbox, findPageIdBySlug, setLbImages, setMediaTab } = h;
    const slug = page.slug;
    const live = window.WIKI_SHOPS_LIVE || {};

    const sSk = findPageIdBySlug('shop-sự-kiện');
    const sTd = findPageIdBySlug('shop-thiên-địa-ngọc-bài');
    const sNb = findPageIdBySlug('shop-nb-lễ-kim');
    const sMt = findPageIdBySlug('shop-điểm-mỹ-thực');
    const s50 = findPageIdBySlug('shop-lvl-50-đồ-lục-đạo');
    const sCm = findPageIdBySlug('shop-chiêu-mộ');

    let tabDefs = [];
    if (slug === 'shop/shop-sự-kiện') {
      tabDefs = [
        { id: 'suKien', label: `Sự kiện (${(live.suKien || []).length})`, items: live.suKien || [] },
        { id: 'vip6', label: `VIP6 (${(live.vip6 || []).length})`, items: live.vip6 || [] }
      ];
    } else if (slug === 'shop/shop-thiên-địa-ngọc-bài') {
      tabDefs = [
        { id: 'thienDia', label: `Thiên Địa (${(live.thienDia || []).length})`, items: live.thienDia || [] }
      ];
    } else if (slug === 'shop/shop-nb-lễ-kim') {
      tabDefs = [
        { id: 'nguyenLieu', label: `Nguyên liệu (${(live.nguyenLieu || []).length})`, items: live.nguyenLieu || [] },
        { id: 'boTro', label: `Bổ trợ — 5.000 LK (${(live.boTro || []).length})`, items: live.boTro || [] },
        { id: 'boTroVip', label: `Bổ trợ VIP (${(live.boTroVip || []).length})`, items: live.boTroVip || [] }
      ];
    } else if (slug === 'shop/shop-điểm-mỹ-thực') {
      const fame = live.arenaFame || {};
      const fameAll = [...(fame['LV. 60'] || []), ...(fame['LV. 80'] || []), ...(fame['LV. 100'] || []), ...(fame['LV. 120'] || [])];
      tabDefs = [
        { id: 'trangBi', label: `Trang bị — Điểm Nhẫn Giả (${(live.trangBi || []).length})`, items: live.trangBi || [] },
        { id: 'fame', label: `Đấu trường Danh vọng Lv.60–120 (${fameAll.length})`, items: fameAll }
      ];
    }

    if (!tabDefs.length || !tabDefs.some(t => t.items.length)) {
      tabDefs = [{ id: 'fallback', label: page.title, items: parseSimpleShopBlocks(page, safeUrl).items.map((it, i) => ({ index: i, name: it.name, price: it.price, icon: it.img?.src || null, desc: it.desc.join(' · ') })) }];
    }

    let activeTabId = tabDefs[0].id;
    let q = '';

    const draw = () => {
      const curTab = tabDefs.find(t => t.id === activeTabId) || tabDefs[0];
      const qNorm = norm(q.trim());
      const visible = curTab.items.filter(it => {
        if (!qNorm) return true;
        const hay = norm(`${it.name} ${it.price} ${it.desc || ''}`);
        return qNorm.split(/\s+/).every(t => hay.includes(t));
      });

      const lbList = [];
      const idxToLb = new Map();
      visible.forEach((it) => {
        if (it.icon) {
          const lbIdx = lbList.length;
          lbList.push({ src: safeUrl(it.icon), alt: `#${(it.index ?? 0) + 1} ${it.name} — ${it.price}` });
          idxToLb.set(it.index, lbIdx);
        }
      });
      setLbImages(lbList);

      const oldImgCount = (page.imgs || []).length;

      art.innerHTML = `
        <div class="wiki-doc-layout no-rail">
          <div class="wiki-doc-body">
            <header class="wiki-art-head">
              <div class="wiki-breadcrumb">
                <button type="button" class="wiki-bc-btn" data-jump="${esc(PAGES[0].id)}">Trang chủ</button>
                ${cat ? `<span>›</span>${catHubPage && catHubPage.id !== page.id ? `<button type="button" class="wiki-bc-btn" data-jump="${esc(catHubPage.id)}">${esc(cat.title)}</button>` : `<span>${esc(cat.title)}</span>`}` : ''}
                <span>›</span><span>${esc(page.title)}</span>
              </div>
              <h2>🏪 ${esc(page.title)}</h2>
              <div class="bg-quick-actions">
                ${sSk ? `<button type="button" class="btn btn-sm ${page.id === sSk ? 'btn-primary' : 'btn-ghost'}" data-jump="${esc(sSk)}">Shop Sự Kiện</button>` : ''}
                ${sTd ? `<button type="button" class="btn btn-sm ${page.id === sTd ? 'btn-primary' : 'btn-ghost'}" data-jump="${esc(sTd)}">Shop Thiên Địa</button>` : ''}
                ${sNb ? `<button type="button" class="btn btn-sm ${page.id === sNb ? 'btn-primary' : 'btn-ghost'}" data-jump="${esc(sNb)}">Shop NB / Lễ Kim</button>` : ''}
                ${sMt ? `<button type="button" class="btn btn-sm ${page.id === sMt ? 'btn-primary' : 'btn-ghost'}" data-jump="${esc(sMt)}">Shop Mỹ Thực</button>` : ''}
                ${s50 ? `<button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(s50)}">Shop Đấu Trường</button>` : ''}
                ${sCm ? `<button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(sCm)}">Shop Chiêu Mộ</button>` : ''}
              </div>
            </header>

            <div class="wiki-media-tabs" id="wikiMediaTabs">
              <button type="button" class="tab active" data-mtab="all">Dữ liệu &amp; Icon mới (Chuẩn game)</button>
              <button type="button" class="tab" data-mtab="text">Nguyên văn cũ</button>
              ${oldImgCount ? `<button type="button" class="tab" data-mtab="imgs">Ảnh cũ <span class="tab-count">${oldImgCount}</span></button>` : ''}
            </div>

            <div class="char-filter-bar" style="margin-bottom:12px">
              <div class="char-filter-top">
                <input type="search" class="char-filter-input" id="gshopSearch" placeholder="Tìm nhanh tên vật phẩm, giá hoặc công dụng (VD: Cuộn SS, Lệnh, Bình vũ khí, EXP)..." value="${esc(q)}" autocomplete="off" />
                <span class="char-filter-count">${visible.length}/${curTab.items.length} món · Thứ tự chuẩn trong game</span>
              </div>
              ${tabDefs.length > 1 ? `
                <div class="char-filter-chips" id="gshopCatChips">
                  <span class="char-filter-label">Tab Shop:</span>
                  ${tabDefs.map(t => `<button type="button" class="chip ${activeTabId === t.id ? 'active' : ''}" data-gcat="${esc(t.id)}">${esc(t.label)}</button>`).join('')}
                </div>` : ''}
            </div>

            ${visible.length ? `
              <div class="ashop-grid">
                ${visible.map(it => {
                  const lbIdx = idxToLb.get(it.index);
                  return `
                  <article class="ashop-card">
                    <div class="ashop-head">
                      ${it.icon
                        ? `<img class="ashop-thumb" src="${esc(safeUrl(it.icon))}" alt="${esc(it.name)}" data-lbidx="${lbIdx}" loading="lazy" title="Bấm để phóng to" />`
                        : `<div class="ashop-thumb-empty" title="Chưa có icon trên bản beta">?</div>`}
                      <div class="ashop-title-wrap">
                        <h4><span class="ashop-idx">#${(it.index ?? 0) + 1}</span>${esc(it.name)}</h4>
                        <div class="ashop-meta">
                          ${it.price ? `<span class="badge badge-edited">💰 ${esc(it.price)}</span>` : ''}
                        </div>
                      </div>
                    </div>
                    ${it.desc ? `<div class="ashop-stats">${esc(it.desc)}</div>` : ''}
                  </article>`;
                }).join('')}
              </div>` : '<div class="fb-empty">Không tìm thấy vật phẩm nào khớp từ khóa.</div>'}

            <div class="wiki-pager">
              ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
              ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
            </div>
          </div>
        </div>`;

      art.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => selectPage(btn.dataset.jump)));
      art.querySelectorAll('[data-lbidx]').forEach(el => el.addEventListener('click', () => openLightbox(Number(el.dataset.lbidx))));
      art.querySelector('#wikiMediaTabs')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-mtab]');
        if (!btn) return;
        setMediaTab(btn.dataset.mtab);
      });
      art.querySelector('#gshopCatChips')?.addEventListener('click', e => {
        const btn = e.target.closest('[data-gcat]');
        if (!btn) return;
        activeTabId = btn.dataset.gcat;
        draw();
      });
      art.querySelector('#gshopSearch')?.addEventListener('input', e => {
        q = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const inp = art.querySelector('#gshopSearch');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      });
    };

    draw();
  }

  function renderGemsPage(art, page, prev, next, cat, catHubPage, h) {
    const { PAGES, esc, norm, safeUrl, selectPage, openLightbox, setLbImages, setMediaTab, alignNumericTableCells } = h;
    const NEW_GEM_ICONS = [
      { id: '160000', name: 'Đá công hệ phái', tag: 'Công HP', note: 'Thể / Nhẫn / Ảo thuật (+11 → +300)' },
      { id: '160100', name: 'Đá công kỹ năng', tag: 'Công KN', note: 'Công tuyệt kỹ (+25 → +300)' },
      { id: '160200', name: 'Đá phòng hệ phái', tag: 'Phòng HP', note: 'Phòng Thể / Nhẫn / Ảo (+11 → +300)' },
      { id: '160300', name: 'Đá phòng kỹ năng', tag: 'Phòng KN', note: 'Phòng tuyệt kỹ (+11 → +300)' },
      { id: '160400', name: 'Đá máu', tag: 'Sinh lực', note: 'HP (+160 → +3.600)' },
      { id: '160600', name: 'Đá dẻo', tag: 'Dẻo dai', note: 'Dẻo dai (+6 → +238)' },
      { id: '160700', name: 'Đá chính xác', tag: 'Chính xác', note: 'Chính xác (+6 → +238)' },
      { id: '160900', name: 'Đá phá kích', tag: 'Phá kích', note: 'Phá kích (+6 → +238)' },
      { id: '161100', name: 'Đá chakra', tag: 'Chakra', note: 'Chakra (+1 → +16)' },
      { id: '161200', name: 'Đá tốc', tag: 'Tốc độ', note: 'Tốc độ (+15 → +210)' },
      { id: '161300', name: 'Đá né', tag: 'Né đòn', note: 'Né đòn (+6 → +238)' },
      { id: '161400', name: 'Đá bạo kích', tag: 'Bạo kích', note: 'Bạo kích (+6 → +238)' },
      { id: '161500', name: 'Đá chống đỡ', tag: 'Chống đỡ', note: 'Chống đỡ (+6 → +238)' },
      { id: '161600', name: 'Đá quý Kháng', tag: 'Kháng KC', note: 'Kháng khống chế (+100 → +1.000)' },
      { id: '161700', name: 'Đá bị động', tag: 'Bị động', note: 'Tăng sát thương bị động (+2% → +6%)' },
      { id: '161800', name: 'Đá quý Tam Lực (Lv.1)', tag: 'Mới • Tất sát', note: 'Tăng Tất sát (+20 ở Lv.1)' },
      { id: '161811', name: 'Đá quý Tam Lực (Lv.12)', tag: 'Mới • Lv.12', note: 'Phiên bản cấp 12' },
      { id: '161900', name: 'Đá quý Tứ Phong Ấn (Lv.1)', tag: 'Mới • Giảm ST', note: 'Giảm sát thương phải nhận (+11 ở Lv.1)' },
      { id: '161911', name: 'Đá quý Tứ Phong Ấn (Lv.12)', tag: 'Mới • Lv.12', note: 'Phiên bản cấp 12' }
    ];

    const lbImages = (page.imgs || []).map((im, i) => ({
      src: safeUrl(typeof im === 'string' ? im : im.src),
      alt: (typeof im === 'object' && im.alt) ? im.alt : `${page.title} — ảnh ${i + 1}`
    })).filter(x => x.src);
    const srcToLb = new Map(lbImages.map((im, i) => [im.src, i]));
    for (const g of NEW_GEM_ICONS) {
      const src = `images/wiki/gem-icons/${g.id}.png`;
      if (!srcToLb.has(src)) {
        srcToLb.set(src, lbImages.length);
        lbImages.push({ src, alt: `${g.name} — ${g.note}` });
      }
    }
    setLbImages(lbImages);

    // Parse gem items where each IMG precedes its gem title
    const gemCards = [];
    let pendingImg = null;
    let cur = null;
    const extraTips = [];
    let inTips = false;
    for (const b of (page.blocks || [])) {
      if (!b) continue;
      if (b.type === 'img') {
        const src = safeUrl(b.src);
        if (src) {
          const imObj = { src, lbIdx: srcToLb.has(src) ? srcToLb.get(src) : 0 };
          if (inTips) extraTips.push({ type: 'img', ...imObj });
          else pendingImg = imObj;
        }
        continue;
      }
      const line = String(b.text || '').replace(/\u00a0/g, ' ').trim();
      if (!line || line.toUpperCase() === 'GEMS') continue;
      if (/^(Ghép đá|Khi nào nên|Tại sao phải)/i.test(line)) {
        inTips = true;
        extraTips.push({ type: 'text', text: line });
        continue;
      }
      if (inTips) {
        extraTips.push({ type: 'text', text: line });
        continue;
      }
      const gm = line.match(/^Giá\s*:\s*(.+)$/i);
      if (gm && cur) { cur.price = gm[1].trim(); continue; }
      const dm = line.match(/^Công dụng\s*:\s*(.*)$/i);
      if (dm && cur) {
        let desc = dm[1].trim();
        if (cur.name === 'ĐÁ CHAKRA' && /dẻo dai/i.test(desc)) desc = 'Tăng Chakra (+1 ở Lv.1 → +16 ở Cấp 12)';
        if (cur.name === 'ĐÁ CỤI' && /^lỗi$/i.test(desc)) desc = 'Đá quý Kháng (Kháng khống chế: +100 ở Lv.1 → +1.000 ở Cấp 12)';
        if (desc) cur.desc.push(desc);
        continue;
      }
      if (pendingImg || /^ĐÁ\s+|^BUFF\s+BANG/i.test(line)) {
        cur = { name: line, price: '', desc: [], img: pendingImg };
        pendingImg = null;
        gemCards.push(cur);
      } else if (cur) {
        cur.desc.push(line);
      }
    }

    const UNIFIED_GEMS = [
      { id: '160000', name: 'Đá công hệ phái', attr: 'Công hệ phái (Thể / Nhẫn / Ảo)', c1: '+50 (Lv.1)', c6: '+400 (Lv.60)', c10: '+1.200 (Lv.80)', c12: '+2.000 (Lv.90)', matchRe: /công.*hệ|thể.*nhẫn.*ảo/i },
      { id: '160100', name: 'Đá công kỹ năng', attr: 'Công kỹ năng', c1: '+15 (Lv.30)', c6: '+120 (Lv.60)', c10: '+360 (Lv.80)', c12: '+600 (Lv.90)', matchRe: /công.*kỹ năng|công.*kn/i },
      { id: '160200', name: 'Đá phòng hệ phái', attr: 'Phòng hệ phái', c1: '+30 (Lv.1)', c6: '+240 (Lv.60)', c10: '+720 (Lv.80)', c12: '+1.200 (Lv.90)', matchRe: /phòng.*hệ/i },
      { id: '160300', name: 'Đá phòng kỹ năng', attr: 'Phòng kỹ năng', c1: '+45 (Lv.35)', c6: '+360 (Lv.60)', c10: '+1.080 (Lv.80)', c12: '+1.800 (Lv.90)', matchRe: /phòng.*kỹ năng|phòng.*kn/i },
      { id: '160400', name: 'Đá máu', attr: 'Máu (HP)', c1: '+1.000 (Lv.50)', c6: '+6.000 (Lv.60)', c10: '+12.500 (Lv.80)', c12: '+20.000 (Lv.90)', matchRe: /máu|hp/i },
      { id: '160600', name: 'Đá dẻo', attr: 'Dẻo dai', c1: '+50 (Lv.1)', c6: '+300 (Lv.60)', c10: '+500 (Lv.80)', c12: '+600 (Lv.90)', matchRe: /dẻo/i },
      { id: '160700', name: 'Đá chính xác', attr: 'Chính xác', c1: '+50 (Lv.1)', c6: '+300 (Lv.60)', c10: '+500 (Lv.80)', c12: '+600 (Lv.90)', matchRe: /chính xác/i },
      { id: '160900', name: 'Đá phá kích', attr: 'Phá kích', c1: '+50 (Lv.1)', c6: '+300 (Lv.60)', c10: '+500 (Lv.80)', c12: '+600 (Lv.90)', matchRe: /phá kích/i },
      { id: '161100', name: 'Đá chakra', attr: 'Chakra', c1: '+1 (Lv.1)', c6: '+6 (Lv.60)', c10: '+12 (Lv.80)', c12: '+16 (Lv.90)', matchRe: /chakra/i },
      { id: '161200', name: 'Đá tốc', attr: 'Tốc độ', c1: '+100 (Lv.1)', c6: '+500 (Lv.60)', c10: '+1.090 (Lv.80)', c12: '+1.500 (Lv.90)', matchRe: /tốc/i },
      { id: '161300', name: 'Đá né', attr: 'Né tránh', c1: '+25 (Lv.1)', c6: '+105 (Lv.60)', c10: '+255 (Lv.80)', c12: '+360 (Lv.90)', matchRe: /né/i },
      { id: '161400', name: 'Đá bạo kích', attr: 'Bạo kích', c1: '+50 (Lv.1)', c6: '+225 (Lv.60)', c10: '+425 (Lv.80)', c12: '+555 (Lv.90)', matchRe: /bạo/i },
      { id: '161500', name: 'Đá chống đỡ', attr: 'Chống đỡ', c1: '+50 (Lv.1)', c6: '+225 (Lv.60)', c10: '+425 (Lv.80)', c12: '+555 (Lv.90)', matchRe: /chống đỡ/i },
      { id: '161600', name: 'Đá quý Kháng', attr: 'Kháng khống chế', c1: '+100 (Lv.1)', c6: '+250 (Lv.50)', c10: '+600 (Lv.70)', c12: '+1.000 (Lv.80)', matchRe: /kháng|cụi/i },
      { id: '161700', name: 'Đá bị động', attr: 'Tỷ lệ KN bị động', c1: '+0,5% (Lv.1)', c6: '+2,25% (Lv.50)', c10: '+4% (Lv.70)', c12: '+5% (Lv.80)', matchRe: /bị động/i },
      { id: '161800', name: 'Đá quý Tam Lực', attr: 'Tất sát (Mới)', c1: '+20 (Lv.1)', c6: '+100 (Lv.60)', c10: '+245 (Lv.80)', c12: '+350 (Lv.90)', matchRe: /tam lực/i, priceFallback: 'Sự kiện / Shop' },
      { id: '161900', name: 'Đá quý Tứ Phong Ấn', attr: 'Giảm ST phải nhận (Mới)', c1: '+11 (Lv.1)', c6: '+71 (Lv.60)', c10: '+177 (Lv.80)', c12: '+250 (Lv.90)', matchRe: /tứ phong/i, priceFallback: 'Sự kiện / Shop' }
    ];

    art.innerHTML = `
      <div class="wiki-doc-layout no-rail">
        <div class="wiki-doc-body">
          <header class="wiki-art-head">
            <div class="wiki-breadcrumb">
              <button type="button" class="wiki-bc-btn" data-jump="${esc(PAGES[0].id)}">Trang chủ</button>
              ${cat ? `<span>›</span>${catHubPage && catHubPage.id !== page.id ? `<button type="button" class="wiki-bc-btn" data-jump="${esc(catHubPage.id)}">${esc(cat.title)}</button>` : `<span>${esc(cat.title)}</span>`}` : ''}
              <span>›</span><span>${esc(page.title)}</span>
            </div>
            <h2>💎 ${esc(page.title)}</h2>
          </header>

          <div class="wiki-media-tabs" id="wikiMediaTabs">
            <button type="button" class="tab active" data-mtab="all">Bảng Đá Quý Tổng Hợp</button>
            <button type="button" class="tab" data-mtab="text">Nguyên văn cũ</button>
            ${lbImages.length ? `<button type="button" class="tab" data-mtab="imgs">Thư viện ảnh <span class="tab-count">${lbImages.length}</span></button>` : ''}
          </div>

          <section class="wiki-sec-card">
            <div class="wiki-sec-card-head">
              <h3><span class="wiki-sec-num">💎</span><span>Bảng Tổng Hợp 17 Loại Đá Quý (Icon · Chỉ Số Cấp 1 → 12 · Giá Shop)</span></h3>
            </div>
            <div class="wiki-sec-body">
              <div class="w-callout" style="margin-bottom:12px"><strong>Hợp thành &amp; Set Đá quý (mở Cấp 34):</strong> Mỗi món trang bị khảm tối đa <strong>6 viên đá khác nhau</strong> (không gắn được 2 đá cùng loại trên 1 món). 1 nhân vật có 6 món trang bị → gắn đủ 1 loại đá lên cả 6 món = <strong>1 Set đá (6 viên)</strong>. Ghép 3–5 viên cùng cấp lên 1 viên cấp cao hơn (VIP 4+ đạt 100%; VIP 6+ mở <strong>Ghép ngọc nhanh</strong>).</div>
              <div class="bg-table-wrap">
                <table class="summary-table bg-table">
                  <thead>
                    <tr>
                      <th>Đá Quý</th>
                      <th>Thuộc tính</th>
                      <th>Cấp 1</th>
                      <th>Cấp 6</th>
                      <th>Cấp 10</th>
                      <th>Cấp 12</th>
                      <th>Giá Shop Bang</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${UNIFIED_GEMS.map(g => {
                      const src = `images/wiki/gem-icons/${g.id}.png`;
                      const lbIdx = srcToLb.has(src) ? srcToLb.get(src) : 0;
                      const matched = gemCards.find(gc => g.matchRe.test(gc.name));
                      const price = matched?.price || g.priceFallback || '—';
                      return `
                        <tr>
                          <td>
                            <div style="display:flex;align-items:center;gap:8px;min-width:165px">
                              <img src="${esc(src)}" alt="${esc(g.name)}" data-lbidx="${lbIdx}" loading="lazy" title="Bấm để phóng to" style="width:36px;height:36px;object-fit:contain;border-radius:6px;cursor:zoom-in;flex-shrink:0" />
                              <strong>${esc(g.name)}</strong>
                            </div>
                          </td>
                          <td>${esc(g.attr)}</td>
                          <td>${esc(g.c1)}</td>
                          <td>${esc(g.c6)}</td>
                          <td>${esc(g.c10)}</td>
                          <td><span style="color:var(--gold,#facc15);font-weight:700">${esc(g.c12)}</span></td>
                          <td>${esc(price)}</td>
                        </tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section class="wiki-sec-card" style="margin-top:14px">
            <div class="wiki-sec-card-head">
              <h3><span class="wiki-sec-num">📊</span><span>Bảng Số Set Đá Nên Giữ (1 Set = 6 Viên · Tối đa 6 Viên Khác Nhau / Món)</span></h3>
            </div>
            <div class="wiki-sec-body">
              <div class="w-callout" style="margin-bottom:10px">Chỉ ghép (up cấp) đá khi đã giữ đủ <strong>số set tối thiểu</strong> bên dưới cho đội hình (ưu tiên rải đều 3 đồng hành theo nguyên tắc <strong>Cân Bằng</strong>).</div>
              <div class="bg-table-wrap">
                <table class="summary-table bg-table">
                  <thead>
                    <tr>
                      <th>Loại Đá</th>
                      <th>Số Set Nên Giữ</th>
                      <th>Số Viên</th>
                      <th>Chia Cho Đồng Hành Nào</th>
                      <th>Ghi Chú</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>Chống đỡ</strong></td><td><strong>3 Set</strong></td><td>18 viên</td><td>All đồng hành Tank Dame đều dùng được</td><td>Trấn phái — rải đều 3 ĐH</td></tr>
                    <tr><td><strong>Phòng TK</strong></td><td><strong>3 Set</strong></td><td>18 viên</td><td>All đồng hành Tank Dame đều dùng được</td><td>Trấn phái — rải đều 3 ĐH</td></tr>
                    <tr><td><strong>Dẻo dai</strong></td><td><strong>3 Set</strong></td><td>18 viên</td><td>All đồng hành Tank Dame đều dùng được</td><td>Bắt buộc cho all đồng hành</td></tr>
                    <tr><td><strong>HP (Sinh mệnh)</strong></td><td><strong>3 Set</strong></td><td>18 viên</td><td>All đồng hành Tank Dame đều dùng được</td><td>Bắt buộc cho all đồng hành</td></tr>
                    <tr><td><strong>Chính xác</strong></td><td><strong>3 Set</strong></td><td>18 viên</td><td>All đồng hành Tank Dame đều dùng được</td><td>Bắt buộc cho all đồng hành</td></tr>
                    <tr><td><strong>Phá kích</strong></td><td><strong>2 Set</strong></td><td>12 viên</td><td>Giữ 2 set cho 2 ĐH chính (Main không cần lắm)</td><td>Dư 12 viên mới up đá</td></tr>
                    <tr><td><strong>Bạo kích</strong></td><td><strong>2 Set</strong></td><td>12 viên</td><td>Giữ 2 set cho ĐH DPS (Main không cần bạo)</td><td>Dư 12 viên mới up đá</td></tr>
                    <tr><td><strong>Công HP</strong></td><td>1–2 Set</td><td>6–12 viên</td><td>Dư ĐH thì lắp · giữ 1 set late chơi Mad CS / Mad LĐ</td><td>Ứng dụng hẹp</td></tr>
                    <tr><td><strong>Công TK</strong></td><td>1–2 Set</td><td>6–12 viên</td><td>Cho ĐH thuần dame 100% (bỏ slot tank để lên dame)</td><td>Ứng dụng hẹp</td></tr>
                    <tr><td><strong>Phòng HP</strong></td><td>1–2 Set</td><td>6–12 viên</td><td>Chủ yếu cho Main hoặc thuần dame đốt máu (VIP9/11)</td><td>Ứng dụng hẹp</td></tr>
                    <tr><td><strong>Né tránh</strong></td><td><strong>1 Set</strong></td><td>6 viên</td><td>Chỉ 3 ĐH dùng: Hebi Sasuke · Madara CS · Jin7</td><td>Chỉ giữ 6 viên là đủ</td></tr>
                    <tr><td><strong>Bị động</strong></td><td><strong>1 Set</strong></td><td>6 viên</td><td>Chỉ dùng cho Hidan hoặc Main Hidan</td><td>Chỉ giữ 6 viên là đủ</td></tr>
                    <tr><td><strong>Chakra</strong></td><td>0 Set</td><td>0 viên</td><td>Gần như bỏ (chỉ dùng nếu hard top 1 lực chiến)</td><td>Đá dưới Lv.6 bán cho gọn kho</td></tr>
                    <tr><td><strong>Đá cùi (cũ)</strong></td><td>0 Set</td><td>0 viên</td><td>Không dùng (bán cho gọn kho)</td><td>—</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          ${extraTips.length ? `
            <section class="wiki-sec-card" style="margin-top:14px">
              <div class="wiki-sec-card-head">
                <h3><span class="wiki-sec-num">💡</span><span>Mẹo Tối Ưu &amp; Ghép Đá Cân Bằng</span></h3>
              </div>
              <div class="wiki-sec-body">
                ${extraTips.map(x => x.type === 'img'
                  ? `<figure class="wiki-inline-img"><img src="${esc(x.src)}" data-lbidx="${x.lbIdx}" loading="lazy" title="Bấm để phóng to" /><span class="wiki-inline-img-cap">Ảnh #${x.lbIdx + 1} · Bấm để phóng to</span></figure>`
                  : `<p>${esc(x.text)}</p>`).join('')}
              </div>
            </section>` : ''}

          <div class="wiki-pager">
            ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
            ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
          </div>
        </div>
      </div>`;

    art.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => selectPage(btn.dataset.jump)));
    art.querySelectorAll('[data-lbidx]').forEach(el => el.addEventListener('click', () => openLightbox(Number(el.dataset.lbidx))));
    art.querySelector('#wikiMediaTabs')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-mtab]');
      if (!btn) return;
      setMediaTab(btn.dataset.mtab);
    });
    alignNumericTableCells(art);
  }

  function renderBuffsPage(art, page, prev, next, cat, catHubPage, h) {
    const { PAGES, esc, safeUrl, selectPage, openLightbox, setLbImages, setMediaTab } = h;
    const lbImages = (page.imgs || []).map((im, i) => ({
      src: safeUrl(typeof im === 'string' ? im : im.src),
      alt: (typeof im === 'object' && im.alt) ? im.alt : `${page.title} — ảnh ${i + 1}`
    })).filter(x => x.src);
    setLbImages(lbImages);
    const srcToLb = new Map(lbImages.map((im, i) => [im.src, i]));

    // Parse blocks: section 1 = Buff Nạp/Đỉnh cao (0..13), section 2 = Buff Cày chay & Bang & Đỉnh phong (14..33), section 3 = Buffs Ẩn (34..53, each IMG precedes its Buff title!)
    const blocks = page.blocks || [];
    const hiddenBuffs = [];
    let hiddenGuide = [];
    let pendingImg = null;
    let curHidden = null;
    let inHidden = false;
    const topItems = [];
    const freeItems = [];
    let inFree = false;

    for (const b of blocks) {
      if (!b) continue;
      if (b.type === 'img') {
        const src = safeUrl(b.src);
        if (!src) continue;
        const imObj = { src, lbIdx: srcToLb.has(src) ? srcToLb.get(src) : 0 };
        if (inHidden) pendingImg = imObj;
        else if (inFree) freeItems.push({ type: 'img', ...imObj });
        else topItems.push({ type: 'img', ...imObj });
        continue;
      }
      const line = String(b.text || '').replace(/\u00a0/g, ' ').trim();
      if (!line) continue;
      if (/^BUFFS\s+Ẩn/i.test(line)) { inHidden = true; continue; }
      if (!inHidden && /^BUFF CÀY CHAY/i.test(line)) { inFree = true; }

      if (inHidden) {
        if (/^\[Cách cày buff ẩn/i.test(line)) {
          curHidden = null;
          hiddenGuide = line.split(/\n+/).map(s => s.trim()).filter(Boolean);
          continue;
        }
        if (hiddenGuide.length) {
          hiddenGuide.push(line);
          continue;
        }
        if (pendingImg) {
          const splitBuffText = (txt) => String(txt || '')
            .replace(/Charka/gi, 'Chakra')
            .replace(/(Top\s*1\s+(?:biến thân|exp|điểm đi chiến dịch|Nạp Thẻ|dame boss))/gi, '$1\n')
            .replace(/([^\n\s])(Công\s*(?:Hệ\s*Phái|TK)|Phòng\s*(?:HP|TK)|HP\s*\+|Hp\s*\+|Né\s*\+|Chakra\s*\+|Tốc độ|Chỉ cho main|Cho all đồng hành|Hạn\s*3\s*ngày)/gi, '$1\n$2')
            .replace(/(\d\s*%)\s*(?=[A-ZÀ-Ỹ])/g, '$1\n')
            .split(/\n+/).map(s => s.trim()).filter(Boolean);
          const lines = splitBuffText(line);
          let title = lines[0] || line;
          if (/^Thăng cấp cuồng nhân$/i.test(title) && hiddenBuffs.some(x => /^Thăng cấp cuồng nhân$/i.test(x.title))) {
            title = 'Thăng Cấp Cuồng Nhân (Tuần)';
          }
          curHidden = { title, details: lines.slice(1), img: pendingImg };
          pendingImg = null;
          hiddenBuffs.push(curHidden);
        } else if (curHidden) {
          curHidden.details.push(...line.split(/\n+/).map(s => s.trim()).filter(Boolean));
        }
      } else if (inFree) {
        freeItems.push({ type: 'text', text: line });
      } else {
        topItems.push({ type: 'text', text: line });
      }
    }

    const renderMixed = (arr) => {
      const out = [];
      let imgBuf = [];
      const flushImgs = () => {
        if (!imgBuf.length) return;
        out.push(`<div class="ashop-set-gallery-row" style="margin:8px 0">${imgBuf.map(im => `
          <div class="ashop-img-box" data-lbidx="${im.lbIdx}" title="Bấm để phóng to">
            <span>Ảnh #${im.lbIdx + 1}</span>
            <img src="${esc(im.src)}" alt="Buff #${im.lbIdx + 1}" loading="lazy" />
          </div>`).join('')}</div>`);
        imgBuf = [];
      };
      for (const x of arr) {
        if (x.type === 'img') imgBuf.push(x);
        else {
          flushImgs();
          const lines = x.text.split(/\n+/).map(s => s.trim()).filter(Boolean);
          if (/^Lưu ý/i.test(x.text)) out.push(`<div class="w-callout">${lines.map(esc).join('<br/>')}</div>`);
          else out.push(`<p style="margin:6px 0">${lines.map(esc).join('<br/>')}</p>`);
        }
      }
      flushImgs();
      return out.join('');
    };

    art.innerHTML = `
      <div class="wiki-doc-layout no-rail">
        <div class="wiki-doc-body">
          <header class="wiki-art-head">
            <div class="wiki-breadcrumb">
              <button type="button" class="wiki-bc-btn" data-jump="${esc(PAGES[0].id)}">Trang chủ</button>
              ${cat ? `<span>›</span>${catHubPage && catHubPage.id !== page.id ? `<button type="button" class="wiki-bc-btn" data-jump="${esc(catHubPage.id)}">${esc(cat.title)}</button>` : `<span>${esc(cat.title)}</span>`}` : ''}
              <span>›</span><span>${esc(page.title)}</span>
            </div>
            <h2>🎖️ ${esc(page.title)}</h2>
          </header>

          <div class="wiki-media-tabs" id="wikiMediaTabs">
            <button type="button" class="tab active" data-mtab="all">Giao diện Thẻ (Đúng ảnh)</button>
            <button type="button" class="tab" data-mtab="text">Nguyên văn cũ</button>
            ${lbImages.length ? `<button type="button" class="tab" data-mtab="imgs">Thư viện ảnh <span class="tab-count">${lbImages.length}</span></button>` : ''}
          </div>

          <section class="wiki-sec-card">
            <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">💎</span><span>Buff Nạp &amp; Buff Chỉ Số Cao</span></h3></div>
            <div class="wiki-sec-body">${renderMixed(topItems)}</div>
          </section>

          <section class="wiki-sec-card" style="margin-top:14px">
            <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🌾</span><span>Buff Cày Chay, Buff Bang &amp; Buff Đỉnh Phong</span></h3></div>
            <div class="wiki-sec-body">${renderMixed(freeItems)}</div>
          </section>

          <section class="wiki-sec-card" style="margin-top:14px">
            <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🔥</span><span>9 Buff Ẩn (Buff Hoạt Động Tuần — Ảnh đúng 1-1)</span></h3></div>
            <div class="wiki-sec-body">
              <div class="ashop-grid">
                ${hiddenBuffs.map(hb => `
                  <article class="ashop-card">
                    <div class="ashop-head">
                      ${hb.img ? `<img class="ashop-thumb" src="${esc(hb.img.src)}" alt="${esc(hb.title)}" data-lbidx="${hb.img.lbIdx}" loading="lazy" title="Bấm để phóng to" />` : ''}
                      <div class="ashop-title-wrap">
                        <h4>${esc(hb.title)}</h4>
                      </div>
                    </div>
                    ${hb.details.length ? `<div class="ashop-stats">${hb.details.map(d => `<div>• ${esc(d)}</div>`).join('')}</div>` : ''}
                  </article>`).join('')}
              </div>
              ${hiddenGuide.length ? `<div class="w-callout" style="margin-top:12px">${hiddenGuide.map(esc).join('<br/>')}</div>` : ''}
            </div>
          </section>

          <div class="wiki-pager">
            ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
            ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
          </div>
        </div>
      </div>`;

    art.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => selectPage(btn.dataset.jump)));
    art.querySelectorAll('[data-lbidx]').forEach(el => el.addEventListener('click', () => openLightbox(Number(el.dataset.lbidx))));
    art.querySelector('#wikiMediaTabs')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-mtab]');
      if (!btn) return;
      setMediaTab(btn.dataset.mtab);
    });
  }

  function renderRemadePageShell(art, page, prev, next, cat, catHubPage, h, opts) {
    const { PAGES, esc, safeUrl, selectPage, openLightbox, setLbImages, setMediaTab } = h;
    const lbImages = (page.imgs || []).map((im, i) => ({
      src: safeUrl(typeof im === 'string' ? im : im.src),
      alt: (typeof im === 'object' && im.alt) ? im.alt : `${page.title} — ảnh ${i + 1}`
    })).filter(x => x.src);
    setLbImages(lbImages);

    const galleryHtml = (opts.includeOldGallery !== false && lbImages.length) ? `
      <section class="wiki-sec-card" style="margin-top:14px">
        <div class="wiki-sec-card-head">
          <h3><span class="wiki-sec-num">🖼️</span><span>${esc(opts.galleryTitle || 'Ảnh hướng dẫn chi tiết cũ')} (${lbImages.length})</span></h3>
        </div>
        <div class="wiki-sec-body">
          <div class="ashop-set-gallery-row">
            ${lbImages.map((im, i) => `
              <div class="ashop-img-box" data-lbidx="${i}" title="Bấm để phóng to">
                <span>Ảnh #${i + 1}</span>
                <img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" />
              </div>`).join('')}
          </div>
        </div>
      </section>` : '';

    art.innerHTML = `
      <div class="wiki-doc-layout no-rail">
        <div class="wiki-doc-body">
          <header class="wiki-art-head">
            <div class="wiki-breadcrumb">
              <button type="button" class="wiki-bc-btn" data-jump="${esc(PAGES[0].id)}">Trang chủ</button>
              ${cat ? `<span>›</span>${catHubPage && catHubPage.id !== page.id ? `<button type="button" class="wiki-bc-btn" data-jump="${esc(catHubPage.id)}">${esc(cat.title)}</button>` : `<span>${esc(cat.title)}</span>`}` : ''}
              <span>›</span><span>${esc(page.title)}</span>
            </div>
            <h2>${opts.icon || '📘'} ${esc(opts.title || page.title)}</h2>
            ${opts.subtitle ? `<p class="wiki-art-sub">${esc(opts.subtitle)}</p>` : ''}
            ${opts.quickActionsHtml || ''}
          </header>

          <div class="wiki-media-tabs" id="wikiMediaTabs">
            <button type="button" class="tab active" data-mtab="all">Giao diện Thẻ &amp; Chi tiết</button>
            <button type="button" class="tab" data-mtab="text">Nguyên văn cũ</button>
            ${lbImages.length ? `<button type="button" class="tab" data-mtab="imgs">Thư viện ảnh <span class="tab-count">${lbImages.length}</span></button>` : ''}
          </div>

          ${opts.sectionsHtml || ''}
          ${galleryHtml}

          <div class="wiki-pager">
            ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
            ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
          </div>
        </div>
      </div>`;

    const srcToLb = new Map(lbImages.map((im, i) => [im.src, i]));
    art.querySelectorAll('[data-lbsrc]').forEach(el => {
      const src = safeUrl(el.dataset.lbsrc);
      if (!src) return;
      if (!srcToLb.has(src)) {
        srcToLb.set(src, lbImages.length);
        lbImages.push({ src, alt: el.dataset.lbalt || page.title });
      }
      el.dataset.lbidx = String(srcToLb.get(src));
    });
    setLbImages(lbImages);

    art.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => selectPage(btn.dataset.jump)));
    art.querySelectorAll('[data-lbidx]').forEach(el => el.addEventListener('click', () => openLightbox(Number(el.dataset.lbidx))));
    art.querySelector('#wikiMediaTabs')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-mtab]');
      if (!btn) return;
      setMediaTab(btn.dataset.mtab);
    });
  }

  function inlineImgsHtml(imgs, esc) {
    if (!imgs || !imgs.length) return '';
    return `<div class="ashop-set-gallery-row" style="margin-top:8px">${imgs.map(im => `
      <div class="ashop-img-box" data-lbsrc="${esc(im.src)}" data-lbalt="${esc(im.cap)}" title="Bấm để phóng to">
        <span>${esc(im.cap)}</span>
        <img src="${esc(im.src)}" alt="${esc(im.cap)}" loading="lazy" />
      </div>`).join('')}</div>`;
  }

  function renderPetPage(art, page, prev, next, cat, catHubPage, h) {
    const { esc } = h;
    const pets = [
      {
        name: '1 Vĩ (Shukaku)',
        meta: 'SS · Bắt buộc mọi đồng hành',
        img: 'images/wiki/pet/img-04.webp',
        stats: ['Công HP Nhẫn', 'Công TK', 'Bạo kích', 'Tất sát'],
        skills: ['Dùng cực ngon cho mọi đồng hành (đặc biệt tướng Nhẫn / sát thương).']
      },
      {
        name: '2 Vĩ (Matatabi)',
        meta: 'SS · Thiên Thể & Chống đỡ',
        img: 'images/wiki/pet/img-05.webp',
        stats: ['Công HP Thể', 'Phòng TK', 'HP', 'Chống đỡ'],
        skills: ['Hợp đồng hành hệ Thể hoặc Tank cần thêm Chống đỡ & Phòng TK.']
      },
      {
        name: '3 Vĩ (Isobu)',
        meta: 'SS · Tướng Ảo / Né',
        img: 'images/wiki/pet/img-06.webp',
        stats: ['Công HP Ảo', 'Né', 'Dẻo dai', 'Tốc đánh'],
        skills: ['Rất hợp đồng hành hệ Ảo đặc thù và Hanzo S chuyên né đánh Boss.']
      },
      {
        name: '4 Vĩ (Son Goku)',
        meta: 'SS · Phá kích & Phòng Thể',
        img: 'images/wiki/pet/img-07.webp',
        stats: ['Phòng Thể HP', 'Phòng TK', 'Phá kích', 'HP'],
        skills: ['Tăng độ trâu trước sát thương Thể thuật và bổ sung Phá kích.']
      },
      {
        name: '5 Vĩ (Kokuo)',
        meta: 'SS · Dẻo dai & Phòng Nhẫn',
        img: 'images/wiki/pet/img-08.webp',
        stats: ['Phòng Nhẫn HP', 'Phòng TK', 'Dẻo dai', 'HP'],
        skills: ['Tăng sức chống chịu Nhẫn thuật và Dẻo dai cho hàng trước.']
      },
      {
        name: '6 Vĩ (Saiken)',
        meta: 'SS · Chính xác & Phòng Ảo',
        img: 'images/wiki/pet/img-09.webp',
        stats: ['Phòng Ảo HP', 'Phòng TK', 'Chính xác', 'HP'],
        skills: ['Bổ sung Chính xác để tránh hụt đòn và tăng Phòng Ảo thuật.']
      },
      {
        name: '7 Vĩ (Chomei) & 7 Vĩ Mini',
        meta: 'SS · Bắt buộc / Tank Bị động',
        img: 'images/wiki/pet/img-10.webp',
        stats: ['Phòng TK', 'Dẻo dai', 'Chống đỡ', 'Né'],
        skills: ['7 Vĩ dùng được cho mọi đồng hành; bản 7 Vĩ Mini có nội tại tăng % kích hoạt kỹ năng bị động cực ngon cho Tank.']
      },
      {
        name: '8 Vĩ (Gyuki)',
        meta: 'SSS · Xịn nhất nhóm Vĩ Thú',
        img: 'images/wiki/pet/img-11.webp',
        stats: ['Công TK', 'Phòng TK', 'Phòng dame hệ', 'HP'],
        skills: ['Toàn diện công thủ cho chủ lực cuối game (nhận khế từ Hồi kết / sự kiện).']
      },
      {
        name: '9 Vĩ (Kurama)',
        meta: 'SSS · Xịn nhất nhóm Vĩ Thú',
        img: 'images/wiki/pet/img-12.webp',
        stats: ['Công HP', 'Né', 'Bạo kích', 'Tốc đánh'],
        skills: ['Đẩy tốc độ, bạo kích & né tránh tối đa cho chủ lực cuối game.']
      },
      {
        name: 'Susanoo Indra (4★)',
        meta: 'SSS · Lv.1 · Thức tỉnh · Thiên công kích',
        img: 'images/wiki/pet/susanoo-indra.jpg',
        stats: ['Máu +10.625', 'Công hệ phái +5.100', 'Công kỹ năng +6.800', 'Phòng kỹ năng +1.700', 'Chakra +85'],
        skills: [
          'Tinh Thông Nhẫn Thuật (C4): +3.400 Công kỹ năng · Đồng Thuật Quan Sát (C4): +1.700 Chính xác · Ý Chí Khai Tổ (C4): +10% Kháng Câm lặng.',
          'Susanoo: Tụ Lực (C4): Mỗi lần thi triển kỹ năng tích 1 tầng; đòn thứ 3 tăng +30% sát thương.'
        ]
      },
      {
        name: 'Susanoo Itachi (2★)',
        meta: 'SS+ · Lv.1 · Thức tỉnh · Thiên phòng thủ',
        img: 'images/wiki/pet/susanoo-itachi.jpg',
        stats: ['Máu +12.100', 'Phòng hệ phái +2.200', 'Phòng kỹ năng +6.600', 'Dẻo dai +633', 'Chakra +41'],
        skills: [
          'Khiên Yata, Hộ Thể (C2): +2.200 Phòng kỹ năng · Giáp Susanoo, Kiên Định (C2): +550 Dẻo dai.',
          'Kiếm Totsuka (C2): Kỹ năng tấn công (kể cả bị động) có 11% gây choáng 1 lượt · Yata, Phản Kích (C2): Dưới 50% HP, đòn kế chắc chắn trúng & choáng 1 lượt.'
        ]
      }
    ];
    const sectionsHtml = `
      <section class="wiki-sec-card">
        <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🐾</span><span>Cơ Chế Thông Linh Thú (Lv.50) &amp; Mẹo Bug Linh Thú Quả</span></h3></div>
        <div class="wiki-sec-body">
          <div class="tl-mistakes-grid">
            <div class="tl-mistake-card is-tip">
              <h4>📦 Tích Trữ &amp; Quy Tắc Nuôi Pet</h4>
              <ul>
                <li><strong>Vị trí:</strong> <code>Năng lực → Thông linh thú</code> (mỗi đồng hành đeo tối đa 1/1 pet).</li>
                <li><strong>Tích Trứng + Khế tới Lv.80:</strong> Bỏ qua pet A/B/C; kiếm trứng nhanh từ gói Điểm kỹ năng &amp; gói Bát môn (tối đa 10 gói/ngày). Không nên mua gói Danh vọng ở SV mới vì Lv.80–100 cực kỳ thiếu Danh vọng.</li>
                <li><strong>Tẩy luyện:</strong> Dùng Khế ước roll lại sao — <strong>có thể tụt sao</strong>, phải kiểm tra kỹ trước khi bấm <strong>Lưu</strong>.</li>
                <li><strong>Thức tỉnh Susanoo:</strong> Mảnh Susanoo Itachi / Indra + Tinh Thể Susanoo rơi từ sự kiện <strong>Uchiha Phản Tộc</strong>.</li>
              </ul>
              ${inlineImgsHtml([{ src: 'images/wiki/pet/img-03.webp', cap: '3 gói Trứng Linh Thú nên mua (tránh gói Danh vọng)' }], esc)}
            </div>
            <div class="tl-mistake-card">
              <h4>🔁 5 Bước Bug Linh Thú Quả (Cày LTQ)</h4>
              <ul>
                <li><strong>Nguyên lý:</strong> Nuôi pet 1★ tốn ít LTQ hơn pet 5★, khi hạ cấp thu lại LTQ theo bậc sao mới → sinh lãi (1★→2★: ×7/6 · 3★: ×8/6 · 4★: ×9/6 · 5★: ×10/6).</li>
                <li><strong>B1–B2:</strong> Tích khế (C–SS), mở hoặc tẩy pet cần bug về <strong>1★</strong> (riêng pet S nên mở thay vì tẩy về 1★).</li>
                <li><strong>B3–B4:</strong> Nâng pet 1★ lên <strong>Lv.10</strong> → tẩy lên <strong>4★ hoặc 5★</strong> (ít khế nên dừng ở 4★).</li>
                <li><strong>B5:</strong> Hạ cấp / rút pet 4–5★ Lv.10 để thu lãi LTQ. Có thể nuôi cùng lúc 2–3 con khi quét map.</li>
              </ul>
            </div>
          </div>
          <div style="margin-top:12px">
            <div style="font-weight:700;font-size:13.5px;margin-bottom:6px">📊 Bảng Tính Số Quả Nuôi Pet &amp; Tóm Tắt Chỉ Số</div>
            ${inlineImgsHtml([
              { src: 'images/wiki/pet/img-00.webp', cap: 'Bảng tính số quả nuôi Pet (nâng điểm)' },
              { src: 'images/wiki/pet/img-01.webp', cap: 'Bảng tóm tắt chỉ số Pet #1' },
              { src: 'images/wiki/pet/img-02.webp', cap: 'Bảng tóm tắt chỉ số Pet #2' }
            ], esc)}
          </div>
        </div>
      </section>
      <section class="wiki-sec-card" style="margin-top:14px">
        <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🦊</span><span>Toàn Bộ Thông Linh Thú (1 Vĩ → 9 Vĩ &amp; 2 Pet Susanoo)</span></h3></div>
        <div class="wiki-sec-body">
          <div class="ashop-grid">
            ${pets.map(p => `
              <article class="ashop-card">
                <div class="ashop-title-wrap">
                  <h4>${esc(p.name)}</h4>
                  <div class="ashop-meta"><span class="badge badge-edited">${esc(p.meta)}</span></div>
                </div>
                <div class="ashop-stats">
                  <div><strong>Chỉ số:</strong> ${esc(p.stats.join(' · '))}</div>
                  ${p.skills.map(s => `<div>• ${esc(s)}</div>`).join('')}
                </div>
                ${p.img ? inlineImgsHtml([{ src: p.img, cap: p.name }], esc) : ''}
              </article>`).join('')}
          </div>
        </div>
      </section>`;
    renderRemadePageShell(art, page, prev, next, cat, catHubPage, h, {
      icon: '🐾',
      subtitle: 'Gộp chung toàn bộ Vĩ Thú (1 Vĩ → 9 Vĩ) & 2 Pet Susanoo + Mẹo Bug Linh Thú Quả',
      sectionsHtml
    });
  }

  function renderSkillsKinjutsuPage(art, page, prev, next, cat, catHubPage, h) {
    const branches = [
      {
        title: '1. Kỹ Năng Main (Mở Lv.20)',
        badge: 'Điểm kỹ năng / Bí thuật',
        lines: [
          '4 chiêu chủ động: Hổ Quyền, Bão Phong Quyền, Ảnh Hống Chi Thuật, Bách Kích Quyền.',
          'Mỗi chiêu cần thắp đủ 7 ô thuộc tính (Ngọc 1..7 — tăng Máu, Tốc độ, Phòng HP/KN cho Main & toàn đội) trước khi nâng cấp kỹ năng.'
        ]
      },
      {
        title: '2. Cấm Thuật (Kinjutsu)',
        badge: '3 ô chiến đấu',
        imgs: [
          { src: 'images/wiki/cam-thuat/img-00.webp', cap: 'Giao diện Cấm thuật' },
          { src: 'images/wiki/cam-thuat/img-01.webp', cap: 'Cấm thuật #1' },
          { src: 'images/wiki/cam-thuat/img-02.webp', cap: 'Cấm thuật #2' },
          { src: 'images/wiki/cam-thuat/img-06.webp', cap: 'Cấm thuật #6' }
        ],
        lines: [
          'Gồm: Bát Môn Độn Giáp, Izanagi, Hồi Sinh, Rashomon Rung Chuyển, Bất Tử · Tiên Nhân, Sáng Tạo Tái Sinh.',
          'Thắp 7 ngọc (VD: Ngọc 1 Máu+100 tốn 625 bí thuật) để mở khóa và kéo vào ô.',
          'Ô 1 & Ô 2 mở sẵn; Ô 3 cần Cuộn Phong ấn Kinjutsu.'
        ]
      },
      {
        title: '3. Thiên Phú Main',
        badge: '4 vị trí trang bị',
        lines: [
          'Chỉ số: Cường hóa, Cuồng Nộ — mỗi bậc C → B → A → S → SS tốn 1.200 điểm.',
          'Hiệu ứng: Nhẫn thuật Sương mù sôi, Khiên Cát, Tấn công Sét, Sức Mạnh Bách, Chưởng khống Tiên thuật, Không gian Đồng thuật, Tia chớp Vàng, Khiên Gỗ, Ý Chí Cát...'
        ]
      },
      {
        title: '4. Kết Ấn (Bí Thuật)',
        badge: '5 bậc D → S · Reset 00:00',
        lines: [
          '3 ô rút ấn mỗi lượt; có lượt miễn phí hàng ngày (VIP tăng lượt & VIP 3 mở Rút nhanh).',
          'Có thể dùng thêm Thẻ Ấn chú farm từ Phó bản cốt truyện.'
        ]
      }
    ];
    const kinjutsuList = [
      {
        num: '#1',
        name: 'Bát Môn Độn Giáp',
        cd: '6 hiệp',
        kind: 'Chủ động · Ưu tiên',
        img: 'images/wiki/cam-thuat/img-00.webp',
        effect: 'Tăng 200 Chakra khi người chơi tấn công lần tiếp theo.'
      },
      {
        num: '#2',
        name: 'Izanagi',
        cd: '7 hiệp · Tỉ lệ 15%',
        kind: 'Bị động · Ưu tiên',
        img: 'images/wiki/cam-thuat/img-01.webp',
        effect: 'Không bị mất HP khi nhận sát thương và được hồi HP bằng 50% sát thương nhận được.'
      },
      {
        num: '#3',
        name: 'Hồi Sinh',
        cd: '8 hiệp · Tỉ lệ 20%',
        kind: 'Bị động',
        img: 'images/wiki/cam-thuat/img-02.webp',
        effect: 'Trong 5 lượt tiếp theo, có tỉ lệ hồi sinh người chơi sau khi chết và phục hồi 30% HP.'
      },
      {
        num: '#4',
        name: 'Rashomon Rung Chuyển',
        cd: '8 hiệp',
        kind: 'Chủ động',
        img: 'images/wiki/cam-thuat/img-03.webp',
        effect: 'Giảm sát thương nhận vào trong lượt tiếp theo đi 50%.'
      },
      {
        num: '#5',
        name: 'Bất Tử · Tiên Nhân',
        cd: '8 hiệp',
        kind: 'Chủ động',
        img: 'images/wiki/cam-thuat/img-04.webp',
        effect: 'Tăng sát thương gây ra trong 2 lượt tiếp theo 40%.'
      },
      {
        num: '#6',
        name: 'Sáng Tạo Tái Sinh',
        cd: '9 hiệp',
        kind: 'Chủ động · Ưu tiên',
        img: 'images/wiki/cam-thuat/img-05.webp',
        effect: 'Hồi 1.000 HP với mỗi điểm Chakra hiện có (tối đa 1.000.000 HP).'
      },
      {
        num: 'Slot 3',
        name: 'Cuộn Mở Ô Cấm Thuật',
        cd: 'Mở ô thứ 3',
        kind: 'Vật phẩm',
        img: 'images/wiki/cam-thuat/img-06.webp',
        effect: 'Dùng để mở thêm ô Cấm thuật thứ 3 (mua ở Shop Sự Kiện 750 xu hoặc Shop Trang Bị 15.000 điểm nhẫn giả).'
      }
    ];
    const sectionsHtml = `
      <section class="wiki-sec-card">
        <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">⚡</span><span>Hệ Thống Kỹ Năng, Cấm Thuật, Thiên Phú &amp; Kết Ấn</span></h3></div>
        <div class="wiki-sec-body">
          <div class="ashop-grid">
            ${branches.map(b => `
              <article class="ashop-card">
                <div class="ashop-title-wrap">
                  <h4>${b.title}</h4>
                  <div class="ashop-meta"><span class="badge badge-edited">${b.badge}</span></div>
                </div>
                <div class="ashop-stats">${b.lines.map(l => `<div>• ${l}</div>`).join('')}</div>
                ${inlineImgsHtml(b.imgs, h.esc)}
              </article>`).join('')}
          </div>
        </div>
      </section>
      <section class="wiki-sec-card" style="margin-top:14px">
        <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🚫</span><span>Chi Tiết Tác Dụng 6 Cấm Thuật &amp; Cuộn Mở Ô</span></h3></div>
        <div class="wiki-sec-body">
          <div class="w-callout" style="margin-bottom:10px"><strong>Lưu ý ưu tiên đầu game:</strong> Ưu tiên lấy &amp; lắp 3 Cấm thuật <strong>#1 (Bát Môn Độn Giáp)</strong>, <strong>#2 (Izanagi)</strong> và <strong>#6 (Sáng Tạo Tái Sinh)</strong> — combo tối ưu cho cả PvP lẫn Đánh Boss.</div>
          <div class="ashop-grid">
            ${kinjutsuList.map(k => `
              <article class="ashop-card">
                <div class="ashop-title-wrap">
                  <h4>${h.esc(k.num)} · ${h.esc(k.name)}</h4>
                  <div class="ashop-meta">
                    <span class="badge badge-note">⏱ ${h.esc(k.cd)}</span>
                    <span class="badge badge-edited">${h.esc(k.kind)}</span>
                  </div>
                </div>
                <div class="ashop-stats"><div>• <strong>Tác dụng:</strong> ${h.esc(k.effect)}</div></div>
                ${inlineImgsHtml([{ src: k.img, cap: `${k.num} · ${k.name}` }], h.esc)}
              </article>`).join('')}
          </div>
        </div>
      </section>`;
    renderRemadePageShell(art, page, prev, next, cat, catHubPage, h, {
      icon: '⚡',
      subtitle: 'Phân tách rõ Kỹ năng, Cấm thuật, Thiên phú & Kết ấn theo giao diện game',
      sectionsHtml
    });
  }

  function renderKenkeiPage(art, page, prev, next, cat, catHubPage, h) {
    const { PAGES, esc } = h;
    const duoId = PAGES.find(p => p.slug === 'phân-tích-đồng-hành/tính-build-cặp-đồng-hành')?.id || '';
    const eyeCards = [
      {
        title: 'Mắt Trung Tâm (Tinh Hoa Sinh Linh)',
        badge: 'Mở khóa vòng ngoài · +HP',
        lines: [
          'Tăng HP trực tiếp theo cấp: khởi đầu 1.100 HP ở cấp 1, tăng thêm (x × 100 + 100) HP mỗi cấp (với x là bậc KK; VD KK2 tăng +300 HP/cấp).',
          'Mỗi khi nâng Mắt trung tâm lên cấp x9 (19, 29, 39...) sẽ mở khóa nâng 9 mắt vòng ngoài lên bậc tiếp theo: KK1 (Lv.17), KK2 (Lv.35), KK3 (Lv.53), KK4 (Lv.71), KK5 (Lv.90), KK6 (Lv.110), KK7 (Lv.120), KK8 (Lv.146), KK9 (Lv.161).',
          'Hiệu ứng chênh lệch cấp: Nếu cấp Sinh linh cao hơn đối phương → tỉ lệ khống chế (trói, choáng, phong ấn...) tăng +15% (và đối thủ bị giảm 15%).'
        ]
      },
      {
        title: 'Hiệu Ứng 9 Mắt Vòng Ngoài (Bị Động)',
        badge: '9 mắt · Nâng theo bậc KK',
        lines: [
          'Mộc Linh / Tăng HP tối đa: +5% HP tối đa mỗi cấp.',
          'Hồn Kiên Cường / Giảm sát thương kỹ năng: Giảm 4% ở cấp 1 và +3% mỗi cấp tiếp theo.',
          'Lực Tinh Thần / Tăng tỉ lệ kỹ năng bị động: Khởi đầu 3% ở cấp 1 và +2% mỗi cấp (tăng tỉ lệ né, hồi sinh, tự nổ...).',
          'Tinh Túy Đồng Thuật / Tăng khống chế & câm lặng: Khởi đầu 5% ở cấp 1 và +2% mỗi cấp (đồng thời giảm tỉ lệ 2 hiệu ứng này từ địch).',
          'Luân Hồi Mới / Hồi Chakra mỗi hiệp: Hồi thêm Chakra sau khi tung kỹ năng hoặc đánh thường (khởi đầu 5 điểm ở cấp 1, +2 điểm/cấp).',
          'Hỏa Nộ / Tăng hồi phục HP: Gia tăng lượng HP hồi từ kỹ năng và Cấm thuật.',
          'Kamui Tĩnh Lặng & Mê Cung Kim Cương / Giảm hồi chiêu: Có tỉ lệ giảm hiệp chờ (cooldown) của kỹ năng trong trận.',
          'Bão Lực: Cộng chỉ số chiến đấu bổ trợ cho tướng theo bậc vòng ngoài.'
        ]
      },
      {
        title: 'Mốc Giới Hạn Level & Mẹo Nâng Kenkei',
        badge: 'Lv.90 → Lv.110+',
        lines: [
          'Mốc LV Kenkei theo cấp nhân vật: Lv.90 max KK 66 · Lv.100 max KK 106 · Lv.110 max KK 130 (tối đa Lv.179).',
          'Đầu game: Nên lên KK1 sớm nhất để lấy lợi thế +15% khống chế quái & người chưa có KK1, sau đó ưu tiên nâng max Kỹ năng & Cấm thuật trước rồi mới đẩy KK mạnh từ Lv.95+.',
          'Quan hệ với Cấm Giảm Dame (Rashomon): Cấm giảm tính 50% trên sát thương lý thuyết (bỏ qua giảm ST của KK), nên không bật chung lúc đang có buff giảm ST từ skill (U.O skill 3, Tsuchi skill 2).'
        ]
      }
    ];
    const eyeImgs = [
      { src: 'images/wiki/kenkei/img-00.webp', cap: 'Giao diện tổng thể Huyết Kế' },
      { src: 'images/wiki/kenkei/img-01.webp', cap: 'Mắt Huyết Kế #2' },
      { src: 'images/wiki/kenkei/img-02.webp', cap: 'Mắt Huyết Kế #3' },
      { src: 'images/wiki/kenkei/img-03.webp', cap: 'Mắt Huyết Kế #4' },
      { src: 'images/wiki/kenkei/img-04.webp', cap: 'Mắt Huyết Kế #5' },
      { src: 'images/wiki/kenkei/img-05.webp', cap: 'Mắt Huyết Kế #6' },
      { src: 'images/wiki/kenkei/img-06.webp', cap: 'Mắt Huyết Kế #7' },
      { src: 'images/wiki/kenkei/img-07.webp', cap: 'Mắt Huyết Kế #8' },
      { src: 'images/wiki/kenkei/img-08.webp', cap: 'Mắt Huyết Kế #9' },
      { src: 'images/wiki/kenkei/img-09.webp', cap: 'Mắt Huyết Kế #10' }
    ];
    const sectionsHtml = `
      <section class="wiki-sec-card">
        <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🧬</span><span>Huyết Kế (Kenkei) — Mở Lv.70 · Tối Đa Lv.179</span></h3></div>
        <div class="wiki-sec-body">
          <div class="w-callout" style="margin-bottom:12px">
            • <b>Nguyên liệu nâng:</b> Kinh nghiệm nhân vật (EXP) + <b>Điểm kỹ năng (Bí thuật)</b>.<br/>
            • <b>Lưu ý quan trọng:</b> Mỗi đồng hành có bảng Huyết kế nâng <b>riêng biệt</b> (không dùng chung), dùng để mở khóa <b>Thiên phú 3 &amp; 4</b>.<br/>
            ${duoId ? `• Muốn tính chính xác EXP &amp; Bí thuật từng mốc (0→100+) cho cặp đồng hành: <button type="button" class="btn btn-sm btn-primary" data-jump="${esc(duoId)}" style="margin-left:6px">🛠️ Mở Tính Build &amp; Ghép Cặp</button>` : ''}
          </div>
          <div class="ashop-grid">
            ${eyeCards.map(c => `
              <article class="ashop-card">
                <div class="ashop-title-wrap">
                  <h4>${esc(c.title)}</h4>
                  <div class="ashop-meta"><span class="badge badge-edited">${esc(c.badge)}</span></div>
                </div>
                <div class="ashop-stats">${c.lines.map(l => `<div>• ${esc(l)}</div>`).join('')}</div>
              </article>`).join('')}
          </div>
          ${inlineImgsHtml(eyeImgs, esc)}
        </div>
      </section>`;
    renderRemadePageShell(art, page, prev, next, cat, catHubPage, h, {
      icon: '🧬',
      subtitle: 'Hiệu ứng chi tiết Mắt Trung Tâm & 9 Mắt Vòng Ngoài + Công thức tính EXP / Bí thuật',
      sectionsHtml,
      includeOldGallery: false
    });
  }

  function renderEightGatesPage(art, page, prev, next, cat, catHubPage, h) {
    const gates = [
      '1. Khai Môn', '2. Hưu Môn', '3. Sinh Môn', '4. Thương Môn',
      '5. Đỗ Môn', '6. Cảnh Môn', '7. Kinh Môn', '8. Tử Môn'
    ];
    const sectionsHtml = `
      <section class="wiki-sec-card">
        <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🌀</span><span>Bát Môn Độn Giáp (Mở Lv.36)</span></h3></div>
        <div class="wiki-sec-body">
          <div class="w-callout">
            • <b>Vị trí:</b> <code>Năng lực → Bát môn</code> — mỗi nhẫn giả có bảng 8 cửa riêng.<br/>
            • <b>Nguyên liệu:</b> Tiêu hao <b>Năng lượng</b> và <b>Mảnh Bát môn</b> để kích hoạt &amp; đột phá chỉ số từng cửa.
          </div>
          <div class="ashop-mats" style="margin-top:12px">
            <div class="ashop-mats-lbl">8 Cửa Bát Môn</div>
            <div class="ashop-mats-list">${gates.map(g => `<span class="ashop-mat-chip">${g}</span>`).join('')}</div>
          </div>
          ${inlineImgsHtml([
            { src: 'images/wiki/tan-thu/17-lv36-bat-mon.png', cap: 'Giao diện Bát Môn thực tế (Lv.36)' },
            { src: 'images/wiki/8-mon/img-00.webp', cap: 'Bảng 8 Cửa Bát Môn' }
          ], h.esc)}
        </div>
      </section>`;
    renderRemadePageShell(art, page, prev, next, cat, catHubPage, h, {
      icon: '🌀',
      subtitle: 'Mở khóa ở Lv.36 · Nâng chỉ số riêng từng nhẫn giả bằng Năng lượng & Mảnh Bát môn',
      sectionsHtml,
      includeOldGallery: false
    });
  }

  function renderGearCraftPage(art, page, prev, next, cat, catHubPage, h) {
    const cards = [
      {
        title: '1. Cường Hóa (Mở Lv.9)',
        badge: 'Năng lực → Cường hóa',
        lines: [
          'Tăng cấp trang bị bằng Bạc (giới hạn tối đa bằng cấp nhân vật hiện tại).',
          'VIP tăng tỉ lệ cường hóa thành công.'
        ]
      },
      {
        title: '2. Chất Lượng / Tinh Luyện',
        badge: 'Tab Chất lượng',
        lines: [
          'Roll lại phẩm chất trang bị từ C → SSS bằng Bạc / Ngọc (VD: Shuriken [C] tốn 20.000 Bạc/lượt).',
          'Phải bấm Lưu sau khi roll để giữ chỉ số mới.'
        ]
      },
      {
        title: '3. Khảm Đá / Bảo Thạch (Lv.34)',
        badge: 'Năng lực → Bảo thạch',
        imgs: [{ src: 'images/wiki/tan-thu/15-lv34-bao-thach.png', cap: 'Giao diện Bảo Thạch (Lv.34)' }],
        lines: [
          'Khảm ngọc: Không được gắn 2 viên đá cùng loại chỉ số trên cùng 1 món đồ.',
          'Ghép ngọc: 3 viên cùng loại & cùng cấp → 1 viên cấp cao hơn (cấp nhân vật càng cao mở giới hạn cấp đá càng cao).'
        ]
      },
      {
        title: '4. Hợp Thành Trang Bị',
        badge: 'Hợp thành → Trang bị',
        imgs: [{ src: 'images/wiki/tan-thu/18-lv39-tui-do.png', cap: 'Túi đồ & Trang bị trước khi ghép' }],
        lines: [
          'Ghép 5 món cùng màu (1 món chính + 4 món phụ) lên bậc màu kế tiếp.',
          'Giữ nguyên Chất lượng; reset cấp cường hóa về 0 và hoàn Bạc. Nếu xịt sẽ mất 4 món phụ.',
          'Đồ đang khảm đá không thể đưa vào hợp thành (phải tháo đá trước).'
        ]
      },
      {
        title: '5. Thần Khí (Thần Binh)',
        badge: 'Hợp thành → Thần khí · Lv.50 & Lv.80',
        lines: [
          'Dành riêng cho trang bị Vàng Lv.50 và Lv.80.',
          'Nâng cấp chỉ số gốc, mở/nâng thuộc tính tẩy luyện và chuyển cấp cường hóa bằng Công thức thần khí + nguyên liệu trong Túi đồ.'
        ]
      }
    ];
    const stats14 = [
      'Công Thể', 'Công KN', 'Phòng KN', 'Phòng TT', 'Phòng NT', 'Phòng AT',
      'Bạo kích', 'Chính xác', 'Phá kích', 'Tất sát', 'Dẻo dai', 'Né tránh', 'Chống đỡ', 'Tốc độ'
    ];
    const sectionsHtml = `
      <section class="wiki-sec-card">
        <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">⚒️</span><span>Trang Bị, Cường Hóa, Chất Lượng, Hợp Thành &amp; Thần Khí</span></h3></div>
        <div class="wiki-sec-body">
          <div class="ashop-grid">
            ${cards.map(c => `
              <article class="ashop-card">
                <div class="ashop-title-wrap">
                  <h4>${c.title}</h4>
                  <div class="ashop-meta"><span class="badge badge-edited">${c.badge}</span></div>
                </div>
                <div class="ashop-stats">${c.lines.map(l => `<div>• ${l}</div>`).join('')}</div>
                ${inlineImgsHtml(c.imgs, h.esc)}
              </article>`).join('')}
          </div>
          <div class="ashop-mats" style="margin-top:12px">
            <div class="ashop-mats-lbl">14 Chỉ Số Trong Bảng Thông Tin Chi Tiết Nhân Vật (6 Ô Trang Bị)</div>
            <div class="ashop-mats-list">${stats14.map(s => `<span class="ashop-mat-chip">${s}</span>`).join('')}</div>
          </div>
        </div>
      </section>`;
    renderRemadePageShell(art, page, prev, next, cat, catHubPage, h, {
      icon: '⚒️',
      subtitle: 'Phân biệt rõ Cường hóa, Chất lượng (Tinh luyện), Hợp thành & Thần khí (Lv.50/80)',
      sectionsHtml
    });
  }

  function renderHowToFarmPage(art, page, prev, next, cat, catHubPage, h) {
    const { esc, norm } = h;
    const events = [
      { name: 'Akatsuki Tấn Công', lv: 'Lv.1', time: '6 khung/ngày (VD: 18:00, 21:00, 23:00)', desc: '2 Boss chung máu (30 phút, suy yếu sau 30s, 10 mức cổ vũ). Rơi EXP, Bí thuật, Danh vọng & Mặt nạ biến thân.' },
      { name: 'Hoang Mạc Lục Đạo', lv: 'Lv.20', time: '10:00 · 13:00 · 16:00 · 22:00', desc: 'Quái map + Boss thế giới Shukaku. Rơi Cuộn, Thiên địa ngọc bài, Điểm biến thân, Bí thuật.' },
      { name: 'Uchiha Phản Tộc', lv: 'Lv.30', time: '12:00 & 18:30', imgs: [{ src: 'images/wiki/tan-thu/11-lv30-uchiha-phan-toc.png', cap: 'Bản đồ Uchiha Phản Tộc' }], desc: 'Thủ 3 cổng + Obito → Madara → Madara Lục Đạo. Rơi Mảnh Susanoo, Tinh Thể Susanoo, Tinh túy Lục Đạo & Vĩ Thú.' },
      { name: 'Đại Chiến Làng Lá', lv: 'Lv.30', time: '01:00 · 14:00 · 17:00', desc: 'PvP tự ghép 30 phút chia 2 bảng (30–49 & 50+), giữ nguyên HP giữa các trận. Thưởng Sách Danh vọng, Viên nang bồi bổ.' },
      { name: 'Thuyền / Săn Kho Báu', lv: 'Lv.40–41', time: '15:00 & 21:00', desc: '5 tuyến đảo (Rùa, Ruru, Căn cứ, Lốc, Quặng). 3 lượt săn, 4 lượt cướp (tối đa 2 hit/-20%), 3 hộ tống (+10% DV).' },
      { name: 'Boss Bang Hội', lv: 'Lv.30', time: '19:00 – 20:30', desc: 'Yêu cầu vào bang đủ 48 giờ để tham gia & nhận thưởng.' },
      { name: 'Đại Chiến Bang Hội', lv: 'Lv.35', time: '00:15 – 00:45', desc: 'Tranh tài giữa các bang hội theo khung giờ cố định.' },
      { name: 'Nhẫn Giả Đại Chiến', lv: 'Lv.60', time: 'x5 lúc 15:00 · x8 lúc 20:00', desc: 'Tối đa 4h tích lũy, khiên 15 phút, giới hạn 20 Lệnh tấn công.' }
    ];
    const dailies = [
      { name: 'Phó Bản Cốt Truyện', lv: 'Lv.31', imgs: [{ src: 'images/wiki/tan-thu/14-lv31-pb-cot-truyen.png', cap: 'Phó Bản Cốt Truyện (Trung bình)' }], desc: '8 chương, 4 độ khó (Thường/Khó/Vực thẳm/Địa ngục), 5 thể lực/lượt. BXH Top 10 vượt ải thưởng đồ SSS; rơi Đồng xu Hoàng đạo, Cuộn, Thiên địa ngọc bài, TTLĐ.' },
      { name: 'Phó Bản Tinh Anh', lv: 'Lv.24', imgs: [{ src: 'images/wiki/tan-thu/16-lv35-pb-tinh-anh-konohamaru.png', cap: 'Phó Bản Tinh Anh (Konohamaru)' }], desc: '11 chương. Farm chính Điểm biến thân, Bạc, EXP, Thẻ đồng hành (có mốc x3, VIP 3 quét nhanh).' },
      { name: 'Tháp Thất Lạc', lv: 'Lv.50', desc: '100 tầng, 0 thể lực, thanh HP chung toàn đội, reset 00:00 (1 lượt reset free/ngày, VIP 3 tự vượt). Rơi Linh thú quả, Gói biến hình, TTLĐ, Thiên địa ngọc bài, Tsukuyomi.' },
      { name: 'Chiến Dịch', lv: 'Lv.40', desc: '7 chiến dịch × 3 độ khó, tiêu hao Tinh huyết.' },
      { name: 'Đấu Trường & Liên Server', lv: 'Lv.22 / Lv.50', desc: 'Đấu trường reset 00:00 (Top 1 hiện Huy hiệu Vĩ Thú, 120.000 DV, 3,6tr EXP, Rương Vàng; Shop DV giới hạn 36.000/ngày). Đấu liên server (Shinobi số 1) thưởng Khế ước Cửu Vĩ, Đá đặc biệt Lv.10, Huy hiệu Hokage.' },
      { name: 'Nông Trại & Mèo Thần Tài', lv: 'Lv.13 / Lv.18', desc: 'Nông trại 12 ô (8h chín, 24h thối, Sức sống 300/300, Cây EXP) cho Bạc + Linh thú quả. Mèo thần tài đổi Lễ kim/Ngọc bảo ra Bạc.' },
      { name: 'Bí Cảnh Lục Đạo', lv: 'Sự kiện', desc: 'Vòng quay/chúc phúc giới hạn rơi Tinh túy vĩ thú ×10, Tinh túy lục đạo ×20, Mảnh khế ước S/SS, Mảnh Ashikase, Tsukuyomi.' }
    ];
    const sectionsHtml = `
      <div class="char-filter-bar" style="margin-bottom:12px">
        <div class="char-filter-top">
          <input type="search" class="char-filter-input" id="farmSearch" placeholder="Tìm nhanh hoạt động, boss, khung giờ, vật phẩm rơi (VD: 18:30, Shukaku, Susanoo, Linh thú quả)..." autocomplete="off" />
        </div>
      </div>
      <div id="farmListWrap">
        <section class="wiki-sec-card">
          <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">⏰</span><span>Lịch Hoạt Động Theo Giờ &amp; Boss Thế Giới (${events.length})</span></h3></div>
          <div class="wiki-sec-body">
            <div class="ashop-grid">
              ${events.map(ev => `
                <article class="ashop-card farm-item">
                  <div class="ashop-title-wrap">
                    <h4>${esc(ev.name)}</h4>
                    <div class="ashop-meta"><span class="badge">${esc(ev.lv)}</span> <span class="badge badge-edited">🕒 ${esc(ev.time)}</span></div>
                  </div>
                  <div class="ashop-stats"><div>• ${esc(ev.desc)}</div></div>
                  ${inlineImgsHtml(ev.imgs, esc)}
                </article>`).join('')}
            </div>
          </div>
        </section>
        <section class="wiki-sec-card" style="margin-top:14px">
          <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🌾</span><span>Phó Bản, Đấu Trường &amp; Kinh Tế Hàng Ngày (${dailies.length})</span></h3></div>
          <div class="wiki-sec-body">
            <div class="ashop-grid">
              ${dailies.map(d => `
                <article class="ashop-card farm-item">
                  <div class="ashop-title-wrap">
                    <h4>${esc(d.name)}</h4>
                    <div class="ashop-meta"><span class="badge badge-guided">${esc(d.lv)}</span></div>
                  </div>
                  <div class="ashop-stats"><div>• ${esc(d.desc)}</div></div>
                  ${inlineImgsHtml(d.imgs, esc)}
                </article>`).join('')}
            </div>
          </div>
        </section>
      </div>`;
    renderRemadePageShell(art, page, prev, next, cat, catHubPage, h, {
      icon: '⏰',
      subtitle: 'Tổng hợp đầy đủ khung giờ Boss Thế Giới, Chiến trường, Phó bản & Cách cày tài nguyên',
      sectionsHtml
    });
    art.querySelector('#farmSearch')?.addEventListener('input', e => {
      const q = norm(e.target.value);
      art.querySelectorAll('.farm-item').forEach(card => {
        card.style.display = !q || norm(card.textContent).includes(q) ? '' : 'none';
      });
    });
  }

  function renderAshiTransformPage(art, page, prev, next, cat, catHubPage, h) {
    const ashiPages = [
      { p: 1, img: 'images/wiki/ashi/ashi-01.png', items: ['Âm và Dương (Phòng hệ phái +2.000, Dẻo dai +500 · Sasuke, Naruto)', 'Kiếm Sống (Công TT +2.000, Kháng Khống Chế +1.500 · Zabuza, Haku)'] },
      { p: 2, img: 'images/wiki/ashi/ashi-02.png', items: ['Tương lai của Konoha (Công KN +2.000, Máu +10.000 · Rock Lee, Hinata, Shikamaru, Shino, Sakura)', 'Sức mạnh tuổi trẻ (Chính xác +1.000, Tốc độ +500 · Gai, Rock Lee)'] },
      { p: 3, img: 'images/wiki/ashi/ashi-03.png', items: ['Đội 7 (Công hệ phái +3.000, Bạo kích +500 · Kakashi, Naruto, Sasuke, Sakura)', 'Câu đố (Né tránh +1.000, Chính xác Câm lặng +2.000 · Zetsu, Tobi)'] },
      { p: 4, img: 'images/wiki/ashi/ashi-04.png', items: ['Đối thủ vĩnh cửu (Công hệ phái +2.000, Công KN +1.000 · Gai, Kakashi)', 'Tiên Nhân Huyền Thoại (Công hệ phái +3.000, Tốc độ +500 · Jiraiya, Orochimaru, Tsunade)'] },
      { p: 5, img: 'images/wiki/ashi/ashi-05.png', items: ['Bất tử (Công KN +2.000, Phòng KN +3.000 · Hidan, Kakuzu)', 'Akatsuki Huyền Thoại (Công KN +2.000, Chống đỡ +500 · Itachi, Kisame)'] },
      { p: 6, img: 'images/wiki/ashi/ashi-06.png', items: ['Sapphire (Bạo kích +1.000, Tất sát +500 · Sasori, Deidara)', 'Sự Cô Đơn của Làng Mưa (Dẻo dai +1.500, Kháng Cấm Thuật +1.500 · Pain, Konan)'] },
      { p: 7, img: 'images/wiki/ashi/ashi-07.png', items: ['Sức mạnh tình bạn (Công hệ phái +3.000, Tất sát +1.000 · Pain, Naruto Chakra Cửu Vĩ)', 'Anh em Uchiha (Công hệ phái +4.000, Chính xác Khống chế +1.500 · Itachi, Sasuke)'] },
      { p: 8, img: 'images/wiki/ashi/ashi-08.png', items: ['Tình cảm của cha (Tốc độ +2.000, Né tránh +1.000 · Minato Namikaze, Naruto Chakra Cửu Vĩ)', 'Mối liên kết vĩnh cửu (Bạo kích +1.000, Né tránh +1.000 · Naruto Chakra Cửu Vĩ, Sasuke Lưu Vong)'] },
      { p: 9, img: 'images/wiki/ashi/ashi-09.png', items: ['Ngũ Kage (Công KN +5.000, Phòng KN +5.000 · Mei, Gaara, Ay, Onoki, Tsunade)', 'Ý Chí Hỏa (Máu +50.000, Bạo kích +2.000 · Hashirama, Tobirama, Hiruzen, Minato, Tsunade)'] },
      { p: 10, img: 'images/wiki/ashi/ashi-10.png', items: ['Bậc thầy Taijutsu (Chính xác +2.000, Chống đỡ +1.000 · Gai, Minato, Tsunade, Hashirama, Obito Thập Vĩ)', 'Bậc thầy Ninjutsu (Chính xác +2.000, Tất sát +1.000 · Jiraiya, Naruto Cửu Vĩ, Gaara, Onoki, Hiruzen)'] },
      { p: 11, img: 'images/wiki/ashi/ashi-11.png', items: ['Bậc thầy Genjutsu (Dẻo dai +3.000, Tốc độ +1.500 · Orochimaru, Sasuke Lưu Vong, Itachi, Tobirama, Uchiha Obito)', 'Phòng Thủ của Nagato (Máu +25.000, Phòng KN +2.500 · Súc Sinh, Địa Ngục, Ngạ Quỷ Đạo)'] },
      { p: 12, img: 'images/wiki/ashi/ashi-12.png', items: ['Tấn công của Nagato (Chakra +75, Bạo kích +1.000 · Pain, Súc Sinh, Nhân Gian, Tu La Đạo)', 'Sức mạnh Rinnegan (Né tránh +1.500, Chống đỡ +1.500 · Súc Sinh, Địa Ngục, Ngạ Quỷ, Nhân Gian, Tu La Đạo)'] },
      { p: 13, img: 'images/wiki/ashi/ashi-13.png', items: ['Sức mạnh Hiền nhân (Bạo kích +3.000, Tất sát +1.500 · Obito Thập Vĩ, Madara Lục Đạo)', 'Anh Em Sấm Sét (Chakra +150, Tốc độ +3.000 · Raikage Ay, Killer Bee Bát Vĩ)'] },
      { p: 14, img: 'images/wiki/ashi/ashi-14.png', items: ['Con Đường Kazekage (Phòng KN +5.000, Chống đỡ +2.000 · Gaara, Kazekage Gaara, Gaara Nhất Vĩ)', 'Nhẫn giả mạnh nhất (Máu +150.000, Phòng KN +15.000 · Naruto Cửu Vĩ SSS, Madara Lục Đạo)'] },
      { p: 15, img: 'images/wiki/ashi/ashi-15.png', items: ['Edo-Jinchuriki (Công KN +10.000, Phòng KN +10.000 · Tam Vĩ, Tứ Vĩ, Ngũ Vĩ, Lục Vĩ, Thất Vĩ)', 'Gia tộc Uchiha (Né tránh +3.000, Chính xác +3.000 · Itachi, Sasuke Lưu Vong, Uchiha Obito, Madara)'] },
      { p: 16, img: 'images/wiki/ashi/ashi-16.png', items: ['Chakra Vĩ Thú (Chakra +200, Phòng KN +5.000 · Hashirama, Naruto Chakra Cửu Vĩ, Kisame, Kinkaku & Ginkaku)', 'Sức Mạnh Con Rối (Máu +25.000, Chính xác Khống chế +2.500 · Kankuro, Sasori, Bà Chiyo)'] },
      { p: 17, img: 'images/wiki/ashi/ashi-17.png', items: ['Tứ Diện Obito (Công KN +8.000, Tất sát +2.000 · Obito Niên Thiếu, Tobi, Uchiha Obito, Obito Thập Vĩ)', 'Đồng Đội Năm Xưa (Chính xác +1.500, Công KN +1.500 · Obito Niên Thiếu, Kakashi)'] },
      { p: 18, img: 'images/wiki/ashi/ashi-18.png', items: ['Đội Minato (Tốc độ +2.000, Né tránh +2.000 · Minato, Kakashi, Obito Niên Thiếu)', 'Mộc Độn Ký Sinh (Phòng KN +6.000, Chống đỡ +2.500 · Obito Niên Thiếu, Hashirama, Zetsu)'] },
      { p: 19, img: 'images/wiki/ashi/ashi-19.png', items: ['Kế Hoạch Nguyệt Nhãn (Kháng Khống Chế +3.000, Dẻo dai +2.000 · Obito Niên Thiếu, Madara, Zetsu)'] }
    ];
    const sectionsHtml = `
      <section class="wiki-sec-card">
        <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🎭</span><span>Biến Thân, Thẻ Biến Hình, Danh Hiệu &amp; Ashikase</span></h3></div>
        <div class="wiki-sec-body">
          <div class="ashop-grid">
            <article class="ashop-card">
              <div class="ashop-title-wrap">
                <h4>1. Biến Thân &amp; 42 Thẻ Biến Hình</h4>
                <div class="ashop-meta"><span class="badge badge-edited">Phó bản Tinh Anh + Mặt nạ</span></div>
              </div>
              <div class="ashop-stats">
                <div>• Game hiện <b>không có mục Thời trang, Cánh hay Hào quang riêng</b> — toàn bộ ngoại hình &amp; chỉ số nằm tại <b>Biến thân</b>.</div>
                <div>• Nâng cấp bằng <b>Điểm biến thân</b> (farm từ Phó bản Tinh Anh); chỉ số cộng cho Main (VD Lv.2: Máu +1.040, Công TT/NT/AT +125, Công KN +58).</div>
                <div>• <b>42 Thẻ biến hình</b> trong <code>Cửa hàng → Thẻ biến thân</code> mua bằng <b>10–250 Mặt nạ biến thân</b> (từ Boss Akatsuki).</div>
                <div>• <b>Trick đầu game (chỉ tốn 1 LK kích hoạt vĩnh viễn):</b> tích <b>1.000 Mặt nạ</b> mua <b>100 thẻ Zetsu</b> (ngon nhất cho Main dame Boss) hoặc tích <b>2.500 Mặt nạ</b> mua <b>50 thẻ 1 Vĩ</b> (cộng chỉ số ngang biến SSS, dùng khỏe tới Lv.100) → dùng hết thẻ → vào Biến thân bấm biến vĩnh viễn (1 LK).</div>
              </div>
              ${inlineImgsHtml([{ src: 'images/wiki/tan-thu/10-lv26-bien-than.png', cap: 'Giao diện Biến Thân (Lv.26)' }], h.esc)}
            </article>
            <article class="ashop-card">
              <div class="ashop-title-wrap">
                <h4>2. Ashikase (Liên Kết — Lv.40)</h4>
                <div class="ashop-meta"><span class="badge badge-guided">19 trang · 37 liên kết · 3 ô/nhẫn giả</span></div>
              </div>
              <div class="ashop-stats">
                <div>• Mở khóa ở Lv.40, gồm <b>19 trang (37 liên kết)</b> khác nhau; mỗi nhẫn giả có 3 ô gắn Ashikase.</div>
                <div>• Dùng <b>Mảnh Ashikase</b> để kích hoạt và nâng cấp chỉ số liên kết.</div>
              </div>
              ${inlineImgsHtml([
                { src: 'images/wiki/ashi/ashi-01.png', cap: 'Ashikase Trang 1/19' },
                { src: 'images/wiki/ashi/ashi-19.png', cap: 'Ashikase Trang 19/19' }
              ], h.esc)}
            </article>
            <article class="ashop-card">
              <div class="ashop-title-wrap">
                <h4>3. Danh Hiệu Đấu Trường</h4>
                <div class="ashop-meta"><span class="badge">Buff vĩnh viễn toàn đội</span></div>
              </div>
              <div class="ashop-stats">
                <div>• Các bậc danh hiệu như <b>Hạ nhẫn</b>, <b>Trung nhẫn</b> (&gt;200 điểm)... mở khóa theo điểm Đấu trường.</div>
                <div>• Cộng thẳng Công &amp; Máu vĩnh viễn cho toàn đội hình.</div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section class="wiki-sec-card" style="margin-top:14px">
        <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🖼️</span><span>Toàn Bộ 19 Trang Ashikase Mới Nhất (37 Liên Kết)</span></h3></div>
        <div class="wiki-sec-body">
          <div class="ashop-grid">
            ${ashiPages.map(ap => `
              <article class="ashop-card">
                <div class="ashop-title-wrap">
                  <h4>Ashikase Trang ${ap.p}/19</h4>
                  <div class="ashop-meta"><span class="badge badge-edited">${ap.items.length} liên kết</span></div>
                </div>
                <div class="ashop-stats">${ap.items.map(it => `<div>• ${h.esc(it)}</div>`).join('')}</div>
                ${inlineImgsHtml([{ src: ap.img, cap: `Ashikase Trang ${ap.p}/19` }], h.esc)}
              </article>`).join('')}
          </div>
        </div>
      </section>`;
    renderRemadePageShell(art, page, prev, next, cat, catHubPage, h, {
      icon: '🎭',
      subtitle: 'Biến thân (42 thẻ biến hình), Ashikase (19 trang · 37 liên kết mới nhất) & Danh hiệu Đấu trường',
      sectionsHtml,
      includeOldGallery: false
    });
  }

  function renderNewbieJourneyPage(art, page, prev, next, cat, catHubPage, h) {
    const { PAGES, esc, safeUrl, selectPage, openLightbox, setLbImages, setMediaTab } = h;
    const NEWBIE_SHOTS = [
      { src: 'images/wiki/tan-thu/10-lv26-bien-than.png', title: 'Lv.26 · Mở Biến Thân (Tăng vọt lực chiến)' },
      { src: 'images/wiki/tan-thu/13-lv30-status.png', title: 'Lv.30 · Trạng thái Làng Lá & Mở Khóa' },
      { src: 'images/wiki/tan-thu/11-lv30-uchiha-phan-toc.png', title: 'Lv.30 · Uchiha Phản Tộc (18:30)' },
      { src: 'images/wiki/tan-thu/12-lv30-tong-ket.png', title: 'Lv.30 · Tổng kết đạt 63.847 Lực chiến' },
      { src: 'images/wiki/tan-thu/14-lv31-pb-cot-truyen.png', title: 'Lv.31 · Phó Bản Cốt Truyện (Đội Gato Trung bình)' },
      { src: 'images/wiki/tan-thu/15-lv34-bao-thach.png', title: 'Lv.34 · Mở Khảm Đá / Bảo Thạch' },
      { src: 'images/wiki/tan-thu/16-lv35-pb-tinh-anh-konohamaru.png', title: 'Lv.35 · Phó Bản Tinh Anh: Konohamaru (6/6)' },
      { src: 'images/wiki/tan-thu/17-lv36-bat-mon.png', title: 'Lv.36 · Mở Bát Môn (Cổng Mở - Bậc 1)' },
      { src: 'images/wiki/tan-thu/18-lv39-tui-do.png', title: 'Lv.39 · Túi Đồ 18 Ô, Kho & Bán Đồ' },
      { src: 'images/wiki/tan-thu/19-lv39-lang-la-giftcode.png', title: 'Lv.39 · Thanh Giftcode & Preview Mở Khóa Lv.40' },
      { src: 'images/wiki/tan-thu/20-lv40-chien-dich.png', title: 'Lv.40 · Chiến Dịch (Trận Chiến Konoha)' },
      { src: 'images/wiki/tan-thu/23-lv50-thong-linh-thu.png', title: 'Lv.50 · Mở Thông Linh Thú (Pet)' },
      { src: 'images/wiki/tan-thu/24-lv50-thap-that-lac.png', title: 'Lv.50 · Mở Tháp Thất Lạc (100 Tầng)' },
      { src: 'images/wiki/tan-thu/25-lv50-cam-thuat.png', title: 'Lv.50 · Mở Cấm Thuật (Bát Môn Độn Giáp)' },
      { src: 'images/wiki/tan-thu/26-lv50-sach-hang-s.png', title: 'Lv.50 · Mở Sách Shinobi [Hạng S]' },
      { src: 'images/wiki/tan-thu/27-lv50-dau-lien-sv.png', title: 'Lv.50 · Mở Đăng Ký Đấu Liên Máy Chủ' },
      { src: 'images/wiki/tan-thu/28-lv50-shop-luc-dao-50.png', title: 'Lv.50 · Shop Lục Đạo Lv.50 (Đấu Trường)' },
      { src: 'images/wiki/tan-thu/29-lv50-nhiem-vu-moc-50.png', title: 'Lv.50 · Quà Mốc Nhiệm Vụ Cấp 50 (20k NB)' },
      { src: 'images/wiki/tan-thu/30-lv50-hoang-mac-luc-dao.png', title: 'Lv.50 · Hoang Mạc Lục Đạo (Sa Mạc)' }
    ];

    const stages = [
      {
        title: 'Chặng 1 (Lv.1 → Lv.5): Tạo Nhân Vật, Chọn Hệ & Nhập Code',
        badge: 'Khởi đầu · 300/300 Thể lực',
        imgs: [
          { src: 'images/wiki/tan-thu/19-lv39-lang-la-giftcode.png', cap: 'Thanh Giftcode → Đổi mã cạnh Cẩm nang' }
        ],
        lines: [
          'Chọn giới tính → vào Làng Lá (Lv.1: 0 NB, 100 Bạc, 500 LK). Nhớ nhập hết Giftcode tân thủ tại thanh "Giftcode → Đổi mã" ngay cạnh mục Cẩm nang ở góc dưới (lấy mã tại trang DONATE (code)).',
          'Lv.2: Mở chọn hệ Main — Tân thủ / cày chay nên chọn Main Thể (nếu xác định lên VIP 9 có thể chơi Main Ảo). Lưu ý: tên mặc định dễ bị trùng (409), hãy nhập tên riêng.',
          'Lv.4: Đánh ải đầu "Túp lều" (5 thể lực) gặp Mizuki Lv.1, rơi Shuriken & Dây chuyền Tân Thủ + rương 45.000 Bạc.'
        ]
      },
      {
        title: 'Chặng 2 (Lv.6 → Lv.12): Đồng Hành Đầu & Boss Akatsuki',
        badge: 'Mở Bày trận (Lv.6) · Cường hóa (Lv.9) · Bạn bè (Lv.11)',
        imgs: [],
        lines: [
          'Lv.6: Mở Đội hình / Bày trận (Ô I là Main, Ô II đặt đồng hành đầu tiên Mizuki (C) miễn phí → ~45.6k lực chiến).',
          'Lv.9: Mở Cường hóa trang bị — đeo Dây chuyền + Đai lưng Tân Thủ, mở Túi đồ nhận thẻ Ebisu, cường hóa Shuriken [C].',
          'Lv.12 (Giờ Boss): Nếu đúng khung giờ Boss Akatsuki (mở từ Lv.1), vào Lịch → Đi tới, đợi hết 30s suy yếu rồi đánh ít nhất 1 hit lấy điểm danh (cố gây tối đa dame nếu ở server mới).'
        ]
      },
      {
        title: 'Chặng 3 (Lv.13 → Lv.19): Nông Trại, Mèo May Mắn & Điểm Danh',
        badge: 'Nông trại (Lv.13) · Mèo may mắn (Lv.18) · Hoạt động (Lv.19)',
        imgs: [],
        lines: [
          'Lv.13: Mở Nông trại (12 ô đất trồng cây 8h thu Bạc & Linh thú quả). Nhớ nhận Quà đăng nhập 7 ngày (Day 1 cho +20 LK, Ramen +30 thể lực).',
          'Lv.17: Ở Chương 1 (Thử thách rừng), kéo ngang bản đồ ải để thấy ải 8–9 (Bãi tập 3 & Boss Rừng rậm).',
          'Lv.18: Mở Mèo may mắn (quay 10 NB/LK ra ~155.000 Bạc). Nhiệm vụ phụ "Món quà đầu tiên" yêu cầu nạp 100 NB — cày chay có thể bỏ qua và nhận Quà trực tuyến.'
        ]
      },
      {
        title: 'Chặng 4 (Lv.20 → Lv.24): Hợp Thành, Kết Ấn, Đấu Trường & Chiêu Mộ',
        badge: 'Hợp thành / Kỹ năng (Lv.20) · Đấu trường (Lv.22) · Tinh Anh (Lv.24)',
        imgs: [],
        lines: [
          'Lv.20: Mở Hợp thành (ghép 5 món) và Kỹ năng Bí thuật + Kết ấn (5 lượt rút ấn miễn phí/ngày; thắp đủ 7 ngọc để nâng Hổ Quyền Lv.1).',
          'Lv.22: Mở Đấu trường (bắt đầu Hạ nhẫn, giới hạn 6.600 DV/ngày). Đánh người chơi thua vẫn được +20 DV.',
          'Lv.23: Mở Sách nhẫn giả — chiêu mộ Ebisu (C) bằng 1.000 Bạc và lật thẻ miễn phí (B/ngày, A/2 ngày, S/3 ngày).',
          'Lv.24: Hiện biểu tượng Phó bản Tinh Anh (Kabuto) — lưu ý UI ghi nhầm Lv.10 nhưng thực tế Lv.25 mới bấm "Bắt đầu đánh" được.'
        ]
      },
      {
        title: 'Chặng 5 (Lv.25 → Lv.30): Con Đường Hokage, Biến Thân & Phản Tộc',
        badge: 'Hokage (Lv.25) · Biến thân (Lv.26) · Bang (Lv.28) · Phản tộc (Lv.30)',
        imgs: [
          { src: 'images/wiki/tan-thu/10-lv26-bien-than.png', cap: 'Lv.26 · Mở Biến Thân' },
          { src: 'images/wiki/tan-thu/11-lv30-uchiha-phan-toc.png', cap: 'Lv.30 · Uchiha Phản Tộc' },
          { src: 'images/wiki/tan-thu/12-lv30-tong-ket.png', cap: 'Lv.30 · Đạt 63.847 Lực chiến' }
        ],
        lines: [
          'Lv.25: Mở Con đường Hokage & đánh sạch 6/6 trận Phó bản Tinh Anh: Kabuto để gom ~6.800 Điểm biến thân + thẻ Kabuto (B).',
          'Lv.26: Mở Biến thân! Đập hết Điểm biến thân vừa farm lên Lv.7 + biến hình Konohamaru giúp lực chiến nhảy vọt (58.462 → 63.847).',
          'Lv.28: Mở Bang hội. Lv.30: Hoàn thành Chương 2 (Haku & Zabuza), mở Sách Shinobi [Hạng B], Đại chiến & Uchiha Phản Tộc (12:00 / 18:30 — đợi 30s suy yếu rồi đánh lấy quà mốc 5% HP Boss).'
        ]
      },
      {
        title: 'Chặng 6 (Lv.31 → Lv.40): Phó Bản Cốt Truyện, Bảo Thạch & Bát Môn',
        badge: 'PB Cốt truyện (Lv.31) · Đá (Lv.34) · Bát môn (Lv.36) · Chiến dịch (Lv.40)',
        imgs: [
          { src: 'images/wiki/tan-thu/14-lv31-pb-cot-truyen.png', cap: 'Lv.31 · Phó Bản Cốt Truyện' },
          { src: 'images/wiki/tan-thu/15-lv34-bao-thach.png', cap: 'Lv.34 · Khảm Đá / Bảo Thạch' },
          { src: 'images/wiki/tan-thu/16-lv35-pb-tinh-anh-konohamaru.png', cap: 'Lv.35 · Tinh Anh Konohamaru' },
          { src: 'images/wiki/tan-thu/17-lv36-bat-mon.png', cap: 'Lv.36 · Bát Môn (Cổng Mở)' }
        ],
        lines: [
          'Lv.31: Mở Phó bản cốt truyện (Chương 1 Cuộn phong ấn, Chương 2 Đội Gato — mở rương 60/60 sao Dễ nhận 150.000 Bạc + Ramen + 30 Thẻ Ấn chú + 4 Thẻ chiêu mộ).',
          'Lv.34: Mở Bảo thạch (khảm đá). Lv.35: Mở Phó bản Tinh Anh: Konohamaru (6/6 trận nhận thưởng qua chương 90.000 EXP, 410×3 Năng lượng Bát môn & thẻ Konohamaru B).',
          'Lv.36: Mở Bát môn (Cổng Mở - Bậc 1: +500 Phòng KN). Lv.39: Chuỗi Kỳ thi Chūnin (Yoroi +160k, Shiba & Midori +165k, Gaara +200k, Baki +250k EXP); để vượt tường ~388k EXP lên Lv.40 nhanh nhất hãy đánh Phó bản cốt truyện Chương 2 Trung bình (7.900 → 9.700 EXP / 5 thể lực — gấp đôi quái map thường).',
          'Lv.40: Mở khóa Sách Shinobi [Hạng A], Chiến dịch, Ashikase (Liên kết) & Thuyền kho báu (mốc Lv.50 sẽ mở thêm Túi linh thú & Cấm thuật; Lv.60 mở Thiên phú).'
        ]
      },
      {
        title: 'Chặng 7 (Lv.41 → Lv.49): Hoạt Động Hàng Ngày, Chiến Dịch & Săn Kho Báu',
        badge: 'Chiến dịch (Lv.40) · Săn kho báu (Lv.41) · Tinh Anh Iruka (Lv.45)',
        imgs: [
          { src: 'images/wiki/tan-thu/20-lv40-chien-dich.png', cap: 'Lv.40 · Chiến Dịch (Trận Chiến Konoha)' },
          { src: 'images/wiki/tan-thu/30-lv50-hoang-mac-luc-dao.png', cap: 'Hoang Mạc Lục Đạo (Farm điểm & Boss)' }
        ],
        lines: [
          'Đẩy cấp Lv.41 → Lv.49 bằng hoạt động hàng ngày: Làm sạch chuỗi nhiệm vụ chính Chương 4 Hiểm họa Làng Lá I (Cát sắt → Ninja Làng Cát tinh nhuệ, +240.000 EXP/nhiệm vụ), kết hợp đi đủ hoạt động ngày như Chiến dịch (Trận Chiến Konoha dùng Tinh huyết riêng, trữ hộp quà tới Lv.60 cắn Buff Vàng mới mở), Săn kho báu / Thuyền kho báu (5 lượt/ngày, giờ vàng 15:00 & 21:00), Đấu trường và Hoang mạc Lục Đạo.',
          'Phó bản Tinh Anh (Lv.45): Mở tới Chương 3 Iruka (rương qua chương cho 80.000 EXP ×3 trước Lv.50). Ngoài ra có thể ăn thêm Đu đủ kinh nghiệm (tối đa 5 quả/ngày ở Lv.40+ = +10 triệu EXP/ngày) để chạm mốc Lv.50 rất nhanh.',
          'Sách Shinobi [Hạng A] & Đấu Liên Máy Chủ: Lv.40 mở Sách Hạng A (100 NB/LK/lượt, miễn phí mỗi 2 ngày — Kankuro A, Kimimaro AA, Gai A, Kakashi A) và mở xem/đặt cược Đấu liên máy chủ.'
        ]
      },
      {
        title: 'Chặng 8 (Lv.50): Mở Thông Linh Thú, Tháp Thất Lạc, Cấm Thuật & Lục Đạo 50',
        badge: 'Thông linh thú · Tháp 100 tầng · Cấm thuật · Sách Hạng S · Shop 50',
        imgs: [
          { src: 'images/wiki/tan-thu/23-lv50-thong-linh-thu.png', cap: 'Lv.50 · Mở Thông Linh Thú (Pet)' },
          { src: 'images/wiki/tan-thu/24-lv50-thap-that-lac.png', cap: 'Lv.50 · Tháp Thất Lạc (100 tầng)' },
          { src: 'images/wiki/tan-thu/25-lv50-cam-thuat.png', cap: 'Lv.50 · Cấm Thuật (Bát Môn Độn Giáp)' },
          { src: 'images/wiki/tan-thu/26-lv50-sach-hang-s.png', cap: 'Lv.50 · Sách Shinobi [Hạng S]' },
          { src: 'images/wiki/tan-thu/27-lv50-dau-lien-sv.png', cap: 'Lv.50 · Đăng Ký Đấu Liên Máy Chủ' },
          { src: 'images/wiki/tan-thu/28-lv50-shop-luc-dao-50.png', cap: 'Lv.50 · Shop Lục Đạo 50 (Manda / Cóc / Katsuyu)' },
          { src: 'images/wiki/tan-thu/29-lv50-nhiem-vu-moc-50.png', cap: 'Lv.50 · Quà Mốc Cấp 50 (20k NB + 10M Bạc + 2k LK)' }
        ],
        lines: [
          'Quà mốc Nhiệm vụ Cấp 50 (Nhóm B): Nhận ngay 20.000 Ngọc Bảo, 10.000.000 Bạc, 2.000 Lễ Kim, 100.000 Danh vọng, Kiếm Kusanagi ×1 & Khế ước A ×3.',
          'Thông linh thú & Túi linh thú (Lv.50): Mỗi đồng hành đeo tối đa 1 Pet (C → SSS), nuôi bằng Linh thú quả, tẩy sao bằng Khế ước (lưu ý tích Trứng/Khế tới Lv.80 mới bung mạnh).',
          'Tháp Thất Lạc / Tháp Lạc Lối (Lv.50): 100 tầng không tốn thể lực (cả đội dùng chung thanh máu, reset 00:00, 1 lượt Làm lại free/ngày), rơi Linh thú quả, Lệnh Mỹ thực, Gói biến hình B, EXP & Bí thuật.',
          'Cấm thuật & Sách Shinobi [Hạng S]: Mở tab Cấm thuật (Bát Môn Độn Giáp tốn 625 bí thuật thắp ngọc kích hoạt); Sách Hạng S (500 NB/phiếu, free mỗi 3 ngày, 10% ra SS — Orochimaru, Hanzo, Tsunade, Jiraiya).',
          'Đấu Liên Máy Chủ & Shop Lục Đạo 50: Lv.50 mở đăng ký thi đấu Liên SV (kiếm Thiên Địa Ngọc Bài mua tướng S ở Shop Thiên Địa) và mở Shop Danh Vọng Lục Đạo 50 (đúc 1 Manda cho Hanzo + 3 Gama + 1 Sên ở các vị trí Áo, Đai lưng, Dây chuyền).'
        ]
      }
    ];

    const oldGuides = [
      {
        title: '1. Giai Đoạn 1 (Lv.1 → Lv.59): Định Hướng Nạp, Main & Hoạt Động Ngày Đầu',
        badge: 'Ngày 1 server mới · Mục tiêu Lv.40–50',
        lines: [
          'Nạp & VIP: Mốc 100k nhận Naruto + quà đầu game; nếu chơi lâu dài nên lên VIP 6 (700k = 8k NB: 500k lấy 6k NB + 200k lấy thêm 2k EXP VIP + mua 2k EXP VIP) để mở Skip miễn phí + 1 Buff vĩnh viễn + LK x3. Cày chay dùng công cụ hỗ trợ tốc độ/auto click.',
          'Chọn hệ Main & Đồng hành đầu: Cày chay chọn Main Thể (chỉ số ổn, có Chính xác); VIP 9 đi boss có thể chơi Main Ảo. Giai đoạn đầu chỉ nâng Gaara (A), Naruto (B–A), Sasuke (B–A) (late vẫn dùng); KHÔNG up 8 Môn hay Keikei cho đồng hành phụ trước Lv.80.',
          '8 Môn & Kỹ năng: Ưu tiên Chính xác – Bạo – Chống – Né. Nâng tối đa Kỹ năng & Cấm thuật (ưu tiên Cấm Chakra trước).',
          'Tích trữ thông minh: Hộp quà Chiến dịch để tới Lv.60 cắn Buff Vàng mới mở; Trứng Linh Thú & Thuyền trữ tới Lv.80 mới mở để nhận quà ngon hơn.',
          'Hoạt động & Shop ngày đầu: Đi đủ 4 ca Hoang mạc (10h, 13h, 16h, 22h — farm quái, nhặt ramen & Ngọc kỹ năng để cày 300k–700k điểm kỹ năng/ngày), 6 ca Boss Akatsuki, Boss Bang, Nhẫn giới giờ vàng (x3 quà) & Konoha War (T4). Shop sự kiện mua full gói 599 + 799 (gói 599 lấy Ký bán hồn + tích 2.500/1.000 mặt nạ đổi 50 thẻ biến 1 Vĩ vĩnh viễn chỉ tốn 1 LK, chỉ số ngang biến SSS). Shop VIP mua gói VIP 1 + VIP 3 lấy lệnh vàng & 999 hoa.'
        ]
      },
      {
        title: '2. Đúc Đồ Lục Đạo Lv.50 & Hợp Thành Trang Bị Tiết Kiệm',
        badge: 'Tối ưu Bạc & Danh vọng',
        imgs: [
          { src: 'images/wiki/lo-trinh/img-11.webp', cap: 'Quà 65/65 sao Chương 4 cho sẵn phôi đồ xanh 4x' },
          { src: 'images/wiki/lo-trinh/img-12.webp', cap: 'Map Chương 4 (Boss cuối rơi bộ phôi xanh 4x)' },
          { src: 'images/wiki/lo-trinh/img-13.webp', cap: 'Vị trí Map Chương 4 & Chương 5 quét phôi 4x' },
          { src: 'images/wiki/lo-trinh/img-14.webp', cap: 'Map Chương 5: ải 6 rơi Đai lưng / Dây chuyền / Áo xanh 4x' }
        ],
        lines: [
          'Cách quét phôi 4x Xanh làm đồ Lục Đạo 50: Giữ lại toàn bộ trang bị quà vượt ải Chương 4 (65/65 sao), quét Boss cuối Chương 4 và các ải cuối Chương 5 (Suburban Woods 6 rơi Đai lưng xanh, Joy Land 6 rơi Dây chuyền xanh, Boss rơi Áo xanh). Mua thêm hũ đồ 80 ở Shop Mỹ Thực (Shop 5) ghép thành đồ xanh để tiết kiệm Danh vọng.',
          'Đúc đồ Lục Đạo Lv.50: KHÔNG đúc vũ khí, chỉ đúc 3 món (Áo – Đai lưng – Dây chuyền) vì tăng phòng hệ phái + máu: 1 món Manda (cho Hanzo đi boss), 3 món Gama (ai cũng cần), 1 món Sên (tướng bạo kích). 2 món còn lại (Mũ + Hộ phù) để dành cho đồ Lv.9x.',
          'Trang bị Lv.40–80: Dùng đồ 4x Xanh, đồ 6x Tím — tuyệt đối KHÔNG up đồ vàng 6x (không cường hóa, không tẩy); vũ khí dùng vũ khí VIP 1–2–3 tới Lv.80.',
          'Quy tắc Hợp thành: Genin (Trắng) → Chunin (Xanh lá) → Jonin (Xanh lam) → Anbu (Tím) → Kage (Vàng). Ghép được cách 20 cấp (vd 4 đồ Lv.20 + bạc → đồ Lv.40). Đồ Lục Đạo 50 cần đồ 40 Kage + Công thức ở Shop Đấu Trường Lv.50; Lục Đạo 9x / Thất kiếm cần đồ 90 Kage. Cơ cấu Late: Thất Kiếm + Set 3 Lục Đạo 90 (+50k HP) + 2 món mix.'
        ]
      },
      {
        title: '3. Giai Đoạn 2 (Lv.60 → Lv.80): Shop Buff, Đội Hình & Hanzo S Ăn Boss',
        badge: '3–7 ngày đầu · Mở Shop Buff & Ngọc Bài',
        lines: [
          '2 Buff sống còn ở Shop 3 (Lv.60): Buff Xanh (+50% EXP farm quái/đánh boss/quét map) dùng khi đánh boss rồi quét map tận dụng thời gian; Buff Vàng (+50% EXP nhận quà) dùng trước khi mở hộp quà Chiến dịch, chơi 100 liên trảm Cừu béo, thu hoạch cây Nông trại.',
          'Shop Thiên Địa Ngọc Bài (Shop 4): Đủ bài thì mua ngay 1 trong 3 tướng S; cày chay nên mua Gaara Hóa Thần → Kaze → Jin1 (chỉ up Kaze +10, không nâng 8 môn/Keikei cao để đỡ mất 20% khi truyền).',
          'Đội hình cày chay ngon-bổ-rẻ: Hanzo (S) + D4 (Minato) (D4 khỏe từ Lv.70–95, không cần TP, lên Lv.70 up KK 1 là ổn; D4 full TP solo ăn được Jin7/Jin8/Jin4 3 TP nếu ngang buff) hoặc Hanzo (S) + Chiyo (tiện đường lên Jin1, farm Hoang mạc khỏe).',
          'Bí kíp Hanzo (S) ăn Boss: Bắt buộc phải có (chiêu bằng Điểm chiêu mộ) — TP2 trừ 3% HP tối đa boss mỗi hiệp + Skill 4 buff né. Build: 1 món Manda + 3 Ashi né tránh + Đá & Bát môn chỉ cần Chính xác + Né tránh + Pet né tránh (không cần đồ dame).'
        ]
      },
      {
        title: '4. Giai Đoạn 3 (Lv.81 → Lv.101+): Cừu Béo, QCM & Ép Cấp Keikei',
        badge: 'Bứt tốc & Late Game',
        lines: [
          'Sự kiện Cừu Béo & QCM (mở sau ~30 ngày): Đi Cừu 100 liên trảm 3 lần được ~14.000 QCM/ngày (cày chay đi Cừu 50 x3, không nên tốn 300 LK đi Cừu 100). Về late (~3 tháng) QCM sẽ dư để chiêu đủ tướng; hãy ưu tiên chiêu chay bằng thẻ Tsuchi cho dàn Jinchuriki SSS (Jin1–Jin9 từ quay Hắc Cầu / mốc nạp), còn Cuộn ưu tiên cho D1, D2, Jin10, U.O, 5 Kage, D3, Lục Đạo Pain (đua top server mới có thể chiêu Jin8 bằng cuộn / D5 chiêu chay để lên Jin9 sớm).',
          'Mẹo Bánh EXP & Ép cấp Keikei: Lv.80 ăn được Bánh 60 + 80; Lv.90 (max KK 66) ăn 2 Bánh 90 + 3 Bánh 80 (= 280m gốc, +Buff Vàng + VIP 6 thành ~504m EXP/ngày); Lv.100 (max KK 106) ăn 2 Bánh 90 + 1 Bánh 100; Lv.110 (max KK 140) ăn 1 Bánh 100 + 1 Bánh 110 (cần VIP 7).',
          'Mẹo truyền Keikei: Nuôi 3 đồng hành cấp B (Hinata, Tenten...) đẩy dần lên KK 66 → 106 → 120 rồi truyền sang đồng hành late game để giữ nguyên cấp Keikei. Nếu 25 ngày vẫn dưới Lv.85 thì cứ giữ ở Lv.90 để up đủ Keikei.',
          'Mẹo lắp đồ 90+: Đồ Nhẫn tăng sát thương chung; Đồ Ảo tăng hút máu (hợp tướng nhiều hit liên kích); Đồ Thể tăng tỉ lệ choáng (CC).'
        ]
      }
    ];

    const levelMilestones = [
      { id: 'lv1', lv: 'Lv 1 – 49', title: 'Khởi động & Tích lũy tài nguyên', badge: 'Giai đoạn 1', summary: 'Làm sạch nhiệm vụ đầu game, tạo clone nông trại + bang cày lễ kim và tích sẵn trang bị 4x.', tasks: ['Nhập toàn bộ giftcode ở trang DONATE (code) và tick mã đã nhập.', 'Tạo clone nông trại + vào bang để cày lễ kim & hưởng buff bang.', 'Giữ trang bị từ Lv 4x để hợp thành về sau, tiết kiệm bạc và danh vọng.', 'Hoàn thành chuỗi Nhiệm vụ Giai đoạn 1 (Nhóm A, B, BL10–BL40).'] },
      { id: 'lv50', lv: 'Lv 50', title: 'Đúc đồ Lục Đạo Lv 50 chuẩn', badge: 'Mốc quan trọng', summary: 'Mốc đầu tiên mở hiệu ứng set Lục Đạo — chỉ cần đeo 1 món là kích hiệu ứng.', tasks: ['Ưu tiên 1 món Gama (Cóc) (+15% ST kỹ năng) cho mọi đồng hành.', 'Sắm 1 món Manda (Rắn) (rút 2% máu hiện tại) gắn cho đồng hành chuyên boss (Hanzo).', 'Đồng hành full dame/chí mạng lấy thêm 1 món Katsuyu (Sên) (+15% ST chí mạng).'] },
      { id: 'lv70', lv: 'Lv 70 – 84', title: 'Mở nhóm Akatsuki SS & Tối ưu Đá quý / Bát môn', badge: 'Early–Mid', summary: 'Bắt đầu chiêu mộ đồng hành SS (nhóm Akatsuki dùng 50 Tinh túy lục đạo/bậc, tổng 23.250 TTLĐ lên +30).', tasks: ['Ưu tiên nhóm Akatsuki SS (Hidan, Deidara, Tobi, Zetsu, Sasori) để dễ lên bậc.', 'Hoàn thiện Bát môn chính (Chính xác + Né tránh cho Hanzo đánh boss).', 'Lắp đá quý theo đúng vai trò (Tank ưu tiên HP + Dẻo dai + Phòng TK + Chống đỡ).'] },
      { id: 'lv85', lv: 'Lv 85 – 89', title: 'Nhóm SS Lục Đạo 50 & Hoàn tất Giai đoạn 2', badge: 'Mid game', summary: 'Chuyển sang các đồng hành SS mạnh hơn (Obito Cuồng Nộ, Hebi Sasuke, Naruto Cửu Vĩ).', tasks: ['Cày xong Nhiệm vụ Giai đoạn 2 (đặc biệt mốc P5.5 cấp 85) để gom thẻ Obito Cuồng Nộ.', 'Dùng Duo Builder kiểm tra điều kiện kích Thiên phú trước khi đầu tư bậc cao.', 'Chuẩn bị Tinh túy lục đạo và Danh vọng cho mốc đồ 90.'] },
      { id: 'lv90', lv: 'Lv 90', title: 'Mốc đồ Lục Đạo 9x (Thể / Nhẫn / Ảo)', badge: 'Bùng nổ sức mạnh', summary: 'Hoàn thiện 2 vị trí Mũ (Phòng TK) và Hộ Ngạch (HP) bằng set Lục Đạo 9x.', tasks: ['Mọi đồng hành đều nên có 1 Nhẫn 9x (+15% ST gây ra).', 'Đồng hành có CC lấy thêm 1 Thể 9x (+15% tỉ lệ choáng).', 'Đồng hành nhiều hit liên kích lấy 1 Ảo 9x (hút máu 10% ST gây ra).'] },
      { id: 'lv100', lv: 'Lv 100', title: 'Mở Thất Kiếm Sương Mù (Vũ khí End-game)', badge: 'Mốc lớn', summary: 'Chọn đúng 1 trong 7 thanh Thất Kiếm theo vai trò (one-hit, ổn định, phá bị động, né hiệp 1).', tasks: ['Full dame: Nuibari (one-hit), Hiramekarei (ổn định), Kabutowari (phá bị động) hoặc Kiba (chính xác).', 'Main / đánh trước: Shibuki (né hiệp đầu, không cần đá tốc).', 'Tank Dame: Thể 9x, Samehada hoặc VIP 9 (đốt máu).'] },
      { id: 'lv110', lv: 'Lv 110 – 119', title: 'Kích TP2 nhóm SSS & Chuẩn bị Huyết kế cao', badge: 'End game', summary: 'Giai đoạn lên đỉnh meta với Jin9 (+20), Kabuto, Ōtsutsuki Madara, Jin8, Jin10.', tasks: ['Ưu tiên nâng Jin9 kích TP2 sớm (giá rẻ hơn nhiều so với Kabuto / Madara CS).', 'Dùng máy tính Huyết kế (KK) & Budget Planner trong Duo Builder để phân bổ Bí thuật / EXP.', 'Ghép cặp chuẩn (ví dụ Jin9 + Jin8 lấy +20% HP hoặc Jin9 + Jin4 lấy +20% công TK).'] },
      { id: 'lv120', lv: 'Lv 120', title: 'Hoàn thiện set 120 & Giai đoạn 3 · Hồi kết', badge: 'Max cấp', summary: 'Phối đồ 120 tối ưu HP / Phòng TK và hoàn thành 15 việc Hồi kết (mốc H.M).', tasks: ['Main: 1 món 120 (HP) · 1 Ảo 9x · 1 Nhẫn 9x · 1 Thể 9x · 1 Gama 50.', 'Tank Dame có CC: thay món ít cần thiết bằng 1 Phòng TK 120 (hoặc set 3 Thể lấy 54k máu).', 'Cày hoàn tất Giai đoạn 3 · Hồi kết (H.1–H.15 & H.M) để nhận Khế ước Bát Vĩ, Cửu Vĩ & Thức tỉnh Susanoo Indra.'] }
    ];
    let tlDone = new Set();
    try { tlDone = new Set(JSON.parse(localStorage.getItem('naruto_timeline_done_v1') || '[]')); } catch {}

    const lbImages = (page.imgs || []).map((im, i) => ({
      src: safeUrl(typeof im === 'string' ? im : im.src),
      alt: (typeof im === 'object' && im.alt) ? im.alt : `${page.title} — ảnh ${i + 1}`
    })).filter(x => x.src);
    const srcToLb = new Map(lbImages.map((im, i) => [im.src, i]));
    const regShot = (src, cap) => {
      if (!srcToLb.has(src)) {
        srcToLb.set(src, lbImages.length);
        lbImages.push({ src, alt: cap });
      }
      return srcToLb.get(src);
    };
    NEWBIE_SHOTS.forEach(s => regShot(s.src, s.title));
    stages.forEach(st => (st.imgs || []).forEach(im => { im.lbIdx = regShot(im.src, im.cap); }));
    oldGuides.forEach(g => (g.imgs || []).forEach(im => { im.lbIdx = regShot(im.src, im.cap); }));
    const shotEntries = NEWBIE_SHOTS.map(s => ({ ...s, lbIdx: regShot(s.src, s.title) }));
    setLbImages(lbImages);

    const roadmapId = PAGES.find(p => p.slug === 'thông-tin-cơ-bản/lộ-trình-theo-mốc-level')?.id || '';
    const farmId = PAGES.find(p => p.slug === 'thông-tin-cơ-bản/how-to-cày')?.id || '';
    const codeId = PAGES.find(p => p.slug === 'nạp-xèng-code')?.id || '';
    const tipsNewbieId = PAGES.find(p => p.slug === 'thông-tin-cơ-bản/lưu-ý-và-mẹo-tân-thủ')?.id || '';

    art.innerHTML = `
      <div class="wiki-doc-layout no-rail">
        <div class="wiki-doc-body">
          <header class="wiki-art-head">
            <div class="wiki-breadcrumb">
              <button type="button" class="wiki-bc-btn" data-jump="${esc(PAGES[0].id)}">Trang chủ</button>
              ${cat ? `<span>›</span>${catHubPage && catHubPage.id !== page.id ? `<button type="button" class="wiki-bc-btn" data-jump="${esc(catHubPage.id)}">${esc(cat.title)}</button>` : `<span>${esc(cat.title)}</span>`}` : ''}
              <span>›</span><span>${esc(page.title)}</span>
            </div>
            <h2>🧭 Lộ Trình Chơi Game Toàn Tập (Lv.1 → Lv.50 → Lv.101+)</h2>
            <p class="wiki-art-sub">Kết hợp ghi chép thực tế Lv.1 → Lv.50 (Main Thể · S1 Senju) và định hướng phát triển chuẩn cày chay / đua top (chắt lọc từ cẩm nang TD4 S37)</p>
            <div class="bg-quick-actions">
              ${codeId ? `<button type="button" class="btn btn-sm btn-primary" data-jump="${esc(codeId)}">🎁 Lấy Giftcode Tân Thủ</button>` : ''}
              ${tipsNewbieId ? `<button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(tipsNewbieId)}">⚠️ Lưu Ý &amp; Mẹo Tân Thủ</button>` : ''}
              ${roadmapId ? `<button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(roadmapId)}">🗺️ Lộ Trình Theo Mốc Level</button>` : ''}
              ${farmId ? `<button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(farmId)}">⏰ Lịch Hoạt Động &amp; How to Cày</button>` : ''}
            </div>
          </header>

          <div class="wiki-media-tabs" id="wikiMediaTabs">
            <button type="button" class="tab active" data-mtab="all">Giao diện Thẻ &amp; Chi tiết</button>
            <button type="button" class="tab" data-mtab="text">Nguyên văn cũ</button>
            ${lbImages.length ? `<button type="button" class="tab" data-mtab="imgs">Thư viện ảnh <span class="tab-count">${lbImages.length}</span></button>` : ''}
          </div>

          <section class="wiki-sec-card">
            <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">📸</span><span>Ảnh Thực Tế Các Mốc Quan Trọng (Lv.26 → Lv.50)</span></h3></div>
            <div class="wiki-sec-body">
              <div class="ashop-set-gallery-row">
                ${shotEntries.map(s => `
                  <div class="ashop-img-box" data-lbidx="${s.lbIdx}" title="Bấm để phóng to">
                    <span>${esc(s.title)}</span>
                    <img src="${esc(s.src)}" alt="${esc(s.title)}" loading="lazy" />
                  </div>`).join('')}
              </div>
            </div>
          </section>

          <section class="wiki-sec-card" style="margin-top:14px">
            <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🚀</span><span>Chi Tiết Từng Chặng Tân Thủ (Lv.1 → Lv.50)</span></h3></div>
            <div class="wiki-sec-body">
              <div class="ashop-grid">
                ${stages.map(st => `
                  <article class="ashop-card">
                    <div class="ashop-title-wrap">
                      <h4>${esc(st.title)}</h4>
                      <div class="ashop-meta"><span class="badge badge-edited">${esc(st.badge)}</span></div>
                    </div>
                    <div class="ashop-stats">${st.lines.map(l => `<div>• ${esc(l)}</div>`).join('')}</div>
                    ${(st.imgs && st.imgs.length) ? `
                      <div class="ashop-set-gallery-row" style="margin-top:8px">
                        ${st.imgs.map(im => `
                          <div class="ashop-img-box" data-lbidx="${im.lbIdx}" title="Bấm để phóng to">
                            <span>${esc(im.cap)}</span>
                            <img src="${esc(im.src)}" alt="${esc(im.cap)}" loading="lazy" />
                          </div>`).join('')}
                      </div>` : ''}
                  </article>`).join('')}
              </div>
              ${tipsNewbieId ? `<div class="w-callout" style="margin-top:12px">Muốn xem chi tiết các bẫy Túi đồ, Quét nhanh, mẹo farm EXP &amp; chống mất Lễ Kim oan? <button type="button" class="btn btn-sm btn-primary" data-jump="${esc(tipsNewbieId)}" style="margin-left:6px">⚠️ Mở Lưu Ý &amp; Mẹo Tân Thủ →</button></div>` : ''}
            </div>
          </section>

          <section class="wiki-sec-card" style="margin-top:14px">
            <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🗺️</span><span>Định Hướng Phát Triển &amp; Lộ Trình Chi Tiết (Lv.1 → Lv.101+ · Chắt Lọc TD4 S37)</span></h3></div>
            <div class="wiki-sec-body">
              <div class="ashop-grid">
                ${oldGuides.map(g => `
                  <article class="ashop-card">
                    <div class="ashop-title-wrap">
                      <h4>${esc(g.title)}</h4>
                      <div class="ashop-meta"><span class="badge badge-guided">${esc(g.badge)}</span></div>
                    </div>
                    <div class="ashop-stats">${g.lines.map(l => `<div>• ${esc(l)}</div>`).join('')}</div>
                    ${(g.imgs && g.imgs.length) ? `
                      <div class="ashop-set-gallery-row" style="margin-top:8px">
                        ${g.imgs.map(im => `
                          <div class="ashop-img-box" data-lbidx="${im.lbIdx}" title="Bấm để phóng to">
                            <span>${esc(im.cap)}</span>
                            <img src="${esc(im.src)}" alt="${esc(im.cap)}" loading="lazy" />
                          </div>`).join('')}
                      </div>` : ''}
                  </article>`).join('')}
              </div>
            </div>
          </section>

          <section class="wiki-sec-card" style="margin-top:14px">
            <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">📊</span><span>Lộ Trình Theo Mốc Level (Lv.1 → Lv.120) &amp; Bảng Huyết Kế</span></h3></div>
            <div class="wiki-sec-body">
              <div class="ashop-grid">
                ${levelMilestones.map(m => {
                  const isDone = tlDone.has(m.id);
                  return `
                    <article class="ashop-card">
                      <div class="ashop-title-wrap">
                        <h4>${esc(m.lv)} · ${esc(m.title)}</h4>
                        <div class="ashop-meta">
                          <span class="badge badge-edited">${esc(m.badge)}</span>
                          <label class="code-used-lbl" style="margin-left:6px"><input type="checkbox" class="nj-ms-cb" data-msid="${esc(m.id)}" ${isDone ? 'checked' : ''} /> <span>Đã xong</span></label>
                        </div>
                      </div>
                      <p style="margin:4px 0 6px;color:var(--text-2);font-size:13px">${esc(m.summary)}</p>
                      <div class="ashop-stats">${m.tasks.map(t => `<div>• ${esc(t)}</div>`).join('')}</div>
                    </article>`;
                }).join('')}
              </div>
              <div class="bg-table-wrap" style="margin-top:12px">
                <table class="summary-table bg-table">
                  <thead>
                    <tr><th>Mốc cấp</th><th>Mục tiêu trọng tâm</th><th>Huyết kế nên đạt</th><th>Ưu tiên tài nguyên</th></tr>
                  </thead>
                  <tbody>
                    <tr><td><strong>Lv 50</strong></td><td>Hoàn thành set Lục Đạo 50 (Gama / Manda / Katsuyu)</td><td>16</td><td>Trữ Trứng + Khế Linh Thú</td></tr>
                    <tr><td><strong>Lv 80</strong></td><td>Bung trứng Linh Thú lấy 1 Vĩ / 7 Vĩ / 3 Vĩ</td><td>52</td><td>Giữ Danh vọng, farm Chiến dịch</td></tr>
                    <tr><td><strong>Lv 90</strong></td><td>Đúc set Lục Đạo 9x (Nhẫn / Thể / Ảo)</td><td>66</td><td>Danh vọng + Tinh túy lục đạo</td></tr>
                    <tr><td><strong>Lv 100</strong></td><td>Sắm Thất Kiếm Sương Mù phù hợp vai trò</td><td>106</td><td>Danh vọng + Tinh túy vĩ thú</td></tr>
                    <tr><td><strong>Lv 110+</strong></td><td>Kích Thiên phú 2–4 cho chủ lực SSS</td><td>146</td><td>Bí thuật + EXP + Thẻ S ngẫu nhiên</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          ${lbImages.length > NEWBIE_SHOTS.length ? `
            <section class="wiki-sec-card" style="margin-top:14px">
              <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">🖼️</span><span>Ảnh Minh Họa Cũ (${lbImages.length - NEWBIE_SHOTS.length})</span></h3></div>
              <div class="wiki-sec-body">
                <div class="ashop-set-gallery-row">
                  ${lbImages.slice(0, lbImages.length - NEWBIE_SHOTS.length).map((im, i) => `
                    <div class="ashop-img-box" data-lbidx="${i}" title="Bấm để phóng to">
                      <span>Ảnh #${i + 1}</span>
                      <img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" />
                    </div>`).join('')}
                </div>
              </div>
            </section>` : ''}

          <div class="wiki-pager">
            ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
            ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
          </div>
        </div>
      </div>`;

    art.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => selectPage(btn.dataset.jump)));
    art.querySelectorAll('[data-lbidx]').forEach(el => el.addEventListener('click', () => openLightbox(Number(el.dataset.lbidx))));
    art.querySelector('#wikiMediaTabs')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-mtab]');
      if (!btn) return;
      setMediaTab(btn.dataset.mtab);
    });
    art.querySelectorAll('.nj-ms-cb').forEach(cb => cb.addEventListener('change', () => {
      if (cb.checked) tlDone.add(cb.dataset.msid);
      else tlDone.delete(cb.dataset.msid);
      try { localStorage.setItem('naruto_timeline_done_v1', JSON.stringify([...tlDone])); } catch {}
    }));
  }

  function renderNewbieTipsPage(art, page, prev, next, cat, catHubPage, h) {
    const { PAGES, esc, setLbImages } = h;
    const journeyId = PAGES.find(p => p.slug === 'thông-tin-cơ-bản/lộ-trình-chơi-game')?.id || '';
    const codeId = PAGES.find(p => p.slug === 'nạp-xèng-code')?.id || '';
    const tipCards = [
      {
        title: '1. Bẫy Túi Đồ 18 Ô & Kho Chứa Đồ (Lv.30+)',
        badge: 'Rất hay gặp',
        imgs: [
          { src: 'images/wiki/tan-thu/18-lv39-tui-do.png', cap: 'Túi đồ 18 ô, Kho (kéo-thả) & Bán đồ' }
        ],
        lines: [
          'Khi đầy đủ 18 ô trong Túi đồ, game sẽ chặn cả đánh quái lẫn Quét nhanh (kể cả khi đã tích "Tự bán trang bị nhặt được").',
          'Kho (16 ô miễn phí ở Trang 1) yêu cầu kéo-thả vật phẩm từ Túi sang Kho (bấm đúp sẽ không tự cất vào Kho).',
          'Trang bị trùng hoặc cấp thấp nên bấm "Bán đồ" để thu thêm Bạc và giải phóng ô trống.'
        ]
      },
      {
        title: '2. Bỏ Qua Cốt Truyện, Bỏ Qua Trận & Quét Nhanh',
        badge: 'Tối ưu tốc độ cày',
        imgs: [],
        lines: [
          'Nút "Bỏ qua cốt truyện" khi nói chuyện NPC là miễn phí — luôn bấm để qua thoại nhanh.',
          'Nút "Bỏ qua" trong trận đấu yêu cầu Nạp đầu (VIP) — nếu chơi chay thì để tự đánh.',
          'Quét nhanh (Sweep) ở VIP 0 chạy bộ đếm 1 phút/lượt (VIP 1 mới tăng tốc); đánh auto tay chỉ mất ~10–30s/trận nên nhanh hơn.'
        ]
      },
      {
        title: '3. Mẹo Vượt Tường EXP (Lv.39 → Lv.40) & Phó Bản Tinh Anh',
        badge: 'Lên cấp nhanh',
        imgs: [
          { src: 'images/wiki/tan-thu/14-lv31-pb-cot-truyen.png', cap: 'PB Cốt Truyện Chương 2 (Trung bình)' },
          { src: 'images/wiki/tan-thu/16-lv35-pb-tinh-anh-konohamaru.png', cap: 'PB Tinh Anh: Konohamaru' }
        ],
        lines: [
          'Từ Lv.31+, Phó bản cốt truyện Chương 2 (Đội Gato - Trung bình) cho 7.900 → 9.700 EXP / 5 thể lực — cao gấp đôi đánh quái map thường (4.390 EXP).',
          'Phó bản Tinh Anh (Kabuto / Konohamaru): Viên ngọc xanh dương thưởng là Điểm biến thân (không phải Điểm kỹ năng) — giữ để nâng Biến thân ở Lv.26 giúp lực chiến nhảy vọt.',
          'Ở Lv.35–39 nhớ tiêu Điểm kỹ năng nâng Hổ Quyền và cường hóa Shuriken lên +10 để đánh ải Trung bình mượt.'
        ]
      },
      {
        title: '4. Event Giờ Vàng & Thanh Nhập Giftcode',
        badge: 'Sống còn',
        imgs: [
          { src: 'images/wiki/tan-thu/11-lv30-uchiha-phan-toc.png', cap: 'Uchiha Phản Tộc (đợi 30s suy yếu)' },
          { src: 'images/wiki/tan-thu/19-lv39-lang-la-giftcode.png', cap: 'Thanh Giftcode → Đổi mã cạnh Cẩm nang' }
        ],
        lines: [
          'Khi đang cày cấp mà thấy Boss Akatsuki, Hoang mạc Lục Đạo (10h/13h/16h/22h) hoặc Uchiha Phản Tộc (12h/18h30) mở là vào đánh ngay để điểm danh (sv cũ) hoặc tối đa dame (sv mới). Lưu ý đợi hết 30s suy yếu khi vào map Boss.',
          'Đúc đồ Lục Đạo ở Shop Đấu Trường: Nhớ ấn vào chữ trắng bên dưới món phổ thông để ghép thường, ấn nhầm nút bên kia dễ bay mất 5.000 Lễ Kim/click!',
          'Nhập hết Giftcode tại thanh "Giftcode → Đổi mã" ngay cạnh Cẩm nang ở góc dưới màn hình; ở Chương 1 nhớ kéo ngang bản đồ ải để thấy ải 8–9.'
        ]
      },
      {
        title: '5. Làm Nông Farm Lễ Kim (LK) Bằng Clone & Bang Hội',
        badge: '300–400 LK/ngày (20 clone)',
        imgs: [],
        lines: [
          'Ngày đầu ra SV mới tạo clone, nhận quà + nhập đủ code có ~650–700 LK → mở 6 ô Nông trại. Đặt tên theo chuỗi dễ nhớ (VD: ten1..ten20, dùng chung 1 mật khẩu).',
          'Cơ chế thể lực: Reset 400 thể lực lúc 04:00 sáng VN (Thu hoạch / Diệt cỏ / Hái trộm tốn 5 TL = 80 lần/ngày). Riêng Xúc cây chết / Trồng cây mới / Thu hoạch nông trại chính mình KHÔNG tốn thể lực (6 ô = 12 lượt free/ngày → 20 clone cho ~300–400 LK/ngày từ Hòm quà Nông trại).',
          'Gom clone lên Lv.28 vào chung 1 Bang riêng: Thứ 2 hàng tuần log clone nhận Lệnh cống hiến bang để up Lv Bang nhanh (Boss Bang thưởng cực nhiều Danh vọng), điểm cống hiến chỉ nên mua Buff Bang (không mua đá), và ưu tiên mở full Nông trại + Túi + Kho trước khi ra sự kiện Cừu béo.'
        ]
      },
      {
        title: '6. Các Lỗi Mất Lễ Kim (LK) Oan Cần Tránh',
        badge: 'Tiết kiệm LK',
        imgs: [],
        lines: [
          'Mua HP ở Chiến Dịch / Nhẫn Giới: Khi trong túi hết bình HP, lỡ tay bấm mua sẽ mất ngay 50 LK / 1 click.',
          'Đúc đồ Lục Đạo (Shop Đấu Trường): Luôn bấm vào chữ trắng bên dưới món đồ phổ thông — bấm nhầm nút bên kia bay 5.000 LK / 1 click.',
          'Mở Hộp Quà Biến Thân tốn LK ra thẻ biến thân (dư thì bán lấy Bạc cho rộng túi). Khi chơi Cừu béo mà ít LK chỉ nên đi Cừu 50 (3 lần/ngày), đừng đi Cừu 100.'
        ]
      },
      {
        title: '7. Lưu Ý Sống Còn & 7 Ngày Đầu Tháng (x3 EXP)',
        badge: 'Bắt buộc nhớ',
        imgs: [],
        lines: [
          'Nâng cấp đồng hành CHẬM thôi: bấm cách nhau 10–15 giây (đợi chữ lặn hẳn 1–2s rồi mới bấm tiếp), bấm quá nhanh dễ bị lag mất x2 cuộn tài nguyên.',
          '7 ngày đầu tháng (x3 EXP): Đi thuyền x3, EXP đấu trường x3, EXP nhận quà x3 — buộc phải đi 99 trảm trong 7 ngày đầu tháng (tốn 300–400 LK reset vẫn rất lời).',
          'Thuyền Vàng tuyến 4 nên để dành đi vào đầu tháng; cây Nông trại lên 100 Full EXP + cắn Buff Vàng cho tới ~7 triệu EXP.'
        ]
      },
      {
        title: '8. Trick Biến Thân 1 Vĩ & Zetsu Vĩnh Viễn Đầu Game',
        badge: 'Chỉ tốn 1 LK · Ngang biến SSS',
        imgs: [
          { src: 'images/wiki/tan-thu/10-lv26-bien-than.png', cap: 'Giao diện Biến Thân — kích hoạt vĩnh viễn chỉ 1 LK' }
        ],
        lines: [
          'Cách gom Mặt nạ sớm: Mua gói 599 ở Shop Sự Kiện (lấy Ký bán hồn + Mặt nạ biến thân) kết hợp farm Boss Akatsuki.',
          'Trick Zetsu (1.000 Mặt nạ): Vào Shop Biến thân mua 100 thẻ biến thân Zetsu (10 Mặt nạ/thẻ) → sử dụng hết 100 thẻ → vào Biến thân chọn biến vĩnh viễn (tốn 1 LK). Zetsu cực ngon cho Main để dame Boss đầu game.',
          'Trick 1 Vĩ / Shukaku (2.500 Mặt nạ): Tích 2.500 Mặt nạ → vào Shop Biến thân mua 50 thẻ biến 1 Vĩ (50 Mặt nạ/thẻ) → sử dụng hết 50 thẻ → vào Biến thân chọn biến vĩnh viễn (tốn 1 LK). Cộng siêu nhiều chỉ số ngang biến SSS + kỹ năng cực khỏe cho Main, dùng tới Lv.100 vẫn ổn.'
        ]
      }
    ];

    const tipLbImages = [];
    tipCards.forEach(c => (c.imgs || []).forEach(im => {
      im.lbIdx = tipLbImages.length;
      tipLbImages.push({ src: im.src, alt: im.cap });
    }));

    const sectionsHtml = `
      <section class="wiki-sec-card">
        <div class="wiki-sec-card-head"><h3><span class="wiki-sec-num">⚠️</span><span>Lưu Ý &amp; Mẹo Tân Thủ Cần Tránh (Kết Hợp Chữ &amp; Hình Minh Họa)</span></h3></div>
        <div class="wiki-sec-body">
          <div class="ashop-grid">
            ${tipCards.map(c => `
              <article class="ashop-card">
                <div class="ashop-title-wrap">
                  <h4>${esc(c.title)}</h4>
                  <div class="ashop-meta"><span class="badge badge-edited">${esc(c.badge)}</span></div>
                </div>
                <div class="ashop-stats">${c.lines.map(l => `<div>• ${esc(l)}</div>`).join('')}</div>
                ${(c.imgs && c.imgs.length) ? `
                  <div class="ashop-set-gallery-row" style="margin-top:8px">
                    ${c.imgs.map(im => `
                      <div class="ashop-img-box" data-lbidx="${im.lbIdx}" title="Bấm để phóng to">
                        <span>${esc(im.cap)}</span>
                        <img src="${esc(im.src)}" alt="${esc(im.cap)}" loading="lazy" />
                      </div>`).join('')}
                  </div>` : ''}
              </article>`).join('')}
          </div>
        </div>
      </section>`;

    renderRemadePageShell(art, page, prev, next, cat, catHubPage, h, {
      icon: '⚠️',
      subtitle: 'Tách riêng các lưu ý quan trọng, bẫy Túi đồ/Kho, mẹo farm EXP, clone nông trại & chống mất Lễ Kim',
      quickActionsHtml: `
        <div class="bg-quick-actions">
          ${journeyId ? `<button type="button" class="btn btn-sm btn-primary" data-jump="${esc(journeyId)}">🧭 Về Lộ Trình Chơi Game</button>` : ''}
          ${codeId ? `<button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(codeId)}">🎁 Lấy Giftcode Tân Thủ</button>` : ''}
        </div>`,
      sectionsHtml,
      includeOldGallery: false
    });
    if (tipLbImages.length) setLbImages(tipLbImages);
  }

  window.WIKI_ADDONS = {
    renderPageAddon, wirePageAddon, getSearchText,
    renderArenaShopPage, renderGeneralShopPage, renderGemsPage, renderBuffsPage,
    renderPetPage, renderSkillsKinjutsuPage, renderKenkeiPage, renderEightGatesPage,
    renderGearCraftPage, renderHowToFarmPage, renderAshiTransformPage, renderNewbieJourneyPage, renderNewbieTipsPage
  };
})();
