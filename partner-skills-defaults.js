// Dữ liệu Kỹ năng & QTE chuẩn game (quét từ Sách Nhẫn Giả — SS, SS+/SSP, SSS)
window.DEFAULT_PARTNER_SKILLS = {
  // ==================== SS (19) ====================
  'DEIDARA': [
    { num: 1, name: 'Đất Sét Nổ: Hỏa Điểu', cd: '3 lượt', cost: '15 Chakra', desc: 'Sử dụng một lượng nhỏ đất sét nổ C1 dưới dạng chim. Lực nổ nhỏ.', effect: '154% Sát thương Kỹ năng, 3 loạt tấn công, mỗi loạt gây 35% sát thương, tăng 3500 Tỉ lệ Bạo kích trong 3 lượt tiếp theo.' },
    { num: 2, name: 'Đất Sét Nổ: Thần Long', cd: '4 lượt', cost: '25 Chakra', desc: 'Đất sét nổ C2, có hình dạng rồng, có khả năng tấn công chính xác kẻ địch.', effect: '202% Sát thương Kỹ năng, Tất sát +2000. Kéo dài 1 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Đất sét nổ: C3', cd: '5 lượt', cost: '55 Chakra', desc: 'Ném bom với lượng lớn chakra, gây nổ mạnh.', effect: '197% Tấn công kỹ năng. Nổ +3000. Thời gian hiệu lực: 1 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Thuật hoàn mỹ', cd: '1 lượt', cost: 'Tỉ lệ: 20%', desc: 'Vụ nổ từ bên trong cơ thể, hòa tan linh hồn người dùng và môi trường thành nghệ thuật hoàn hảo.', effect: 'Có khả năng kích hoạt sau khi chết, Tự hủy gây 400% Sát thương Kỹ năng.' }
  ],
  'HIDAN': [
    { num: 1, name: 'Huyết Liêm Đao', cd: '3 lượt', cost: '15 Chakra', desc: 'Đòn tấn công chủ động duy nhất của Hidan. Gây sát thương lên đối thủ bằng một lưỡi hái khổng lồ.', effect: '120% ST Kỹ năng. Tấn công 6 lần, mỗi lần 20% sát thương. Gây chảy máu, mất 5% HP (tối đa 100.000) trong 2 lượt, có 20% cơ hội gây câm lặng trong 2 lượt.' },
    { num: 2, name: 'Huyết Nguyền Chi Thuật', cd: '4 lượt', cost: '25 Chakra', desc: 'Lời nguyền được Jashin giáng xuống cơ thể Hidan.', effect: 'Phản lại 50% sát thương (tối đa 150.000) và hồi phục 5% HP mỗi lượt, kéo dài 3 lượt.' },
    { num: 3, name: 'Bất Tử', cd: '0 lượt', cost: 'Tỉ lệ: 30%', desc: 'Giúp bạn sống sót trong mọi hoàn cảnh.', effect: 'Có tỉ lệ hồi sinh với 1 HP sau khi chết.' },
    { num: 4, name: 'Hắc Ám Chi Thương', cd: '6 lượt', cost: '85 Chakra', desc: 'Vũ khí nguyền rủa. Gây sát thương cho Hidan.', effect: 'Hidan sử dụng lời nguyền, gây sát thương cho bản thân bằng 10% HP tối đa, để gây sát thương cho mục tiêu bằng 8% HP tối đa của mục tiêu. Với boss: tối đa 200.000 HP.' }
  ],
  'ITACHI': [
    { num: 1, name: 'Quạ Đen Kunai', cd: '3 lượt', cost: '15 Chakra', desc: 'Nhẫn thuật hệ Thủy cấp cao. Người dùng phóng một lượng lớn Chakra vào nước, tạo hình rồng để tấn công kẻ địch.', effect: '154% Sát thương Kỹ năng. 15% tỷ lệ phong ấn địch.' },
    { num: 2, name: 'Nguyệt Độc', cd: '4 lượt', cost: '25 Chakra', desc: 'Sử dụng Sharingan, đưa kẻ địch vào thế giới "Tsukuyomi" để kiểm soát chúng.', effect: '202% Tấn công Kỹ năng, giảm 50 Chakra của kẻ địch, Kháng hiệu ứng khống chế +20% trong 5 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Thiên Chiếu', cd: '5 lượt', cost: '55 Chakra', desc: 'Sử dụng Mangekyo Sharingan tạo ra ngọn lửa đen không bao giờ tắt cho đến khi thiêu rụi mục tiêu.', effect: '197% ST Kỹ Năng, 20% khả năng khiến đối thủ câm lặng trong 2 lượt. Lượt tiếp theo: giảm 10% HP của đối thủ.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Y Tà Na Kỳ', cd: '6 lượt', cost: '85 Chakra', desc: 'Mục tiêu sẽ luôn sống trong thời điểm bị mắc kẹt trong Genjutsu.', effect: '268% Tấn công Kỹ năng, bỏ qua chặn và né tránh của mục tiêu, 30% khả năng bỏ qua phòng thủ của kẻ địch.', qte: 'Sát thương +10%' }
  ],
  'KAKUZU': [
    { num: 1, name: 'Đòn nặng', cd: '3 lượt', cost: '15 Chakra', desc: 'Làm cứng cánh tay bằng khả năng "da sắt" và kéo dài nó để tung ra một đòn đánh nặng.', effect: '154% ST Kỹ năng. 25% tỉ lệ làm choáng mục tiêu và tăng 2000 Bạo kích trong 2 lượt tiếp theo, hiệu lực 1 lượt.' },
    { num: 2, name: 'Sát thương áp lực', cd: '4 lượt', cost: '25 Chakra', desc: 'Kỹ thuật phong độn mạnh mẽ từ một trong 5 trái tim của Kakuzu.', effect: '202% ST Kỹ năng. Gây sát thương 3 lần, 35% mỗi lần. Tăng Phòng thủ Kỹ năng lên 2000, duy trì 1 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Thương Đất', cd: '5 lượt', cost: 'Tỉ lệ: 11%', desc: 'Chakra hòa trộn với cát Shukaku, được coi là phòng thủ tuyệt đối vững chắc nhất.', effect: 'Tránh sát thương (tỉ lệ 11%).' },
    { num: 4, name: 'Đại Địa Phục Cừu', cd: '6 lượt', cost: '85 Chakra', desc: 'Điều khiển những sợi chỉ đen để giết kẻ thù và hấp thụ chakra của chúng.', effect: '268% Tấn công Kỹ năng. Tấn công 3 lần, mỗi lần 35% ST, hút 13 chakra và hấp thụ HP bằng 20% sát thương gây ra.', qte: 'Sát thương +10%' }
  ],
  'KISAME': [
    { num: 1, name: 'Đại Sa Kích Đạn Pháo', cd: '3 lượt', cost: '15 Chakra', desc: 'Cá mập giận dữ khát máu.', effect: '154% Sát thương Kỹ năng.' },
    { num: 2, name: 'Thủy Độn - Thủy Lao Chi Thuật', cd: '4 lượt', cost: '25 Chakra', desc: 'Ngục nước mà không ai có thể thoát khỏi.', effect: '202% ST Kỹ năng, 25% cơ hội phong ấn địch. Thời gian hiệu lực: 1 lượt.', qte: 'Sát thương +10%' },
    { num: 3, name: 'Thiên Châm Ngũ Thực Sa', cd: '5 lượt', cost: '55 Chakra', desc: 'Triệu hồi vô số cá mập xé xác kẻ địch.', effect: '197% Sát thương Kỹ năng, chuỗi 4 đòn tấn công mỗi đòn 30% ST, lượt tiếp theo phản lại 5% sát thương.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Đại Sa Trận', cd: '6 lượt', cost: '85 Chakra', desc: 'Bao vây kẻ địch bằng vòng nước khổng lồ, kết hợp Samehada biến thành người cá.', effect: '268% Sát thương Kỹ năng, hấp thụ 50 Chakra của đối thủ.', qte: 'Sát thương +10%' }
  ],
  'KONAN': [
    { num: 1, name: 'Chỉ Thương', cd: '3 lượt', cost: '15 Chakra', desc: 'Biến giấy thành cây thương đâm xuyên kẻ địch.', effect: '154% Tấn công Kỹ năng, 3 chuỗi tấn công mỗi chuỗi 35% ST. Né tránh của kẻ địch -10000 trong 1 lượt.' },
    { num: 2, name: 'Chỉ Lao Thuật', cd: '4 lượt', cost: '25 Chakra', desc: 'Quấn lấy và bóp nghẹt kẻ địch bằng những mảnh giấy.', effect: '202% Sát thương kỹ năng, 25% tỷ lệ trói buộc mục tiêu trong 1 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Chỉ Châm', cd: '5 lượt', cost: '55 Chakra', desc: 'Bắn ra lượng lớn kim giấy từ đôi cánh Vũ điệu Shikigami.', effect: '197% ST Kỹ năng. Tấn công 4 lần, gây 30% sát thương mỗi đòn.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Chỉ Thần Chi Thuật', cd: '6 lượt', cost: '85 Chakra', desc: 'Biến nước thành biển giấy và dùng lượng lớn bùa nổ tấn công.', effect: '268% Sát thương Kỹ năng. 5 chuỗi tấn công mỗi chuỗi 25% ST, tỉ lệ Bạo kích +2000 trong 3 lượt.', qte: 'Sát thương +10%' }
  ],
  'NARUTO CHAKRA CỬU VĨ': [
    { num: 1, name: 'Cửu Vĩ La Toàn Hoàn', cd: '3 lượt', cost: '35 Chakra', desc: 'Rasengan dạng Cửu Vĩ, không cần phân thân bóng.', effect: '155% Tấn công Kỹ năng, hút 10 Chakra của mục tiêu.' },
    { num: 2, name: 'Cánh Tay Chakra Cửu Vĩ', cd: '4 lượt', cost: '50 Chakra', desc: 'Chuyển đổi chakra Cửu Vĩ thành móng vuốt sắc bén tấn công.', effect: '185% ST Kỹ năng, hấp thụ 10 chakra, bỏ qua kỹ năng bị động, chuỗi 2 đòn mỗi đòn 55% ST.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Cửu Vĩ·Yêu Hồ Pháo', cd: '5 lượt', cost: '90 Chakra', desc: 'Tập hợp chakra Cửu Vĩ ném vào mục tiêu.', effect: '204% ST Kỹ năng, hấp thụ 10 chakra, bỏ qua bị động, chuỗi 3 đòn mỗi đòn 35% ST, giảm hồi phục HP 50% trong 4 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Đại Ngọc La Toàn Hoàn', cd: '6 lượt', cost: '125 Chakra', desc: 'Tạo Rasengan khổng lồ dạng Cửu Vĩ.', effect: '254% ST Kỹ năng, 50% choáng 1 lượt, bỏ qua bị động, chuỗi 5 đòn mỗi đòn 25% ST.', qte: 'Sát thương +5%' }
  ],
  'OBITO NIÊN THIẾU': [
    { num: 1, name: 'Mộc Độn: Gieo Mầm', cd: '3 lượt', cost: '35 Chakra', desc: 'Gai gỗ bật lên từ đất dưới chân kẻ địch, gieo một mầm ký sinh.', effect: '155% ST Kỹ năng. Đặt 1 Mầm Mộc lên mục tiêu (tối đa 10 mầm): mỗi mầm làm địch gây ít ST hơn 5% và chịu thêm 4% ST.' },
    { num: 2, name: 'Mộc Độn: Thụ Thích', cd: '4 lượt', cost: '50 Chakra', desc: 'Những cành gỗ đâm liên tiếp xuyên qua kẻ địch.', effect: '185% ST Kỹ năng, chuỗi 3 đòn mỗi đòn 33% ST. Đặt 1 Mầm Mộc lên mục tiêu (tối đa 10 mầm).', qte: 'Sát thương +5%' },
    { num: 3, name: 'Mộc Độn: Thụ Căn Phược', cd: '5 lượt', cost: '90 Chakra', desc: 'Ném cụm thân gỗ trói chặt kẻ địch.', effect: '190% ST Kỹ năng, 30% choáng 1 lượt, giảm 1.500 Né trong 3 lượt. Đặt 1 Mầm Mộc lên mục tiêu (tối đa 10 mầm).', qte: 'Sát thương +10%' },
    { num: 4, name: 'Kamui: Thụ Giới Hấp Diệt', cd: '6 lượt', cost: '125 Chakra', desc: 'Mở Kamui nuốt kẻ địch cùng những mầm mộc ký sinh trên nó.', effect: '220% ST Kỹ năng, chuỗi 4 đòn mỗi đòn 25% ST. Kích nổ mọi Mầm Mộc (+25% mỗi mầm, +5% mỗi lượt tuổi mầm cũ nhất).', qte: 'Sát thương +10%' }
  ],
  'PAIN': [
    { num: 1, name: 'Thuật - Linh Hồn Phân Thân', cd: '3 lượt', cost: '15 Chakra', desc: 'Biến thành nhân vật và kỹ thuật của họ.', effect: '154% Tấn công Kỹ năng. Chuỗi 2 đòn mỗi đòn 50% ST. 25% câm lặng mục tiêu 2 lượt.' },
    { num: 2, name: 'Địa Bộc Thiên Tinh', cd: '4 lượt', cost: '25 Chakra', desc: 'Siêu nhẫn thuật cấp S của Rinnegan.', effect: '202% Tấn công Kỹ năng. 25% cơ hội phong ấn mục tiêu 1 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Cú Đẩy Mạnh Mẽ', cd: '4 lượt', cost: 'Tỉ lệ: 15%', desc: 'Tạo trường đẩy lùi vật chất và nhẫn giả ra xa.', effect: 'Tỉ lệ vô hiệu hóa đòn tấn công và phản lại 20% sát thương (tối đa 100.000) lên kẻ địch.' },
    { num: 4, name: 'Luân Hồi Nhãn', cd: '6 lượt', cost: '85 Chakra', desc: 'Đồng thuật mạnh nhất, nguồn gốc của tất cả nhẫn thuật.', effect: '268% ST Kỹ năng. Hấp thụ 40 Chakra và 20% HP (tối đa 100.000).', qte: 'Sát thương +10%' }
  ],
  'SASORI': [
    { num: 1, name: 'Hỏa Lao Chi Thuật', cd: '3 lượt', cost: '15 Chakra', desc: 'Dùng cuộn giấy lửa phóng ngọn lửa nhiệt độ cao.', effect: '154% ST kỹ năng, mỗi lượt đốt cháy 10% tổng HP mục tiêu (tối đa 150.000) trong 2 lượt.' },
    { num: 2, name: 'Độc Trụ Phong', cd: '4 lượt', cost: '25 Chakra', desc: 'Phóng luồng nước độc hại và ăn mòn.', effect: '202% ST Kỹ năng, đầu độc mục tiêu gây ST 10% tổng HP (tối đa 150.000) trong 3 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'La Toàn Thiểm Trảm', cd: '5 lượt', cost: '55 Chakra', desc: 'Vòng xoắn ốc trên vai xoay tròn thành vũ khí.', effect: '197% ST Kỹ Năng, gây chảy máu 10% tổng HP (tối đa 150.000) trong 4 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Bách Cơ Thao Diễn', cd: '6 lượt', cost: '85 Chakra', desc: 'Điều khiển 100 con rối tiêu diệt kẻ địch.', effect: '268% ST Kỹ năng. 6 chuỗi tấn công, mỗi chuỗi gây 20% sát thương.', qte: 'Sát thương +10%' }
  ],
  'SASUKE LƯU VONG': [
    { num: 1, name: 'Thiên Điểu·Kỳ Lân', cd: '3 lượt', cost: '35 Chakra', desc: 'Kỹ thuật Lôi độn cao cấp nhất biến thành Kirin.', effect: '155% ST kỹ năng, chuỗi 8 đòn mỗi đòn 15% ST, Tốc độ +1000 trong 99 lượt.' },
    { num: 2, name: 'Thiên Chiếu', cd: '4 lượt', cost: '50 Chakra', desc: 'Ngọn lửa đen Mangekyo Sharingan không tắt.', effect: '185% ST kỹ năng, 35% cấm thuật, giảm HP mục tiêu 5% mỗi lượt trong 99 lượt.' },
    { num: 3, name: 'Gia Cụ Thổ Mệnh', cd: '5 lượt', cost: '90 Chakra', desc: 'Tạo lá chắn lửa đen mạnh mẽ với Susanoo.', effect: 'Hồi phục 20% HP (tối đa 250.000) và phản lại 20% sát thương trong 3 lượt.', qte: 'Dẻo dai +2000' },
    { num: 4, name: 'Susanoo', cd: '5 lượt', cost: '125 Chakra', desc: 'Chỉ dùng khi ở trạng thái Mangekyo Sharingan.', effect: '254% ST Kỹ Năng, bỏ qua né tránh, 50% choáng 1 lượt và giảm 10000 tỷ lệ Bạo kích địch trong 5 lượt.', qte: 'Sát thương +10%' }
  ],
  'TOBI': [
    { num: 1, name: 'Thổ Độn - Hỏa Long', cd: '4 lượt', cost: '15 Chakra', desc: 'Di chuyển dưới lòng đất như một con rồng đất.', effect: '154% Sát thương Kỹ năng. Sát thương nhận vào của đối thủ tăng 15% trong 1 lượt.' },
    { num: 2, name: 'Bạo Phong Loạn Vũ', cd: '4 lượt', cost: '25 Chakra', desc: 'Phóng ngọn lửa xoắn ốc tạo cơn lốc lửa khổng lồ.', effect: '202% Tấn công Kỹ năng. Sát thương kẻ địch phải chịu tăng 15% trong 1 lượt.', qte: 'Sát thương +10%' },
    { num: 3, name: 'Izanagi', cd: '3 lượt', cost: 'Tỉ lệ: 35%', desc: 'Bí thuật ảo thuật và nhẫn thuật Lục Đạo Tiên Nhân.', effect: 'Bảo vệ bạn khỏi mất HP khi bị tấn công và chuyển 20% sát thương thành HP của bạn.' },
    { num: 4, name: 'Ngoại Đạo Ma Tượng', cd: '6 lượt', cost: '85 Chakra', desc: 'Triệu hồi Tượng Gedo tấn công bằng Vĩ Thú Ngọc.', effect: '268% Tấn công Kỹ năng. Giảm 30% Chakra của mục tiêu.', qte: 'Sát thương +10%' }
  ],
  'ZETSU': [
    { num: 1, name: 'Phi Lôi Thần', cd: '3 lượt', cost: '15 Chakra', desc: 'Zetsu lao nhanh không tiếng động về phía mục tiêu.', effect: '154% Sát thương Kỹ năng. Tăng 10000 chính xác trong 1 lượt.' },
    { num: 2, name: 'Bào Tử Chi Thuật', cd: '4 lượt', cost: '25 Chakra', desc: 'Bao phủ địch bằng các bản sao Zetsu trắng.', effect: '202% Tấn công Kỹ năng. Hấp thụ 10 Chakra của mục tiêu.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Biến Thân Thuật', cd: '5 lượt', cost: '55 Chakra', desc: 'Biến hình tạo chakra tương tự sau khi hấp thụ.', effect: '197% Tấn công Kỹ năng. Tấn công 2 lần mỗi lần 55% ST, né tránh +10000 trong 1 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Thế Thân Thuật', cd: '6 lượt', cost: '85 Chakra', desc: 'Tạo thế thân tấn công mục tiêu.', effect: '268% ST Kỹ năng. Tấn công 2 lần mỗi lần 50% ST và hấp thụ 20% sát thương từ đòn tấn công.', qte: 'Sát thương +10%' }
  ],
  'KINKAKU VÀ GINKAKU': [
    { num: 1, name: 'Thất Tinh Kiếm', cd: '3 lượt', cost: '30 Chakra', desc: '', effect: '135% Tấn công Kỹ năng. Bỏ qua bị động, combo 6 đòn mỗi đòn 20% ST. Gây chảy máu mất 5% HP (tối đa 100.000) trong 2 lượt.' },
    { num: 2, name: 'Ba Tiêu Phiến Thiết Phiến', cd: '4 lượt', cost: '50 Chakra', desc: '', effect: '150% Tấn công Kỹ năng. Bỏ qua bị động, combo 10 đòn mỗi đòn 15% ST. 55% câm lặng đối thủ 1 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Hoằng Thằng', cd: '5 lượt', cost: '70 Chakra', desc: '', effect: '210% Tấn công Kỹ năng, 25% làm choáng mục tiêu; Giảm Bạo kích và Chống đỡ của kẻ địch 2500 trong 4 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Hồ Lô Đỏ Hồ Lô Thuật', cd: '6 lượt', cost: '100 Chakra', desc: '', effect: '220% ST Kỹ năng, 35% phong ấn đối thủ, hấp thụ 60 Chakra và hấp thụ HP 30% (tối đa 100.000).', qte: 'Sát thương +10%' }
  ],
  'HOKAGE TSUNADE': [
    { num: 1, name: 'Quái Lực Thần Quyền', cd: '3 lượt', cost: '30 Chakra', desc: 'Kiểm soát Chakra trong tay và chân tấn công đối thủ.', effect: '155% Sát thương Kỹ năng, 40% khả năng làm choáng đối thủ trong 1 lượt.' },
    { num: 2, name: 'Loạn Thân Khí Thuật', cd: '4 lượt', cost: '50 Chakra', desc: 'Chuyển Chakra thành sét phá vỡ sự cân bằng của địch.', effect: '185% ST Kỹ năng, 40% choáng 1 lượt; Tấn công cơ bản địch -10% (10 lượt); né tránh địch -1000 (3 lượt).', qte: 'Sát thương +5%' },
    { num: 3, name: 'Thông Linh·Katsuyu', cd: '5 lượt', cost: '90 Chakra', desc: 'Triệu hồi Katsuyu tấn công địch bằng axit.', effect: '210% ST Kỹ Năng. Hấp thụ 20% HP (tối đa 80.000) và 50 chakra. HP địch giảm 5% trong 3 lượt (tối đa 50.000).', qte: 'Sát thương +10%' },
    { num: 4, name: 'Sáng Tạo Tái Sinh', cd: '6 lượt', cost: '125 Chakra', desc: 'Đẩy nhanh quá trình phân chia tế bào nhằm tái sinh.', effect: 'Hồi tức thì 35% HP (tối đa 200.000); Hồi 15% HP (tối đa 75.000) và phản 10% ST (tối đa 150.000) trong 3 lượt.', qte: 'Chống đỡ +3000 trong 2 lượt.' }
  ],
  'KAZEKAGE GAARA': [
    { num: 1, name: 'Shukaku Chi Thương', cd: '3 lượt', cost: '30 Chakra', desc: 'Tập trung Chakra vào cát tạo vũ khí tối thượng.', effect: '155% Tấn công Kỹ năng. Phòng thủ Nhẫn thuật của kẻ địch -10% trong 10 lượt.' },
    { num: 2, name: 'Khiên Sa Phòng Thủ', cd: '4 lượt', cost: 'Tỷ lệ: 11%', desc: 'Kỹ năng phòng thủ tuyệt đối của Kazekage Gaara.', effect: 'Bảo vệ khỏi sát thương, phản lại 11% ST tiềm năng (tối đa 100.000), 5% choáng 2 lượt.' },
    { num: 3, name: 'Sa Mạc Ba Táng', cd: '5 lượt', cost: '80 Chakra', desc: 'Kẻ địch rơi vào khe nứt trong biển cát.', effect: '210% ST Kỹ năng. Tỉ lệ đỡ đòn của địch -1000 trong 5 lượt, 40% tỉ lệ làm choáng kẻ địch.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Sa Mạc Tầng Táng', cd: '6 lượt', cost: '125 Chakra', desc: 'Biến cát thành kim tự tháp và phong ấn đối thủ.', effect: '275% ST Kỹ năng. Tấn công 15 lần mỗi lần 9% ST (bỏ qua bị động), hấp thụ 5% HP (tối đa 20.000 mỗi lần).', qte: 'Sát thương +10%' }
  ],
  'MIZUKAGE TERUMI MEI': [
    { num: 1, name: 'Dung Độn', cd: '3 lượt', cost: '30 Chakra', desc: 'Phóng chất lỏng nhớt hòa tan mọi thứ.', effect: '155% ST Kỹ năng. Gây bỏng 2 lượt mất 5% HP (tối đa 150.000). 20% choáng 1 lượt.' },
    { num: 2, name: 'Ẩn Vụ Chi Thuật', cd: '4 lượt', cost: '50 Chakra', desc: 'Tạo sương mù dày đặc hạn chế tầm nhìn địch.', effect: '185% ST Kỹ Năng. Né tránh +1000 lượt tiếp theo, hấp thụ 50 chakra và 20% HP (tối đa 150.000).', qte: 'Sát thương +5%' },
    { num: 3, name: 'Trụ Nước', cd: '5 lượt', cost: 'Tỉ lệ: 20%', desc: 'Tạo các trụ nước xung quanh để bảo vệ.', effect: 'Né sát thương và hồi 20% HP trong 2 lượt (tối đa 100.000), Dẻo dai +10000.' },
    { num: 4, name: 'Thủy Độn·Thủy Long Đạn', cd: '6 lượt', cost: '125 Chakra', desc: 'Tấn công kẻ địch bằng nước dạng rồng.', effect: '275% ST Kỹ năng, bỏ qua đỡ đòn và né tránh, giảm 10% ST nhận vào lượt tiếp theo.', qte: 'Sát thương +10%' }
  ],
  'RAIKAGE AY': [
    { num: 1, name: 'Lôi Hào Thao Hoành', cd: '3 lượt', cost: '30 Chakra', desc: 'Tập trung Lôi vào lòng bàn tay tấn công.', effect: '155% ST Kỹ Năng. Phòng thủ Thể thuật của địch -10% trong 10 lượt.' },
    { num: 2, name: 'Lôi Đột Trửu', cd: '4 lượt', cost: '50 Chakra', desc: 'Tập trung chakra sét vào khuỷu tay tấn công.', effect: '185% ST Kỹ năng. Né tránh đối thủ -1000 (3 lượt), 30% choáng 1 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Lôi Phạt Chi Phủ', cd: '5 lượt', cost: '80 Chakra', desc: 'Tập trung Chakra sét vào chân tấn công từ trên xuống.', effect: '210% ST Kỹ năng, hấp thụ 50 Chakra, 30% gây choáng 1 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Lôi Thiết Trảm', cd: '6 lượt', cost: '125 Chakra', desc: 'Phóng Chakra tung đòn từ trên xuống.', effect: '275% ST Kỹ năng, chuỗi 5 đòn mỗi đòn 25% ST (bỏ qua bị động), hồi phục HP đối thủ -99% trong 3 lượt.', qte: 'Sát thương +10%' }
  ],
  'TSUCHIKAGE ONOKI': [
    { num: 1, name: 'Nham Quyền Thuật', cd: '3 lượt', cost: '30 Chakra', desc: 'Sử dụng nắm đấm đá.', effect: '155% ST Kỹ năng, Bạo kích +1000 trong 3 lượt, 10% choáng 1 lượt.' },
    { num: 2, name: 'Gia Trọng Nham Chi Thuật', cd: '4 lượt', cost: '50 Chakra', desc: 'Biến kẻ địch gần đó thành đá.', effect: '185% ST Kỹ năng, Tất sát +1000 trong 3 lượt, sát thương -30% trong 2 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Địa Độn·Địa Động Hạch', cd: '5 lượt', cost: '80 Chakra', desc: 'Tạo sóng đất cuốn trôi kẻ địch.', effect: '210% ST Kỹ Năng, 30% choáng. Tấn công Thể thuật địch -10% trong 5 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Trần Độn·Nguyên Tử Phân Giải', cd: '6 lượt', cost: '125 Chakra', desc: 'Phân rã kẻ địch thành nguyên tử, không thể phục hồi.', effect: '275% ST Kỹ năng, 20% câm lặng 2 lượt, giảm 20% chakra kẻ địch.', qte: 'Sát thương +10%' }
  ],

  // ==================== SSP (5) ====================
  'MINATO NAMIKAZE': [
    { num: 1, name: 'Phòng Thủ Không Thời Gian', cd: '3 lượt', cost: 'Tỷ lệ: 11%', desc: 'Dịch chuyển đến nơi khác tránh đòn tấn công.', effect: 'Bảo vệ khỏi mất HP, phản lại 10% ST và hồi lượng HP tương ứng (tối đa 100.000).' },
    { num: 2, name: 'Rasengan', cd: '4 lượt', cost: '50 Chakra', desc: 'Rasengan cỡ lớn dễ dàng xuyên thủng phòng thủ.', effect: '213% Tấn công Kỹ năng, 25% choáng 1 lượt. Chính xác +1500 trong 3 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Phi Lôi Thần Chi Thuật Lôi Đình', cd: '5 lượt', cost: '90 Chakra', desc: 'Có thể tấn công mục tiêu mọi lúc mọi nơi.', effect: '218% ST Kỹ năng, 25% choáng, bỏ qua né tránh. Né tránh mục tiêu -1500 trong 5 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Thi Quỷ Phong Trận', cd: '6 lượt', cost: '125 Chakra', desc: 'Triệu hồi Thần Chết hấp thụ linh hồn kẻ địch.', effect: '253% ST Kỹ năng, ST Kỹ năng mục tiêu -50% trong 5 lượt, 25% choáng.', qte: 'Sát thương +10%' }
  ],
  'SARUTOBI HIRUZEN': [
    { num: 1, name: 'Hỏa Long Viêm Đạn Hỏa Diễm', cd: '3 lượt', cost: '35 Chakra', desc: '', effect: '178% ST kỹ năng, 35% đốt cháy, giảm 15% HP đối thủ (tối đa 60.000) trong 3 lượt.' },
    { num: 2, name: 'Đại Lưu Bùn Lầy', cd: '4 lượt', cost: '50 Chakra', desc: '', effect: '213% ST Kỹ năng; Phòng thủ Nhẫn thuật và Tấn công Thể thuật -50% trong 3 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Như Ý Kim Cang Bổng', cd: '5 lượt', cost: '90 Chakra', desc: '', effect: '218% ST Kỹ năng, 40% choáng; Tỷ lệ Bạo kích +3000 trong 3 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Thi Quỷ Phong Trận', cd: '6 lượt', cost: '75 Chakra', desc: 'Triệu hồi thần chết nuốt chửng linh hồn.', effect: '253% STKN, Đốt 75 chakra mục tiêu. STKN mục tiêu -50% trong 5 lượt.', qte: 'Sát thương +10%' }
  ],
  'TOBIRAMA SENJU': [
    { num: 1, name: 'Thủy Long Đạn Thuật', cd: '3 lượt', cost: '30 Chakra', desc: '', effect: '209% ST đặc biệt, hồi 5% HP mỗi hành động (tối đa 50.000) trong 2 lượt, Chính xác mục tiêu -1500 trong 2 lượt.' },
    { num: 2, name: 'Hắc Ám Hành Chi Thuật', cd: '3 lượt', cost: '50 Chakra', desc: '', effect: '250% ST đặc biệt, né tránh +1000, chặn +2000 trong 2 lượt.' },
    { num: 3, name: 'Phi Lôi Thần', cd: '5 lượt', cost: '90 Chakra', desc: 'Có thể tấn công mục tiêu mọi lúc mọi nơi.', effect: '256% ST Kỹ năng, 40% choáng, bỏ qua né tránh. Né tránh mục tiêu -1000 trong 5 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Uế Thổ Tái Sinh', cd: '6 lượt', cost: '120 Chakra', desc: '', effect: '254% công kỹ năng, Chakra địch -30%, hút máu 30% (tối đa 200.000), hồi sinh 1 lần với 10% HP trong 2 lượt.', qte: 'Sát thương +10%' }
  ],
  'HASHIRAMA SENJU': [
    { num: 1, name: 'Hắc Ám Hành Chi Thuật', cd: '3 lượt', cost: '50 Chakra', desc: '', effect: '184% ST đặc biệt, né tránh +1000, chặn +2000 trong 2 lượt.' },
    { num: 2, name: 'Thụ Giới Hàng Lâm', cd: '4 lượt', cost: '80 Chakra', desc: '', effect: '218% ST Kỹ năng. Hấp thụ 20% HP (tối đa 80.000), 30% trói chân địch 1 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Ngũ Rashomon', cd: '5 lượt', cost: 'Tỉ lệ: 15%', desc: '', effect: 'Né tránh sát thương và hồi 10000 HP, Dẻo dai +2000 trong 3 lượt, 5% choáng 1 lượt.' },
    { num: 4, name: 'Tiên Đạo Uy Lực', cd: '6 lượt', cost: '150 Chakra', desc: '', effect: '277% ST đặc biệt, Bạo kích +3000, ST kỹ năng địch -50% trong 3 lượt.', qte: 'Sát thương +10%' }
  ],
  'UCHIHA OBITO': [
    { num: 1, name: 'Trảm Kích Thuật', cd: '3 lượt', cost: '40 Chakra', desc: '', effect: '178% ST kỹ năng; Hồi phục HP địch -50%, mất 10% HP mỗi lượt trong 2 lượt.' },
    { num: 2, name: 'Bạo Phong Loạn Vũ', cd: '4 lượt', cost: '55 Chakra', desc: 'Nhẫn thuật Hỏa độn Mangekyo Sharingan.', effect: '213% ST Kỹ năng, chuỗi 4 đòn mỗi đòn 30% ST, bỏ qua bị động, hút HP 10% (tối đa 50.000).', qte: 'Sát thương +5%' },
    { num: 3, name: 'Uchiha Hỏa Viêm Trận', cd: '5 lượt', cost: '80 Chakra', desc: 'Nhẫn thuật Hỏa độn của Obito.', effect: 'Kháng khống chế +1500, giảm 25% ST nhận vào, hồi 5% HP tối đa (tối đa 75.000) trong 5 lượt.' },
    { num: 4, name: 'Ngoại Đạo Ma Tượng', cd: '6 lượt', cost: '100 Chakra', desc: 'Triệu hồi Ngoại Đạo Ma Tượng tấn công bằng pháo Vĩ Thú.', effect: '275% ST Kỹ năng, giảm 50% Chakra đối thủ, 50% choáng.', qte: 'Sát thương +10%' }
  ],

  // ==================== SSS (13 đã ra mắt) ====================
  'KABUTO TIÊN NHÂN': [
    { num: 1, name: 'Tảo Lạc Chi Vũ', cd: '4 lượt', cost: '110 Chakra', desc: 'Vũ điệu nụ dương xỉ dựa trên Thi Cốt Mạch.', effect: '230% ST Kỹ Năng, chuỗi 10 đòn mỗi đòn 11% ST (bỏ qua bị động), Tấn công thường +40% trong 2 lượt.', qte: 'Chảy máu (3%) trong 3 lượt' },
    { num: 2, name: 'Uế Thổ Chuyển Sinh', cd: '4 lượt', cost: '120 Chakra', desc: 'Triệu hồi linh hồn người chết trở lại.', effect: '230% ST Kỹ năng, kích hoạt hồi sinh 1 lần sau khi chết với 10% HP trong 2 lượt.', qte: 'Bạo kích -3000 trong 3 lượt' },
    { num: 3, name: 'Tiên Pháp·Bạch Kích Chi Thuật', cd: '6 lượt', cost: '160 Chakra', desc: 'Triệu hồi con rồng trắng khổng lồ từ miệng.', effect: '310% ST Kỹ năng, 40% phong ấn kẻ địch trong 2 lượt.', qte: 'Chính xác -3000 trong 3 lượt' },
    { num: 4, name: 'Tiên Pháp·Vô Cơ Chuyển Sinh', cd: '7 lượt', cost: '180 Chakra', desc: 'Tiên thuật: Chuyển sinh vô cơ.', effect: 'Hồi tức thì 10% HP, mỗi vòng hồi 10% HP tối đa trong 3 lượt.', qte: 'Phản đòn 30% trong 3 lượt.' }
  ],
  'MADARA': [
    { num: 1, name: 'Hỏa Độn·Hào Hỏa Diệt Khước', cd: '4 lượt', cost: '110 Chakra', desc: 'Thở ra bức tường lửa khổng lồ.', effect: '230% ST Kỹ năng, gây bỏng mất 5% HP mỗi lượt trong 3 lượt.' },
    { num: 2, name: 'Thiên Ngại Chấn Tinh', cd: '4 lượt', cost: '140 Chakra', desc: 'Dùng Susanoo triệu hồi thiên thạch giáng xuống địch.', effect: '230% ST Kỹ năng, tấn công 3 lần mỗi lần 35% ST, 50% choáng 1 lượt.' },
    { num: 3, name: 'Hỏa Độn·Hào Hỏa Cầu Chi Thuật', cd: '5 lượt', cost: '130 Chakra', desc: 'Hỏa Độn: Thuật Cầu Lửa Khổng Lồ.', effect: '230% ST Kỹ năng, Bạo kích +2000, Tấn công Thường +40% trong 2 lượt.' },
    { num: 4, name: 'Luân Mộ·Biên Ngục', cd: '6 lượt', cost: '150 Chakra', desc: 'Tạo bóng vô hình trong thế giới Luân Mộ.', effect: '230% ST Kỹ năng, tấn công 10 lần mỗi đòn 11% ST, Kháng -2000 (2 lượt), chakra địch -30%.', qte: 'Bạo kích -10000 trong 3 lượt' }
  ],
  'OBITO THẬP VĨ': [
    { num: 1, name: 'Tượng Gedo', cd: '3 lượt', cost: '60 Chakra', desc: 'Triệu hồi Ngoại Đạo Ma Tượng tấn công bằng Vĩ Thú Pháo.', effect: '175% ST Kỹ năng. Giảm 20% Chakra đối thủ, 20% choáng.' },
    { num: 2, name: 'Thiên Luân Hồi Sinh', cd: '4 lượt', cost: '90 Chakra', desc: 'Hồi sinh anh hùng đã ngã xuống bằng lượng lớn Chakra.', effect: '205% ST Kỹ năng, Phòng hệ phái địch -10% trong 10 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Âm Dương Thuẫn', cd: '5 lượt', cost: '120 Chakra', desc: 'Bỏ qua hiệu ứng của bất kỳ nhẫn thuật nào.', effect: 'Hồi 20% máu (tối đa 30.000), sát thương nhận vào -30% trong 4 lượt.', qte: 'Chống đỡ +2000 trong 2 lượt.' },
    { num: 4, name: 'Hắc Huyết Tế Đàn', cd: '6 lượt', cost: '160 Chakra', desc: 'Giáng xuống kẻ địch trận mưa thiên thạch.', effect: '285% ST Đặc biệt, Bạo kích +2000, né tránh +1000 trong 3 lượt.', qte: 'Sát thương +10%' }
  ],
  'FUU JINCHURIKI THẤT VĨ': [
    { num: 1, name: 'Bí Thuật·Lân Phấn Ẩn Thân no Jutsu', cd: '4 lượt', cost: '110 Chakra', desc: '', effect: '200% Tấn công Nhẫn thuật, 30% tỷ lệ làm tê liệt địch.' },
    { num: 2, name: 'Ký Hoại Trùng Thực', cd: '6 lượt', cost: '180 Chakra', desc: '', effect: '200% ST kỹ năng. Tấn công 8 lần mỗi lần 13% ST, gây chảy máu mất 5% HP (tối đa 150.000) mỗi lượt trong 5 lượt.' },
    { num: 3, name: 'Shōhō', cd: '5 lượt', cost: '160 Chakra', desc: '', effect: '220% ST Kỹ Năng. 30% phong ấn kẻ địch, hấp thụ 33% Chakra kẻ địch.', qte: 'Sát thương +5%' },
    { num: 4, name: 'Liên Tục Kích', cd: '5 lượt', cost: '140 Chakra', desc: '', effect: '210% ST kỹ năng. Tấn công 10 lần mỗi lần 11% ST, 30% choáng, Tấn công thường +40% trong 3 lượt.', qte: 'Sát thương +10%' }
  ],
  'GAARA JINCHURIKI NHẤT VĨ': [
    { num: 1, name: 'Khiên Sa Phòng Thủ', cd: '4 lượt', cost: 'Tỷ lệ: 10%', desc: 'Kỹ năng phòng thủ tuyệt đối của Gaara.', effect: 'Bảo vệ khỏi ST. Phản 30% ST tiềm năng (tối đa 200.000), giáp cát (-30% ST trong 2 lượt). Bạo kích tiếp theo +100%.' },
    { num: 2, name: 'Sa Mạc Ba Táng', cd: '4 lượt', cost: '90 Chakra', desc: 'Kẻ địch rơi vào khe nứt trong biển cát.', effect: '210% ST Kỹ năng. Đỡ đòn địch -1000 (3 lượt), 30% choáng.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Cát Lưu', cd: '5 lượt', cost: '125 Chakra', desc: 'Hướng dòng cát làm mù và mất phương hướng.', effect: '200% ST Kỹ năng. 7 đòn mỗi đòn 15% ST (bỏ qua bị động). Phòng thủ Nhẫn thuật -30% (3 lượt), 25% câm lặng 2 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Đạn Cát', cd: '6 lượt', cost: '180 Chakra', desc: 'Shukaku nén cát thành đạn phóng xuyên kẻ địch.', effect: '300% ST Kỹ năng. 10 đòn mỗi đòn 12% ST (bỏ qua bị động). Hấp thụ 6% HP (tối đa 25.000/lần), chảy máu 5% HP (tối đa 50.000) trong 3 lượt.', qte: 'Sát thương +10%' }
  ],
  'HAN JINCHURIKI NGŨ VĨ': [
    { num: 1, name: 'Chưng Khí Hào Pháo', cd: '2 lượt', cost: '100 Chakra', desc: '', effect: '200% Sát thương Kỹ năng. Hút 30 Chakra của kẻ địch.' },
    { num: 2, name: 'Chưng Khí Chi Thủ', cd: '3 lượt', cost: '100 Chakra', desc: '', effect: '200% ST Kỹ năng. Tấn công 8 lần mỗi lần 13% ST. Chuyển 20% ST thành HP (tối đa 50.000 mỗi đòn).' },
    { num: 3, name: 'Kích Bộc', cd: '6 lượt', cost: '200 Chakra', desc: '', effect: '270% ST kỹ năng. Tấn công 6 lần mỗi lần 17% ST, 40% choáng 1 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Chưng Khí Chi Vụ', cd: '5 lượt', cost: '100 Chakra', desc: '', effect: '150% ST Kỹ Năng. Giảm 2000 Bạo kích địch, hồi HP 75%. 50% giảm 3000 chính xác trong 3 lượt.', qte: 'Sát thương +5%' }
  ],
  'KILLER BEE JINCHURIKI BÁT VĨ': [
    { num: 1, name: 'Lôi Độn·Lariat', cd: '6 lượt', cost: '150 Chakra', desc: '', effect: '270% Tấn công Nhẫn thuật. 35% tỷ lệ làm tê liệt địch trong 2 lượt.' },
    { num: 2, name: 'Thiết Đầu Công', cd: '5 lượt', cost: '170 Chakra', desc: '', effect: '270% ST kỹ năng. Thiêu đốt địch 10% HP (tối đa 200.000) mỗi lượt trong 2 lượt.' },
    { num: 3, name: 'Cự Ngưu Chi Lực', cd: '4 lượt', cost: '170 Chakra', desc: '', effect: '270% ST kỹ năng. 25% tỉ lệ gây câm lặng trong 2 lượt.', qte: 'Sát thương +5%' },
    { num: 4, name: 'Liên Tục Vĩ Thú Ngọc', cd: '7 lượt', cost: '200 Chakra', desc: '', effect: '330% ST Kỹ năng. Tấn công 20 lần mỗi đòn 6% ST. 80% giảm Phòng thủ địch 50% trong 3 lượt.', qte: 'Sát thương +10%' }
  ],
  'MADARA LỤC ĐẠO': [
    { num: 1, name: 'Thần Chỉ Bộc Bố', cd: '4 lượt', cost: '120 Chakra', desc: 'Tạo khu rừng khổng lồ với hoa độc.', effect: '200% ST Kỹ năng, 20% trói chân 1 lượt. 50% đầu độc gây 10% HP (tối đa 75.000) mỗi lượt trong 3 lượt.' },
    { num: 2, name: 'Thiên Ngại Chấn Tinh', cd: '5 lượt', cost: '140 Chakra', desc: 'Dùng Susanoo triệu hồi thiên thạch.', effect: '230% ST Kỹ năng, tấn công 3 lần mỗi lần 35% ST, 40% choáng 1 lượt.' },
    { num: 3, name: 'Luân Mộ·Biên Ngục', cd: '6 lượt', cost: '160 Chakra', desc: 'Tạo cái bóng trong thế giới Rinbo.', effect: '230% ST Kỹ năng, tấn công địch 7 lần mỗi lần 15% ST.', qte: 'Kháng -3000 trong 3 lượt' },
    { num: 4, name: 'Tsukuyomi Vĩnh Cửu', cd: '7 lượt', cost: '200 Chakra', desc: 'Ảo thuật nô dịch nạn nhân trong giấc ngủ.', effect: '300% ST Kỹ năng, hồi 15% HP và 50 Chakra mỗi lượt (2 lượt), lượt tiếp theo sát thương +50%.', qte: 'Có thể tiêu diệt địch ngay lập tức.' }
  ],
  'NARUTO JINCHURIKI CỬU VĨ': [
    { num: 1, name: 'Đại Ngọc La Toàn Hoàn', cd: '4 lượt', cost: '150 Chakra', desc: 'Tạo Rasengan khổng lồ dạng Cửu Vĩ.', effect: '200% ST Kỹ năng, chuỗi 4 đòn mỗi đòn 26% ST (bỏ qua bị động), 25% choáng 1 lượt.' },
    { num: 2, name: 'Tia Sáng Kurama', cd: '5 lượt', cost: '200 Chakra', desc: 'Tạo luồng Chakra lửa như tia sáng tấn công.', effect: '250% ST Kỹ Năng, chuỗi 6 đòn mỗi đòn 17% ST (bỏ qua bị động), hấp thụ 20% Chakra địch.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Shuriken Dung Nham', cd: '6 lượt', cost: '250 Chakra', desc: 'Nhẫn thuật chặt đổ Thần Thụ.', effect: '300% ST Kỹ năng, chuỗi 8 đòn mỗi đòn 13% ST (bỏ qua bị động), ST lượt sau +30%. Thiêu đốt 8% HP (tối đa 150.000) trong 3 lượt.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Bom Vĩ Thú', cd: '7 lượt', cost: '300 Chakra', desc: 'Vĩ Thú Ngọc với sức hủy diệt kinh hoàng.', effect: '240% ST Kỹ năng, Bạo kích -10000, 30% giảm Tấn công & Phòng thủ Vật lý địch 50% (5 lượt), 10% câm lặng 2 lượt.', qte: 'Có thể tiêu diệt kẻ địch ngay lập tức.' }
  ],
  'ROSHI JINCHURIKI TỨ VĨ': [
    { num: 1, name: 'Dung Độn: Chước Nham Lưu Ngạn no Jutsu', cd: '6 lượt', cost: '150 Chakra', desc: '', effect: '270% ST Kỹ năng. Tấn công 7 lần mỗi lần 15% ST. Thiêu đốt mất 6% HP (tối đa 150.000) trong 2 lượt.' },
    { num: 2, name: 'Dung Độn·Nham Nham Đạn', cd: '4 lượt', cost: '110 Chakra', desc: '', effect: '200% ST Kỹ năng. Tấn công 8 lần mỗi đòn 13% ST. Thiêu đốt 6% HP (tối đa 150.000), né tránh -2000 trong 2 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Dung Độn·Hoa Quả Sơn', cd: '8 lượt', cost: '180 Chakra', desc: '', effect: '270% ST Kỹ năng. Thiêu đốt 6% HP (tối đa 150.000) trong 2 lượt. 30% choáng 2 lượt.', qte: 'Sát thương nhận vào -25%, 4 lượt' },
    { num: 4, name: 'Liên Tục Vĩ Thú Ngọc', cd: '5 lượt', cost: '160 Chakra', desc: '', effect: '270% STKN. 30% giảm Phòng thủ địch 50%, phản 15% ST nhận vào trong 2 vòng.', qte: 'Sát thương +10%' }
  ],
  'UTAKATA JINCHURIKI LỤC VĨ': [
    { num: 1, name: 'Thủy Độn: Hōmatsu Jutsu', cd: '3 lượt', cost: '120 Chakra', desc: '', effect: '200% ST kỹ năng. Tấn công 6 lần mỗi lần 18% ST. Sát thương lượt tiếp theo +35%.' },
    { num: 2, name: 'Thủy Độn: Tsutsumi', cd: '4 lượt', cost: '180 Chakra', desc: '', effect: '200% ST kỹ năng. 40% tỷ lệ trói chân kẻ địch trong 2 lượt.', qte: 'Sát thương +5%' },
    { num: 3, name: 'Shabondama', cd: '5 lượt', cost: '150 Chakra', desc: '', effect: '200% ST Kỹ năng. Kẻ địch mất 30 Chakra mỗi lượt trong 3 lượt. Chính xác +2000.', qte: 'Sát thương +10%' },
    { num: 4, name: 'Yoko Bijuu', cd: '8 lượt', cost: '0 Chakra', desc: '', effect: 'Hồi phục 40 chakra mỗi lượt, P.Thủ Thường +20%, Tấn công Thường +20% trong 4 lượt.', qte: 'P.Thủ Đặc Biệt +20000 trong 2 lượt' }
  ],
  'YAGURA JINCHURIKI TAM VĨ': [
    { num: 1, name: 'Thủy Độn·Thủy Kính Chi Thuật no Jutsu', cd: '3 lượt', cost: '80 Chakra', desc: '', effect: 'Hồi 15% HP (tối đa 150.000). Tăng 30% sát thương kỹ năng bản thân trong 3 vòng.' },
    { num: 2, name: 'San Hô Chưởng', cd: '4 lượt', cost: '90 Chakra', desc: '', effect: '200% ST Kỹ năng. Tấn công 8 lần mỗi lần 13% ST. Gây bỏng mất 7% HP (tối đa 150.000) trong 3 lượt.' },
    { num: 3, name: 'Thủy Độn·Đại Bộc Bố Chi Thuật Jutsu', cd: '5 lượt', cost: '120 Chakra', desc: '', effect: '270% ST Kỹ năng. Tấn công kẻ địch 15 lần, mỗi lần gây 8% sát thương.', qte: 'Sát thương +5%' },
    { num: 4, name: 'Vĩ Thú Ngọc', cd: '5 lượt', cost: '150 Chakra', desc: '', effect: '270% ST kỹ năng. Tăng Phòng thủ cơ bản 30% trong 3 vòng.', qte: 'Sát thương +10%' }
  ],
  'YUGITO JINCHURIKI NHỊ VĨ': [
    { num: 1, name: 'Nhị Vĩ Yêu Miêu', cd: '3 lượt', cost: '80 Chakra', desc: '', effect: '210% ST Kỹ năng. Tấn công 5 lần mỗi lần 22% ST, tăng chính xác 1100 trong 3 vòng.' },
    { num: 2, name: 'Miêu Trảo', cd: '4 lượt', cost: '90 Chakra', desc: '', effect: '220% ST Kỹ năng. Tấn công 5 lần mỗi lần 23% ST, chảy máu 5% HP (tối đa 100.000) trong 2 vòng.' },
    { num: 3, name: 'Miêu Trảo', cd: '5 lượt', cost: '120 Chakra', desc: '', effect: '270% ST Kỹ năng. Tấn công 8 lần mỗi đòn 15% ST, giảm né tránh địch 1000 trong 2 vòng.', qte: 'Sát thương +5%' },
    { num: 4, name: 'Yêu Miêu Chi Hỏa', cd: '6 lượt', cost: '150 Chakra', desc: '', effect: '300% ST Kỹ năng. Giảm Công hệ phái 30% và Phòng hệ phái 20% trong 2 lượt. 25% choáng.', qte: 'Sát thương +10%' }
  ]
};
