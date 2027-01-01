(() => {
  'use strict';

  const SS_KEY = 'naruto_wiki_chatbot_v1';
  const OPEN_KEY = 'naruto_wiki_chatbot_open_v1';

  const SUGGESTIONS = [
    'Tân thủ chơi hệ gì, đội hình nào?',
    'Cấm thuật dùng combo nào?',
    'Kiếm bạc ở đâu?',
    'Cày level nhanh thế nào?',
    'Nên mua gói nạp nào?',
    'Thần khí ưu tiên món nào?'
  ];

  const SYNONYMS = {
    kk: 'huyet ke kenkei',
    dame: 'sat thuong dps',
    dmg: 'sat thuong dps',
    cc: 'choang khong che',
    tk: 'tuyet ky that kiem',
    lv: 'level cap exp',
    lvl: 'level cap exp',
    level: 'lv cap exp',
    cap: 'level lv exp',
    exp: 'kinh nghiem level cap',
    tien: 'bac vang',
    bac: 'tien meo than tai thuyen kho bau',
    jin9: 'cuu vi jin9',
    jin1: 'nhat vi gaara jin1',
    jin6: 'luc vi jin6',
    d4: 'minato de tu d4',
    d1: 'hashirama de nhat de 1 d1',
    d2: 'tobirama tobirara de nhi de 2 d2',
    d3: 'hiruzen de tam de 3 d3',
    nhat: 'hashirama de nhat',
    nhi: 'tobirama de nhi',
    tam: 'hiruzen de tam',
    tu: 'minato de tu',
    hanzo: 'hanzo boss manda',
    code: 'donate giftcode nap xeng',
    pet: 'linh thu pet susanoo',
    susanoo: 'pet thong linh thu indra itachi',
    shop: 'shop dau truong luc dao',
    duo: 'ghep cap tinh build cap dong hanh',
    kinjutsu: 'cam thuat cuon phong an o 3',
    main: 'main he the ao nhan tan thu',
    nap: 'nap vip goi 799 599 ngoc bao'
  };

  function canonicalizeIntentQuery(qNorm) {
    return qNorm
      .replace(/\b(lvl|lv|level|cap do|cap)\b/g, 'level')
      .replace(/\b(kinh nghiem)\b/g, 'exp')
      .replace(/\b(dkn|diem ki nang)\b/g, 'diem ky nang')
      .replace(/\b(dbt)\b/g, 'diem bien than')
      .replace(/\b(ttld)\b/g, 'tinh tuy luc dao')
      .replace(/\b(ttvt)\b/g, 'tinh tuy vi thu')
      .replace(/\b(dv)\b/g, 'danh vong')
      .replace(/\b(lk)\b/g, 'le kim')
      .replace(/\b(dh|tuong)\b/g, 'dong hanh')
      .replace(/\b(ren|duc|ep|che|up)\b/g, 'nang')
      .replace(/\b(trang bi|gear)\b/g, 'trang bi')
      .replace(/\b(ngoc)\b/g, 'da quy')
      .replace(/\b(giam sat thuong|giam st)\b/g, 'giam st nhan')
      .replace(/\b(san|lay|thieu|het|tim|rot|roi)\b/g, 'kiem')
      .replace(/\b(le|toc hanh|mau le)\b/g, 'nhanh')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function bigrams(str) {
    const s = String(str || '');
    const out = [];
    for (let i = 0; i < s.length - 1; i++) out.push(s.slice(i, i + 2));
    return out;
  }

  function fuzzyWordMatch(a, b) {
    if (a === b) return 1;
    if (a.length < 3 || b.length < 3) return 0;
    if (a.includes(b) || b.includes(a)) return 0.85;
    const ba = bigrams(a);
    const bb = bigrams(b);
    if (!ba.length || !bb.length) return 0;
    const map = new Map();
    for (const x of ba) map.set(x, (map.get(x) || 0) + 1);
    let hits = 0;
    for (const x of bb) {
      const c = map.get(x) || 0;
      if (c > 0) { hits++; map.set(x, c - 1); }
    }
    const sim = (2 * hits) / (ba.length + bb.length);
    return sim >= 0.72 ? sim : 0;
  }

  const STOP_WORDS = new Set([
    'la', 'gi', 'nao', 'sao', 'the', 'kieu', 'o', 'dau', 'cho', 'hoi', 've', 'co', 'khong',
    'duoc', 'can', 'nen', 'muon', 'lam', 'cach', 'voi', 'va', 'hay', 'hoac', 'nhu', 'nay',
    'kia', 'minh', 'toi', 'ban', 'ae', 'anh', 'em', 'nha', 'nhe', 'a', 'ah', 'uh', 'voi',
    'thi', 'ma', 'de', 'khi', 'tu', 'den', 'trong', 'ngoai', 'truoc', 'sau', 'bi', 'ai'
  ]);

  function findBestFaqSemantic(qNorm, qIntent) {
    const qTokens = [...new Set(
      `${qNorm} ${qIntent}`.split(' ').filter(t => (t.length >= 2 || /\d/.test(t)) && !STOP_WORDS.has(t))
    )];
    if (!qTokens.length) return null;

    let bestFaq = null;
    let bestScore = 0;
    let secondScore = 0;
    for (let idx = 1; idx < QUICK_FAQS.length; idx++) {
      const faq = QUICK_FAQS[idx];
      if (faq.isJoke) continue;
      if (!faq._vocab) {
        const rawText = `${faq.text} ${(faq.links || []).map(l => l.label).join(' ')}`;
        const words = norm(rawText).split(' ').filter(w => (w.length >= 2 || /\d/.test(w)) && !STOP_WORDS.has(w));
        faq._normText = norm(rawText);
        faq._words = [...new Set(words)];
      }
      let score = 0;
      let matchedDistinct = 0;
      for (const qt of qTokens) {
        if (faq._normText.includes(qt)) {
          score += qt.length >= 4 ? 5 : 3;
          matchedDistinct++;
          continue;
        }
        let bestSim = 0;
        for (const fw of faq._words) {
          const sim = fuzzyWordMatch(qt, fw);
          if (sim > bestSim) bestSim = sim;
        }
        if (bestSim > 0) {
          score += bestSim * 3.5;
          matchedDistinct++;
        }
      }
      if (matchedDistinct >= 2 && score > bestScore) {
        secondScore = bestScore;
        bestScore = score;
        bestFaq = faq;
      } else if (matchedDistinct >= 2 && score > secondScore) {
        secondScore = score;
      }
    }
    return (bestScore >= 14 && (bestScore - secondScore) >= 3) ? bestFaq : null;
  }

  function norm(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isWikiPage() {
    const p = window.location.pathname.toLowerCase();
    return p.endsWith('/') || p.endsWith('/index.html') || p === 'index.html';
  }

  function isQuestsPage() {
    return window.location.pathname.toLowerCase().includes('quests.html');
  }

  function wikiHref(pageId) {
    return isWikiPage() ? `#page-${encodeURIComponent(pageId)}` : `index.html#page-${encodeURIComponent(pageId)}`;
  }

  function questHref(questId) {
    return isQuestsPage() ? `#quest-${encodeURIComponent(questId)}` : `quests.html#quest-${encodeURIComponent(questId)}`;
  }

  function expandTokens(qNorm) {
    const raw = qNorm.split(' ').filter(t => t.length >= 2 || /\d/.test(t));
    const set = new Set(raw);
    for (const t of raw) {
      if (SYNONYMS[t]) {
        SYNONYMS[t].split(' ').forEach(s => set.add(s));
      }
    }
    return [...set];
  }

  function bestSnippet(text, tokens) {
    const lines = String(text || '')
      .split(/\n+/)
      .map(l => l.replace(/\s+/g, ' ').trim())
      .filter(l => l.length >= 18 && l.length <= 260);
    let best = '';
    let bestScore = 0;
    for (const line of lines) {
      const ln = norm(line);
      let s = 0;
      for (const tok of tokens) {
        if (ln.includes(tok)) s += tok.length >= 4 ? 3 : 2;
      }
      if (s > bestScore) {
        bestScore = s;
        best = line;
      }
    }
    if (!best && lines.length) best = lines[0];
    if (best.length > 180) best = best.slice(0, 177) + '…';
    return best;
  }

  const QUICK_FAQS = [
    {
      re: /^(hi|hello|chao|xin chao|hey|alo|giup|help)\b/,
      text: 'Xin chào! Mình là trợ lý tra cứu **Naruto Wiki** (chạy trực tiếp trên trình duyệt, không cần API key).\n\nBạn có thể hỏi về **build đồng hành**, **Thất Kiếm**, **đá quý**, **Huyết kế (KK)**, **giftcode/code**, phân tích tướng (**Jin9, Jin1, D4, Jin6, Hanzo, Hidan, Hebi Sasuke**), hoặc **tên/mã nhiệm vụ**!',
      links: [
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') },
        { label: '🛠️ Duo Builder', href: wikiHref('p40b') },
        { label: '📜 103 Nhiệm vụ', href: 'quests.html' }
      ]
    },
    {
      re: /(rate nap|ti le nap|ty le nap|bang gia nap|gia nap|bang nap|quy doi ryo|\bryo\b|nap game|nap the|nap xeng|\brate\b)/,
      text: '💎 **Bảng giá & Tỉ lệ nạp mới (quy đổi Ryō → Ngọc Bảo):**\n• **1.000 NB (10 Ryō):** 100.000đ\n• **5.000 NB (50 Ryō):** 490.000đ (-2%)\n• **10.000 NB (100 Ryō):** 960.000đ (-4%)\n• **20.000 NB (200 Ryō):** 1.900.000đ (-5%)\n• **50.000 NB (500 Ryō):** 4.500.000đ (-10%)\n\nXem chi tiết các mốc trong ảnh bên dưới (bấm vào ảnh để phóng to):',
      imgs: [{ src: 'images/wiki/donate/bang-gia-nap.webp', alt: 'Bảng giá quy đổi Ryō ra Ngọc Bảo' }],
      links: [
        { label: '🌐 Cổng nạp chính thức', href: 'https://forum.naruto-konoha.online/vi' },
        { label: '🎁 Mở trang DONATE (code)', href: wikiHref('p4') }
      ]
    },
    {
      re: /(giftcode|nhap code|\bcode\b|donate)/,
      text: '🎁 **Danh sách Giftcode hiện có** (qua chỗ Kakashi để nhập):\n`HYUGA`, `TSUNADE`, `TRI-AN-PLAYER`, `MINIUPDATE`, `NHATBUOITRUA`, `DENBU`, `CHAOBUOISANG`, `BETATEST`.\n\nMở trang **DONATE (code)** để bấm Copy nhanh và tick mã đã nhập nhé!',
      imgs: [{ src: 'images/wiki/tan-thu/19-lv39-lang-la-giftcode.png', alt: 'Thanh Giftcode → Đổi mã' }],
      links: [
        { label: '🎁 Mở DONATE (code)', href: wikiHref('p4') }
      ]
    },
    {
      re: /(duo|ghep cap|tuong thich|preset|tinh build)/,
      text: 'Để **tính tài nguyên nâng bậc, Huyết kế & gợi ý Đồng hành 2 hợp Thiên phú**, bạn dùng công cụ **Duo Builder** nhé! Có hỗ trợ lưu preset đội hình và copy link chia sẻ.',
      imgs: [{ src: 'images/wiki/kenkei/img-00.webp', alt: 'Huyết Kế & Ghép cặp' }],
      links: [
        { label: '🛠️ Mở Duo Builder', href: wikiHref('p40b') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') }
      ]
    },
    {
      re: /(that kiem|lvl 100|lv 100|nuibari|hiramekarei|kabutowari|shibuki|kiba|samehada)/,
      text: 'Ở **Lv 100**, mỗi đồng hành có thể dùng 1 trong **7 thanh Thất Kiếm** tùy tình huống (Nuibari one-hit, Hiramekarei dame ổn định, Kabutowari phá bị động, Shibuki đánh trước & né hiệp 1, Kiba chính xác…). Xem chi tiết tại đây:',
      imgs: [{ src: 'images/wiki/shop-lvl-100/img-00.webp', alt: 'Thất Kiếm Lv.100' }],
      links: [
        { label: '🗡️ SHOP LVL 100 (Thất Kiếm)', href: wikiHref('p32') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') }
      ]
    },
    {
      re: /(build dong hanh|mix do|gama|manda|katsuyu|set do)|(^(?!.*tinh tuy).*luc dao)/,
      text: 'Tóm tắt nhanh **Trang bị Lục Đạo** (đeo 1 món là kích hiệu ứng):\n• **Lv 50:** Gama (+15% ST kỹ năng), Manda (rút 2% máu hiện tại — hợp boss), Katsuyu (+15% ST chí mạng).\n• **Lv 90:** Thể 9x (+15% choáng), Nhẫn 9x (+15% ST gây ra), Ảo 9x (hút máu theo liên kích).\n• **Lv 100:** 7 thanh Thất Kiếm.\n\n*⚠️ Lưu ý: Gợi ý build chỉ mang tính tham khảo, tùy đội hình & đối thủ để điều chỉnh.*',
      imgs: [{ src: 'images/wiki/build-dong-hanh/img-00.webp', alt: 'Build Đồng Hành' }],
      links: [
        { label: '⚔️ Mở Build Đồng hành', href: wikiHref('p40') },
        { label: '🗡️ Thất Kiếm (Lv 100)', href: wikiHref('p32') }
      ]
    },
    {
      re: /((kiem|cay|farm|lay|thieu|can|het|lam sao|o dau|muon co).*(ngoc bao|\bnb\b))|(\bnb o dau\b)|(ngoc bao o dau)/,
      text: '💎 **Cách kiếm Ngọc Bảo (NB):** Cách duy nhất để có Ngọc Bảo là **Donate (nạp game)** nha, không có cách farm miễn phí như Lễ Kim (LK). Xem thông tin nạp & bảng VIP tại trang **DONATE (code)**.',
      imgs: [{ src: 'images/wiki/donate/img-00.webp', alt: 'Donate & Bảng VIP' }],
      links: [
        { label: '🎁 Mở DONATE (code)', href: wikiHref('p4') }
      ]
    },
    {
      re: /((kiem|cay|farm|lay|thieu|can|het|lam sao|o dau).*(\bbac\b|\btien\b))|(\bbac o dau\b)|(\btien o dau\b)/,
      text: '💰 **Cách kiếm Bạc nhanh mỗi ngày:**\n• **Mèo thần tài / Mèo may mắn** (Lv.18+): quay 2 → 200 lượt/ngày theo VIP — nguồn thu Bạc lớn nhất.\n• **Đi Thuyền kho báu** (Lv.40+): đi giờ vàng **x3** (`15:00–16:00` & `21:00–22:00`), Vàng đi route 4, Tím đi route 5.\n• **Nông trại** (Lv.13+): trồng cây 8h thu 5 quả = `2.500 Bạc + 2 Linh thú quả`/ô (tối đa 12 ô).\n• **Gói Shop Sự Kiện:** **Gói Hyuga (`500 NB`)** có tỷ lệ ra **Bạc ×10.000.000 (`10tr`)**.\n• **Hoạt động khác:** Chiến dịch, Phó bản cốt truyện, Quà trực tuyến (9 mốc/ngày), Boss Bang hội, Đại chiến Làng Lá, bán đồ/thẻ đồng hành thừa.',
      imgs: [{ src: 'images/wiki/how-to-cay/img-00.webp', alt: 'How to Cày & Kiếm Bạc' }],
      links: [
        { label: '🌾 Xem How to Cày', href: wikiHref('p12') },
        { label: '⏰ Lịch Giờ Vàng', href: wikiHref('p11') }
      ]
    },
    {
      re: /((kiem|cay|farm|lay|thieu|can|het|lam sao|o dau).*(diem ky nang|bi thuat))|(diem ky nang)/,
      text: '📘 **Cách kiếm Điểm Kỹ Năng / Bí Thuật:**\n• **Hoang mạc Lục Đạo** (`10:00, 13:00, 16:00, 22:00`): nhặt ngọc xanh trên map & farm quái/boss Shukaku.\n• **Nhẫn Giới Đại Chiến** (Lv.60+): chiếm mỏ quái cho rất nhiều Điểm kỹ năng & Quyển nâng cấp (giờ vàng **x5**: `10–12h, 15–17h`; **x8**: `20–22h`).\n• **Tháp Thất Lạc** (Lv.50+, mỗi tầng +50 Bí kỹ), **Boss Bang hội** (`19:00–20:30`), **Đại chiến Bang hội** (`00:15–00:45`), **Uchiha Phản Tộc** (`12:00, 18:30`).\n• **Quà & Shop:** Quà trực tuyến (9 mốc/ngày), Bí cảnh Lục Đạo (`+1.000`), Quà VIP 1 (`+10.000`).',
      imgs: [{ src: 'images/wiki/tan-thu/14-lv31-pb-cot-truyen.png', alt: 'Phó bản & Bí thuật' }],
      links: [
        { label: '🌾 Xem How to Cày', href: wikiHref('p12') },
        { label: '🧬 Tính Huyết kế (KK)', href: wikiHref('p40b') }
      ]
    },
    {
      re: /((kiem|cay|farm|lay|thieu|can|o dau).*(bien than|mat na))|(diem bien than|bien than o dau|mat na bien than|the bien than)/,
      text: '🎭 **Cách kiếm Điểm Biến Thân & Mặt Nạ Biến Thân:**\n• **Phó bản Tinh Anh / Ải Biến Thân** (Lv.24+, 11 chương, reset mỗi ngày): nguồn cày chính — nhớ cắn Buff EXP xanh + vàng khi quét.\n• **Hoang mạc Lục Đạo** (`10:00, 13:00, 16:00, 22:00`): hạ boss chung **Shukaku** & farm quái.\n• **Đấu liên máy chủ** (Lv.50+), **Gói Trăng non (`799 Chuông`)** (+10.000 điểm) & **Gói biến hình A / S / SS** trong `Shop Nguyên liệu` (`250k / 500k / 2M Bạc`).\n• **Mặt nạ biến thân** (đổi 42 Thẻ biến thân): rơi khi hạ thủ lĩnh **Akatsuki**, mua ở `Shop Sự Kiện`, **Gói Trăng non (`599 Chuông`)** (`×20`), hoặc **Gói Hyuga (`500 NB`)** (`×20`).',
      imgs: [
        { src: 'images/wiki/tan-thu/10-lv26-bien-than.png', alt: 'Biến Thân (Lv.26)' },
        { src: 'images/wiki/tan-thu/16-lv35-pb-tinh-anh-konohamaru.png', alt: 'Phó Bản Tinh Anh' }
      ],
      links: [
        { label: '🎭 Xem Biến Thân & Ashikase', href: wikiHref('p20') },
        { label: '🌾 Xem How to Cày', href: wikiHref('p12') }
      ]
    },
    {
      re: /((kiem|cay|farm|lay|thieu|can|o dau).*danh vong)|(danh vong|uy tin)/,
      text: '🏅 **Cách kiếm Danh Vọng nhanh:**\n• **Đấu trường** (Lv.22+): tối đa **36.000 DV/ngày**, hạ hết 6 đối thủ thưởng thêm **+3.000 DV**, Hạng 1 ngày nhận **120.000 DV**.\n• **Thuyền kho báu** (Lv.40+): đi giờ vàng **x3** (`15:00–16:00` & `21:00–22:00`, Vàng route 4, Tím route 5).\n• **Boss & Chiến trường:** Boss Akatsuki, Hoang mạc Lục Đạo, Uchiha Phản Tộc (`12:00, 18:30`), Đại chiến Làng Lá (`01:00, 14:00, 17:00`), Boss Bang hội (`19:00–20:30`).\n• **Mẹo:** Đừng tiêu Danh vọng phung phí ở sv mới trước mốc Lv.80–100 vì nâng bậc SS/SSS cần cực nhiều DV!',
      imgs: [{ src: 'images/wiki/dau-truong/img-00.webp', alt: 'Đấu Trường & Danh Vọng' }],
      links: [
        { label: '🌾 Xem How to Cày', href: wikiHref('p12') },
        { label: '⏰ Lịch Giờ Vàng', href: wikiHref('p11') }
      ]
    },
    {
      re: /(cuu beo|di cuu|choi cuu|su kien cuu|\bcuu\b.*(50|100|le kim|qcm))/,
      text: '🐑 **Hướng dẫn chơi Sự kiện Cừu Béo (mở sau 30 ngày ra SV mới):**\n• **Mẹo tránh tốn ×2 Lễ Kim:** Trước khi vào chơi hãy **chat Thế Giới** báo mình đang chơi Cừu, tránh 2 người chơi cùng lúc làm tốn Lễ Kim gấp đôi!\n• **Ít Lễ Kim (cày chay):** Chỉ nên đi **Cừu 50 (3 lần/ngày)** — tốn tầm `300–400 LK/3 lần`, **không đi Cừu 100**.\n• **Dư Lễ Kim / Cày QCM:** Đi **Cừu 100 liên trảm ×3** để nhận ~**14.000 QCM/ngày** + nhiều Điểm chiêu mộ & EXP. Nhớ cắn **Buff Vàng (+50% EXP)** trước khi nhận quà EXP từ Cừu!',
      imgs: [{ src: 'images/wiki/tips/img-00.webp', alt: 'Tips Sự kiện Cừu Béo' }],
      links: [
        { label: '💡 Xem Tips Chơi Game', href: wikiHref('p11') },
        { label: '🗺️ Lộ Trình Theo Mốc Level', href: wikiHref('p10b') }
      ]
    },
    {
      re: /((kiem|cay|farm|lay|thieu|can|mua|doi|nang cap|ghep|ep|o dau).*cuon\s*(chieu mo\s*)?ss\b)|(cuon\s*(chieu mo\s*)?ss.*(o dau|kiem|farm|ghep|nang))/,
      text: '📜 **Cách kiếm & Farm Cuộn (SS) / Cuộn chiêu mộ SS:**\n• **Nguồn farm chính:** **Hoang mạc Lục Đạo** (HM Lv.110 có thể rơi ~50 Cuộn SS/ca), **Sự kiện Cừu Béo**, và **Hắc Cầu Ngọc**.\n• **Nâng cấp / Ghép lên:** Có thể **nâng cấp từ cuộn bậc dưới lên** thành Cuộn (SS).\n• **Đổi & Thưởng thêm:** **Shop Thiên Địa Ngọc Bài (`p26`)** + thưởng **Nhiệm vụ GĐ 2 (`P1–P5`)** và **GĐ 3 · Hồi kết** (`H.1–H.15` +20, mốc `H.M` +200).\n• *(Lưu ý: **Cuộn chiêu mộ** & **Điểm chiêu mộ** kiếm nhiều từ Gói Shop Sự Kiện và đi **Cừu béo**.)*',
      links: [
        { label: '🏪 Shop Thiên Địa Ngọc Bài', href: wikiHref('p26') },
        { label: '🌾 Xem How to Cày', href: wikiHref('p12') },
        { label: '📜 119 Nhiệm Vụ', href: 'quests.html' }
      ]
    },
    {
      re: /((kiem|cay|farm|lay|thieu|can|o dau).*le kim)|(le kim)/,
      text: '💎 **Cách kiếm Lễ Kim (LK) miễn phí & từ Gói Sự Kiện:**\n• **Giftcode:** Nhập hết mã ở trang **DONATE (code)**.\n• **Hành trình Nhẫn giả / Con đường Hokage** (Lv.25+): 8 mốc rương sao (`30 → 500` sao) thưởng rất nhiều Lễ Kim.\n• **Gói Shop Sự Kiện:** **Gói Trăng non (`799 Chuông`)** cho **Lễ Kim ×150**; **Gói Hyuga (`500 NB`)** có tỷ lệ ra **Lễ Kim ×300**.\n• **Hằng ngày & Sự kiện:** Quà trực tuyến (9 mốc/ngày), Quà đăng nhập 7 ngày, Lễ kim lễ hội, Cừu béo, Tiệc bang, Clone Nông trại.\n• **Chống mất LK oan:** Tắt tự mua bình HP bằng LK, bấm chữ trắng dưới đồ phổ thông khi đúc Lục Đạo (tránh mất 5k LK), và chat Thế giới khi chơi Cừu béo!',
      imgs: [{ src: 'images/wiki/tan-thu/19-lv39-lang-la-giftcode.png', alt: 'Giftcode & Lễ Kim' }],
      links: [
        { label: '🎁 DONATE (code)', href: wikiHref('p4') },
        { label: '🎪 Shop Sự Kiện', href: wikiHref('p25') },
        { label: '⚠️ Lưu Ý & Mẹo Tân Thủ', href: wikiHref('p10c') }
      ]
    },
    {
      re: /(ramen|the luc|hoi the luc|tinh than|het the luc|mua the luc)/,
      text: '🍜 **Cách kiếm Ramen & Hồi Thể Lực (Tinh thần):**\n• **Gói Shop Sự Kiện:** **Gói Trăng non (`799 Chuông`)** cho **`Ramen(50) ×3`**.\n• **Miễn phí hàng ngày:** Quà đăng nhập 7 ngày, Rương sao **Phó bản cốt truyện** (VD: Chương 2 60/60 sao cho *Ramen: 30 tinh thần*), Quà trực tuyến.\n• **Mua trực tiếp:** Bấm `+` ở thanh Thể lực (`20 NB/LK` = `+40 thể lực`, tối đa 2 lần/ngày).\n• **Lưu ý Nông trại:** Thể lực Nông trại là riêng (`400 TL` reset lúc `04:00` sáng VN).',
      imgs: [{ src: 'images/wiki/tan-thu/14-lv31-pb-cot-truyen.png', alt: 'Phó Bản Cốt Truyện' }],
      links: [
        { label: '🎪 Shop Sự Kiện', href: wikiHref('p25') },
        { label: '🌾 Xem How to Cày', href: wikiHref('p12') }
      ]
    },
    {
      re: /(exp|banh exp|cay level|len level|tang level|farm level|up level|nhanh.*level|level.*nhanh)/,
      text: '⚡ **Cách cày EXP & Lên cấp nhanh:**\n• **Đánh liên 99 Đấu trường** + **Ải Chiến dịch** (Lv.40+, dùng Tinh huyết) + **Phó bản Tinh Anh / Cốt truyện**.\n• **Boss Akatsuki** (`06:00, 08:00, 11:00, 18:00, 21:00, 23:00`): dùng **Hanzo (S) + Manda Lv.50** và cắn **Buff EXP** (viên xanh trước khi đánh, viên vàng trước khi nhận quà Boss / ăn Bánh EXP).\n• **Nông trại:** Thu hoạch **Cây kinh nghiệm** (`+24.000 EXP`).\n• **Shop Nguyên liệu:** Mua **Bánh EXP** theo cấp (`Đu đủ Lv.40`, `Bánh gạo Lv.60`, `Bánh quy Lv.80`, `Thẻ Lv.90`, `Ấn Lv.100`, `Cuộn Lv.110`).',
      imgs: [{ src: 'images/wiki/tan-thu/14-lv31-pb-cot-truyen.png', alt: 'Phó bản cày EXP' }],
      links: [
        { label: '⏰ Lịch Giờ Vàng & Tips', href: wikiHref('p11') },
        { label: '🗺️ Lộ Trình & Mốc Dừng Cấp', href: wikiHref('p10b') }
      ]
    },
    {
      re: /(tinh tuy|ttld|ttvt|tsukuyomi|thien dia ngoc bai|ngoc bai)/,
      text: '🔮 **Cách kiếm Tinh túy Lục Đạo (TTLĐ), Vĩ Thú (TTVT), Tsukuyomi & Thiên Địa Ngọc Bài:**\n• **Tháp Thất Lạc** (Lv.50+, 100 tầng — cụm `81–100` rơi mảnh Lục Đạo / Vĩ Thú / Tsukuyomi).\n• **Nhẫn Giới Đại Chiến** (Lv.60+): chiếm mỏ Boss (giờ vàng **x5 / x8**).\n• **Uchiha Phản Tộc** (`12:00, 18:30`): nhận TTLĐ, TTVT, Mảnh Susanoo **kể cả khi thua**.\n• **Shop Sự Kiện (nhanh nhất):** **Gói Hoàng hôn (`2.000 Chuông`)** cho **`TTLĐ ×300, TTVT ×150, Tsukuyomi ×70`**; **Gói Bình minh (`1.599 Chuông`)** cho **`Thiên Địa Ngọc Bài ×30`**; **Gói Hyuga (`500 NB`)** có tỷ lệ ra **`Thiên Địa ×100`**.\n• **Hoạt động & Quy đổi:** Hoang mạc Lục Đạo, Bí cảnh Lục Đạo, Đấu liên SV. Ở Shop Nguyên liệu: `20 NB = 1 TTLĐ`, `40 NB = 1 TTVT`, `2 TTLĐ = 1 TTVT`, `1 Tsukuyomi = 1 TTLĐ`.',
      imgs: [{ src: 'images/wiki/tan-thu/11-lv30-uchiha-phan-toc.png', alt: 'Uchiha Phản Tộc' }],
      links: [
        { label: '🏪 Shop Nguyên liệu', href: wikiHref('p28') },
        { label: '🏪 Shop Thiên Địa', href: wikiHref('p27') }
      ]
    },
    {
      re: /\b(1\s*v[yi]|3\s*v[yi]|7\s*v[yi]|8\s*v[yi]|9\s*v[yi]|pet\s*(nao|gi|ngon|dame|tank)|chon\s*pet|dung\s*pet)\b/,
      text: '🦊 **Chọn Pet (Linh Thú) & Susanoo theo meta thực tế:**\n• **Pet 1 Vĩ** (`Công HP Nhẫn, Công TK, Bạo, Tất sát`): Dùng cho đồng hành **dame tốc cao** (như **Jin7**, Naruto SS, Jin9 build dame).\n• **Pet 9 Vĩ** (`Công HP, Né, Bạo kích, Tốc đánh`): Dùng cho đồng hành **cần tốc cao hoặc thêm né** (Hanzo ăn Boss, kèo cần out tốc).\n• **Pet 8 Vĩ:** Chuẩn cho đồng hành **Tank hoặc Semi-dame Tank**.\n• **Pet 7 Vĩ:** Hợp với đồng hành **Tank và có bị động** (như Jin1, Hashirama D1, Minato D4, Mizukage, Madara LĐ).\n• **Pet 3 Vĩ:** Hợp một số tướng Ảo đặc thù (Hebi Sasuke, Madara LĐ).\n• **Susanoo (Thông linh thú Lv.50+):** **Susanoo Indra (4★)** cho chủ lực / DPS, **Susanoo Itachi (2★)** cho tướng phụ / Tank (nuôi bằng Linh thú quả, tẩy sao bằng Khế ước).',
      imgs: [{ src: 'images/wiki/pet/img-00.webp', alt: 'Thông tin Pet (Linh Thú)' }],
      links: [
        { label: '🦊 Xem trang Pet (Linh Thú)', href: wikiHref('p13') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') }
      ]
    },
    {
      re: /(susanoo|thong linh thu|linh thu qua|trung linh thu|khe uoc|manh bat mon|bat mon)/,
      text: '🐾 **Thông Linh Thú (Susanoo), Linh Thú Quả & Bát Môn:**\n• **Susanoo Indra (4★) & Susanoo Itachi (2★):** Mở Lv.50 tại `Năng lực → Thông linh thú` (1/1 per ĐH). Nuôi bằng **Linh thú quả**, tẩy sao bằng **Khế ước** (coi chừng tụt sao trước khi bấm Lưu), thức tỉnh từ mảnh ở **Uchiha Phản Tộc**.\n• **Linh Thú Quả & Trứng:** Farm ở Tháp Thất Lạc, Nông trại (`2 quả`/ô), Bí cảnh Lục Đạo, Shop Mỹ Thực, hoặc mua **Gói Trăng tròn (`1.299 Chuông`)** trong Shop Sự Kiện (`Linh thú quả ×750, Trứng triệu hồi ×2, Mảnh khế SS ×15, Khế S ×1`). *Mẹo: Trữ Trứng Linh Thú tới Lv.80 mới mở!*\n• **Bát Môn (Lv.36+):** 8 cửa dùng Năng lượng & Mảnh Bát môn (có trong **Gói Trăng non `799 Chuông`** = `Mảnh Bát Môn ×50`).',
      imgs: [{ src: 'images/wiki/tan-thu/17-lv36-bat-mon.png', alt: 'Bát Môn (Lv.36)' }],
      links: [
        { label: '🐾 Thông Linh Thú & Susanoo', href: wikiHref('p13') },
        { label: '🌀 Bảng 8 Cửa Bát Môn', href: wikiHref('p21') }
      ]
    },
    {
      re: /(diem ninja|diem nhan gia|diem my thuc|lenh my thuc|diem chieu mo|ki ban hon)/,
      text: '🎟️ **Cách kiếm Điểm Ninja (Điểm Nhẫn Giả / Mỹ Thực) & Điểm Chiêu Mộ:**\n• **Điểm Ninja / Điểm Nhẫn Giả:** Bán **Lệnh Mỹ thực** (`1.000 điểm/quả`), làm nhiệm vụ hằng ngày, quay **Bí cảnh Lục Đạo** (`+1.000`), hoặc mua **Gói Hoàng hôn (`2.000 Chuông`)** ở Shop Sự Kiện (cho **Lệnh mỹ thực ×50** = `50.000` điểm!). Dùng mua *Cuộn Phong ấn Kinjutsu (15.000)*, *Vĩ thú triệu hồi (1.000)*, *Kiếm Kusanagi/Lửa/Hoàng Gia*, *Cuộn Ninja 1–3*, *Ki Bán Hồn* ở `Shop Mỹ Thực`.\n• **Điểm Chiêu Mộ:** Mở **Ki Bán Hồn** (`10–50 điểm`/lần, có x2/x5 + Cuộn B/A), đi **Cừu béo**, lật thẻ Chiêu mộ (1 lượt free/ngày mỗi bậc), hoặc mua **Gói Hoàng hôn (`2.000 Chuông`)** lấy **Ki bán hồn ×25** / **Gói Trăng non (`599 Chuông`)** lấy **Ki bán hồn ×15** về mở!',
      imgs: [
        { src: 'images/wiki/shop-diem-my-thuc/img-00.webp', alt: 'Shop Điểm Mỹ Thực' },
        { src: 'images/wiki/shop-chieu-mo/img-00.webp', alt: 'Shop Chiêu Mộ' }
      ],
      links: [
        { label: '🏪 Shop Điểm Mỹ Thực', href: wikiHref('p28') },
        { label: '🎪 Shop Sự Kiện', href: wikiHref('p25') },
        { label: '🎴 Shop Chiêu Mộ', href: wikiHref('p34') }
      ]
    },
    {
      re: /(cuu beo|cuu 50|cuu 100|choi cuu|di cuu)/,
      text: '🐑 **Sự Kiện Cừu Béo (mở sau ~30 ngày từ khi ra SV mới):**\n• **Mục đích chính:** Cày **Điểm Chiêu Mộ (QCM)** — nếu đi **Cừu 100 liên trảm 3 lần/ngày** có thể kiếm tới **~14.000 Điểm chiêu mộ/ngày**.\n• **Mẹo tiết kiệm LK:** Nếu ít Lễ Kim chỉ nên đi **Cừu 50** (3 lần/ngày, tốn tầm **300–400 LK**), đừng cố đi Cừu 100. Nhớ **chat Thế giới** khi chơi Cừu béo để tối ưu lượt.',
      imgs: [{ src: 'images/wiki/how-to-cay/img-49.webp', alt: "Biểu tượng Cừu Béo (Tsunade's Dice)" }],
      links: [
        { label: '⚠️ Lưu Ý & Mẹo Tân Thủ', href: wikiHref('p10c') },
        { label: '🌾 How to Cày', href: wikiHref('p12') }
      ]
    },
    {
      re: /(gio vang|lich su kien|boss akat|hoang mac|thuyen kho bau|uchiha phan toc|dai chien)/,
      text: '⏰ **Lịch Giờ Vàng hằng ngày (UTC+7):**\n• `00:15–00:45`: Đại chiến Bang hội (Lv.35+)\n• `01:00 · 14:00 · 17:00`: Đại Chiến Làng Lá (Lv.30+)\n• `06:00 · 08:00 · 11:00 · 18:00 · 21:00 · 23:00`: Boss Akatsuki\n• `10:00 · 13:00 · 16:00 · 22:00`: Hoang mạc Lục Đạo\n• `12:00–12:30 · 18:30–19:00`: Uchiha Phản Tộc (rơi Mảnh Susanoo)\n• `15:00–16:00 · 21:00–22:00`: Thuyền kho báu **x3** (Bạc & DV)\n• `19:00–20:30`: Boss Bang hội (cần ở bang ≥48h)\n• `10–12h · 15–17h (x5)` & `20–22h (x8)`: Nhẫn Giới Đại Chiến',
      imgs: [{ src: 'images/wiki/tan-thu/11-lv30-uchiha-phan-toc.png', alt: 'Uchiha Phản Tộc (12h & 18h30)' }],
      links: [
        { label: '⏰ Xem Đồng Hồ Giờ Vàng Trực Tiếp', href: wikiHref('p11') },
        { label: '🌾 How to Cày', href: wikiHref('p12') }
      ]
    },
    {
      re: /(cap may|lv may|level may|bao nhieu cap|mo tinh nang|mo khoa|cap mo)/,
      text: '🔓 **Mốc Cấp Mở Tính Năng Chính Xác:**\n• `Lv.6`: Bố trận (3 ô) · `Lv.11`: Bạn bè · `Lv.13`: Nông trại · `Lv.18`: Mèo thần tài · `Lv.20`: Kỹ năng, Hoang mạc Lục Đạo\n• `Lv.22`: Đấu trường · `Lv.24`: Phó bản Tinh Anh · `Lv.25`: Hành trình Nhẫn giả · `Lv.28`: Bang hội\n• `Lv.30`: Boss Bang, Uchiha Phản Tộc, Đại Chiến Làng Lá, Sách B · `Lv.31`: Phó bản cốt truyện · `Lv.34`: Bảo thạch\n• `Lv.35`: Đại chiến Bang · `Lv.36`: Bát môn · `Lv.40`: Chiến dịch, Ashikase, Thuyền kho báu, Sách A\n• `Lv.41`: Săn kho báu · `Lv.50`: Thông linh thú, Sách S, Đấu liên SV · `Lv.60`: Đại chiến Nhẫn giả · `Lv.70`: Huyết kế',
      links: [
        { label: '⚒️ Bảng Mốc Mở & Quy Tắc Ẩn', href: wikiHref('p15') },
        { label: '🗺️ Lộ Trình Theo Mốc Level', href: wikiHref('p10b') }
      ]
    },
    {
      re: /(\bvip\b|hop thanh|truyen thua|chat luong|meo may man|meo chieu tai|meo than tai|chuyen giao)/,
      text: '👑 **VIP, Hợp Thành, Truyền Thừa & Chất Lượng Trang Bị:**\n• **Mốc VIP quan trọng:** **VIP 3** (Cường hóa 100%, Tự đánh Tháp), **VIP 4** (Hợp thành 100%, Săn kho báu tức thì), **VIP 6** (Ghép ngọc nhanh), **VIP 9** (Truyền thừa hoàn mỹ 100%). *VIP tính riêng từng nhân vật.*\n• **Mèo chiêu tài (lượt/ngày theo VIP 1→12):** `2 / 4 / 6 / 8 / 15 / 30 / 50 / 80 / 100 / 120 / 150 / 200`.\n• **Hợp thành:** 5 món cùng màu (`80%` thường, **VIP 4 = 100%**); hoàn lại Bạc cường hóa; thất bại chỉ mất 4 món phụ; đồ khảm đá không ghép được.\n• **Truyền thừa (Lv.50, B+):** Đổi chỗ Huyết kế 2 ĐH. Thường (`2M Bạc`) giữ **80%**; Hoàn mỹ (`2.000 LK/NB + VIP 9`) giữ **100%**.\n• **Chất lượng trang bị:** `B +5%` · `A +8%` · `S +12%` · `SS +15%` · `SSS +20%`.',
      links: [
        { label: '👑 Bảng VIP 1–12', href: wikiHref('p4') },
        { label: '⚒️ Bồi dưỡng & Hợp thành', href: wikiHref('p15') }
      ]
    },
    {
      re: /(thap that lac|cau mau|nong trai|cay kinh nghiem|bang hoi|boss bang|dai chien bang|bi canh luc dao|mua chung|bang hoa)/,
      text: '🎯 **Cơ Chế Các Hoạt Động Chính:**\n• **Tháp Thất Lạc (Lv.50+, 100 tầng):** Cầu máu = `50% + ĐH (C 2%, B 5%, A 10%, S 25%)`, thua `-20%`. Cụm `81–100` rơi Mảnh Lục Đạo, Vĩ Thú, Susanoo.\n• **Nông trại (Lv.13+):** `300/300` Sức sống, 12 ô đất, chín sau `8h` (quá `24h` thối), 5 quả = `2.500 Bạc + 2 Linh thú quả`; Cây kinh nghiệm `+24.000 EXP`.\n• **Bang hội (Lv.28+):** Lập bang `1M Bạc`. Boss Bang (`19:00–20:30`) cần ở bang **≥ 48 giờ** mới nhận thưởng; Đại chiến Bang (`00:15–00:45`).\n• **Bí cảnh Lục Đạo (ngày 1 & 16):** 18 ô quay, Phúc lành `100 NB/LK`.\n• **Mua chung:** Đăng ký `T2–T5` (chưa trừ NB), mua giá sàn `T6–CN` (vd `300 → 100 NB`).',
      links: [
        { label: '🌾 How to Cày', href: wikiHref('p12') },
        { label: '⏰ Lịch Giờ Vàng', href: wikiHref('p11') }
      ]
    },
    {
      re: /(da quy|tam luc|tu phong an|da toc|da mau|da khang|da bi dong|kham ngoc|lap da)/,
      text: '💎 **Bảng Đá Quý (Cấp 1 – Cấp 12 · Không gắn 2 đá cùng loại/món):**\n• **Đá Tam Lực (Tất sát):** `+20` (Lv.1) → `+100` (Cấp 6) → `+245` (Cấp 10) → **`+350`** (Cấp 12, Lv.90).\n• **Đá Tứ Phong Ấn (Giảm ST nhận):** `+11` (Lv.1) → `+71` (Cấp 6) → `+177` (Cấp 10) → **`+250`** (Cấp 12, Lv.90).\n• **Mốc Cấp 12 phổ biến:** Công hệ `+2.000`, Công KN `+600`, Phòng hệ `+1.200`, Phòng KN `+1.800`, Máu `+20.000`, Tốc `+1.500`, Né `+360`, Bạo/Chống đỡ `+555`, Dẻo/CX/Phá kích `+600`, Chakra `+16`, Kháng `+1.000` (Lv.80), Bị động `+5%` (Lv.80).',
      imgs: [
        { src: 'images/wiki/gem-icons/161800.png', alt: 'Đá quý Tam Lực' },
        { src: 'images/wiki/gem-icons/161900.png', alt: 'Đá quý Tứ Phong Ấn' }
      ],
      links: [
        { label: '💎 Xem Full 17 Dòng Đá Quý', href: wikiHref('p16') },
        { label: '⚔️ Đá Quý theo Build ĐH', href: wikiHref('p40') }
      ]
    },
    {
      re: /(hop may man|hop 1|hop 2|hop 3|hop 4|shop thien dia)/,
      text: '🎁 **Hộp May Mắn 1–4 & Shop Thiên Địa:**\n• **Hộp May Mắn 1 (1.000 NB):** Lục Đạo Pain (Thiên/Tu La/Nhân Gian/Ngạ Quỷ/Súc Sanh/Địa Ngục).\n• **Hộp May Mắn 2 (1.000 NB):** Tobirama, Hashirama, Uchiha Obito, Obito Thập Vĩ.\n• **Hộp May Mắn 3 (1.000 NB):** 9 Jinchuriki (Nhất Vĩ → Cửu Vĩ).\n• **Hộp May Mắn 4 (1.500 NB):** Kabuto Bạch Xà, Uế thổ Madara, Madara Lục Đạo.\n• **Shop Thiên Địa:** Thẻ Naruto TN / Sasuke NA / Gaara QT (`100`), Cuộn SS (`20`), Cuộn S (`4`), Mảnh khế SS (`3`), Mảnh khế S (`2`), Ngọc vận mệnh (`2`).',
      imgs: [{ src: 'images/wiki/shop-thien-dia/img-00.webp', alt: 'Shop Thiên Địa' }],
      links: [
        { label: '🏪 Shop Nguyên liệu', href: wikiHref('p28') },
        { label: '🏪 Shop Thiên Địa', href: wikiHref('p27') }
      ]
    },
    {
      re: /(main.*(he|gi|nao)|choi main|chon he|choi he|tan thu|dau game|ngay dau|moi choi|doi hinh.*(early|mid|tan thu)|early|mid game|kaze|chiyo)/,
      text: '🥷 **Hướng Dẫn Tân Thủ, Chọn Hệ Main & Đội Hình Early–Mid:**\n• **Chọn hệ Main:** Tân thủ / cày chay nên chơi **Main Thể**; nếu xác định lên **VIP 9** có thể chơi **Main Ảo**.\n• **Đội hình Early & Mid (Lv.50–95):** Dùng **Hanzo (S)** + 1 đồng hành bất kỳ, ưu tiên **Gaara Kazekage** hoặc **Bà Chiyo** (*Hanzo* để ăn Boss, *Kaze / Chiyo* để đi map & farm).\n• **End Game:** Lên dần **Akatsuki SS** / **Obito Cuồng Nộ** / **Hebi Sasuke**, rồi **Jin9, Kabuto, Ōtsutsuki Madara, Jin8, Jin10**.\n• **Ngày đầu cần làm:** Đánh Phó bản Tinh Anh / Cốt truyện, làm Hành trình Nhẫn giả lấy LK, tích Danh vọng & không tiêu phung phí trước Lv.80–100.',
      imgs: [{ src: 'images/wiki/tan-thu/12-lv30-tong-ket.png', alt: 'Hành Trình Tân Thủ' }],
      links: [
        { label: '🗺️ Lộ Trình & Chống Sai Lầm', href: wikiHref('p10b') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') },
        { label: '🏆 Tier List', href: wikiHref('p40c') }
      ]
    },
    {
      re: /(tier list|top dong hanh|dong hanh manh|dong hanh ngon|nen choi|nen nang|nen nuoi|an boss|con nao manh|con nao ngon|build team|doi hinh|pvp|obito cuong no|kabuto|jin8|ashikase|lien ket)/,
      text: '🏆 **Gợi Ý Đồng Hành Theo Giai Đoạn & Liên Kết Ashikase:**\n• **Ăn Boss (PvE):** **Hanzo (S)** + Manda Lv.50; End game có **Jin4 (Tứ Vĩ)** đốt 3% HP tối đa.\n• **Early–Mid:** Nhóm **Akatsuki SS** (Hidan, Deidara, Zetsu, Tobi), **Obito Cuồng Nộ**, **Hebi Sasuke**.\n• **End Game PvP:** **Jin9** (buff all +10% & phản dame), **Kabuto Tiên Nhân** (hồi 7% HP & hồi sinh), **Ōtsutsuki Madara** (miễn 100% đòn thường), **Jin8** (+20% HP & khóa chakra), **Jin10** (né 3 hiệp đầu).\n• **Ashikase:** Có đủ **37 bộ liên kết (19 trang)** tại mục `Ashi` để tra cứu theo tên nhẫn giả.\n\n*⚠️ Lưu ý: Gợi ý đồng hành chỉ mang tính tham khảo.*',
      imgs: [{ src: 'images/wiki/ashi/img-00.webp', alt: 'Bảng Liên Kết Ashikase' }],
      links: [
        { label: '🏆 Tier List Đồng Hành', href: wikiHref('p40c') },
        { label: '🛠️ Duo Builder (Ghép cặp)', href: wikiHref('p40b') },
        { label: '🔗 Tra cứu 37 Bộ Ashikase', href: wikiHref('p20') }
      ]
    },
    {
      re: /(huyet ke|kenkei|\bkk\b|bi thuat)/,
      text: 'Trong **Duo Builder**, bạn nhập **cấp KK hiện tại (0–179)** của từng đồng hành để tự tính số **Bí thuật & EXP** cần thêm, kèm bảng tra cứu chuẩn KK 1 → 179.',
      imgs: [{ src: 'images/wiki/kenkei/img-00.webp', alt: 'Huyết Kế (Kenkei)' }],
      links: [
        { label: '🛠️ Tính Huyết kế (Duo Builder)', href: wikiHref('p40b') },
        { label: '🧬 Xem trang Kenkei', href: wikiHref('p18') }
      ]
    },
    {
      re: /(cam thuat|kinjutsu|o 3|o thu 3|phong an|bat mon don giap|izanagi|sang tao tai sinh)/,
      text: '📜 **Cấm Thuật & Mở Ô Thứ 3 (Cuộn Phong Ấn Kinjutsu):**\n• **Cách kiếm Cuộn Phong ấn Kinjutsu (mở ô 3):** Mua ở **Shop Sự Kiện** (shop đầu tiên, giá **750 xu sự kiện**) hoặc **Shop Trang bị / Mỹ Thực** (**15.000 Điểm Nhẫn Giả**).\n• **Combo 3 Cấm thuật tối ưu (PvP & Boss):** **Bát Môn Độn Giáp** + **Izanagi** + **Sáng Tạo Tái Sinh**.',
      imgs: [{ src: 'images/wiki/cam-thuat/img-00.webp', alt: 'Cấm Thuật (Kinjutsu)' }],
      links: [
        { label: '⚡ Kỹ năng & Cấm thuật', href: wikiHref('p19') },
        { label: '🏪 Shop Điểm Mỹ Thực', href: wikiHref('p28') },
        { label: '🎪 Shop Sự Kiện', href: wikiHref('p25') }
      ]
    },
    {
      re: /(\b1\s*(nhan|the|ao)\s*(90|9x)|\b(nhan|the|ao)\s*(90|9x)\s*la gi|set (nhan|the|ao) (90|9x))/,
      text: '💡 **Giải Thích "1 Nhẫn 90 / 1 Thể 90 / 1 Ảo 90":**\n• Đây là cách gọi tắt **1 món bất kỳ thuộc bộ trang bị Lục Đạo Lv.90** (mua công thức tại **Shop Đấu Trường Lv.90**). Vì đồ Lục Đạo **chỉ cần đeo 1 món là kích hiệu ứng**:\n  – **1 Nhẫn 90 (Bộ Nhẫn Thuật Lv.90):** Kích hiệu ứng **+15% sát thương gây ra** (hầu hết đồng hành đều nên đeo 1 món).\n  – **1 Thể 90 (Bộ Thể Thuật Lv.90):** Kích hiệu ứng **+15% tỉ lệ làm choáng** (hợp tướng có CC).\n  – **1 Ảo 90 (Bộ Ảo Thuật Lv.90):** Kích hiệu ứng **hút máu 10% sát thương gây ra** (hợp tướng nhiều hit liên kích).\n• Tương tự, **"1 Gama 50 / 1 Manda 50 / 1 Sên 50"** là 1 món thuộc các bộ Lục Đạo Lv.50.',
      imgs: [{ src: 'images/wiki/shop-lvl-90/img-00.webp', alt: 'Trang bị Lục Đạo Lv.90' }],
      links: [
        { label: '🏟️ Shop Lục Đạo Lv.90', href: wikiHref('p31') },
        { label: '🏟️ Shop Lục Đạo Lv.50', href: wikiHref('p30') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') }
      ]
    },
    {
      re: /((cap 90|level 90|lv ?90|moc 90|9x).*(trang bi|sai|dung|mac|do gi|len do)|(trang bi|sai|dung|mac|do gi).*(cap 90|level 90|lv ?90|moc 90|9x))/,
      text: '⚔️ **Trang Bị Chuẩn Ở Mốc Lv.90 (Lục Đạo 9x):**\n• **2 món ưu tiên nâng trước ở Lv.90:** Hoàn thiện **Băng đeo (Mũ) & Bùa (Hộ phù) Lv.90** (thay cho đồ 50 vì cộng nhiều Máu + Phòng tuyệt kỹ).\n• **Hiệu ứng set (chỉ cần đeo 1 món để kích):**\n  – **1 Nhẫn 90:** +15% sát thương gây ra *(hầu hết đồng hành đều nên có)*.\n  – **1 Thể 90:** +15% tỉ lệ choáng *(dành cho tướng có CC)*.\n  – **1 Ảo 90:** Hút máu 10% sát thương gây ra *(dành cho tướng nhiều hit liên kích)*.\n• **Đeo đủ 3 món cùng bộ Lv.90:** Kích thêm hiệu ứng set **+50.000 HP** (hoặc set 3 Thể lấy 54k máu).\n• **Mỗi đồng hành có cách build khác nhau**, không có set đồ cố định cho tất cả — bạn hãy mở trang **Build Đồng Hành** (hoặc nhắn tên tướng bạn muốn chơi) để xem đúng đồ & đá cho tướng đó nhé!\n\n*⚠️ Lưu ý: Gợi ý trang bị chỉ mang tính tham khảo.*',
      imgs: [{ src: 'images/wiki/shop-lvl-90/img-00.webp', alt: 'Shop Lục Đạo Lv.90' }],
      links: [
        { label: '🏟️ Shop Lục Đạo Lv.90', href: wikiHref('p31') },
        { label: '⚒️ Trang bị & Thần khí', href: wikiHref('p15') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') }
      ]
    },
    {
      re: /(than khi|than binh|bang deo|dai lung|day chuyen|giap.*50|bua 50|bua 90|do vang)/,
      text: '⚒️ **Ưu Tiên Nâng Thần Khí & Đồ Vàng (Lv.50 / Lv.90):**\n• **Ở Lv.50:** Ưu tiên lên Thần khí cho **Giáp, Đai lưng và Dây chuyền**.\n• **Ở Lv.90:** Hoàn thiện 2 món **Băng đeo và Bùa** (nên dùng **Băng đeo & Bùa Lv.90** thay vì Lv.50).\n• **Lưu ý Hợp thành:** Đồ đang khảm đá không ghép được (phải tháo đá trước), giữ nguyên Chất lượng khi lên bậc màu.',
      imgs: [
        { src: 'images/wiki/shop-lvl-50/img-00.webp', alt: 'Trang bị Lục Đạo Lv.50' },
        { src: 'images/wiki/shop-lvl-90/img-00.webp', alt: 'Trang bị Lục Đạo Lv.90' }
      ],
      links: [
        { label: '⚒️ Trang bị & Thần khí', href: wikiHref('p15') },
        { label: '🏟️ Shop Đấu trường 50/90', href: wikiHref('p30') }
      ]
    },
    {
      re: /(sat thuong dac biet|cong dac biet|st dac biet|phong dac biet|dat biet.*(he phai|tuyet ky)|dac biet.*(he phai|tuyet ky))/,
      text: '⚡ **Giải Thích "Sát Thương Đặc Biệt" Trong Game:**\n• Trong bản dịch của game, **"Sát thương đặc biệt / Công đặc biệt"** chính là **Công Tuyệt Kỹ (Công Kỹ Năng)** — KHÔNG phải Công hệ phái.\n• Tương tự, **"Phòng đặc biệt"** chính là **Phòng Tuyệt Kỹ (Phòng Kỹ Năng)**.\n• Còn **Công hệ phái** là chỉ số công theo hệ của tướng (**Thể thuật / Nhẫn thuật / Ảo thuật**).',
      links: [
        { label: '💎 Bảng Đá & Chỉ số', href: wikiHref('p16') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') }
      ]
    },
    {
      re: /(trang non|trang tron|binh minh|hoang hon|hyuga|1299|1599|2000|goi su kien|cac goi.*shop|do.*goi.*su kien)/,
      text: '🎪 **Chi Tiết Các Gói Trong Shop Sự Kiện (Lv.40+):**\n• **Trăng non (599 Chuông):** Mặt nạ biến thân ×20, Ki bán hồn ×15, Lệnh Xanh lục ×1.\n• **Trăng non (799 Chuông):** Lễ Kim ×150, Mảnh Bát Môn ×50, Điểm biến thân ×10.000, Điểm kỹ năng ×10.000, Ramen(50) ×3.\n• **Trăng tròn (1.299 Chuông):** Mảnh khế ước SS ×15, Khế ước S ×1, Trứng triệu hồi ×2, Linh thú quả ×750, Ngọc 3 phẩy ×30.\n• **Bình minh (1.599 Chuông):** Đá kháng C1 ×3, Cuộn S ×10, Thiên Địa Ngọc Bài ×30, Phong Ấn Câu Ngọc ×50, Cuộn CM ×3.000, Biến hình SS ×10.\n• **Hoàng hôn (2.000 Chuông):** Cuộn SS ×5, Ki bán hồn ×25, Tsukuyomi ×70, TTVT ×150, TTLĐ ×300, Lệnh mỹ thực ×50, Đá cụi C3 ×1.\n• **Hyuga (500 NB):** Ngẫu nhiên Bạc ×10tr, Mặt nạ ×20, 99 Hoa ×3, Mảnh Ashikase ×1, LK ×300, Thiên Địa ×100.',
      imgs: [{ src: 'images/wiki/shop-su-kien/img-00.webp', alt: 'Shop Sự Kiện' }],
      links: [
        { label: '🎪 Mở Shop Sự Kiện', href: wikiHref('p25') },
        { label: '🎁 DONATE (code) & VIP', href: wikiHref('p4') }
      ]
    },
    {
      re: /(goi nap|nap nhe|nap it|799|599|tieu ngoc|tieu nb|ngoc bao|vip 4|vip 6)/,
      text: '💳 **Tối Ưu Cho Người Nạp Nhẹ (VIP 1 → VIP 6):**\n• Giai đoạn đầu nên ưu tiên mua **2 gói Trăng non (`799` & `599 Chuông`)** ở Shop Sự Kiện (lấy 150 LK, 10k ĐKN, 10k ĐBT, 20 Mặt nạ, 15 Ki bán hồn) và hướng lên **VIP 6**.\n• Khi cần **Linh thú quả / Khế ước** thì mua **Trăng tròn (1.299)**; cần **TTLĐ / TTVT / Cuộn SS** thì mua **Hoàng hôn (2.000)**.',
      links: [
        { label: '🎁 DONATE (code) & Bảng VIP', href: wikiHref('p4') },
        { label: '🎪 Shop Sự Kiện', href: wikiHref('p25') }
      ]
    },
    {
      re: /(set da|so set|may set|1 set.*da|da.*bao nhieu vien|kham may vien|toi da.*vien da|giu.*set da|up da|ghep da)/,
      text: '💎 **Quy Tắc Khảm & Số Set Đá Nên Giữ (1 Set = 6 Viên):**\n• **Cơ chế:** Mỗi món trang bị khảm tối đa **6 viên đá khác nhau** (không gắn 2 viên cùng loại trên 1 món). 1 nhân vật có **6 món đồ** → gắn cùng 1 loại đá lên cả 6 món = **1 Set đá (6 viên)** *(vd: Set Chống đỡ 10 = 6 viên Chống đỡ Lv.10)*.\n• **3 Set (18 viên):** HP · Dẻo dai · Chính xác · Phòng TK · Chống đỡ *(5 loại đá trấn phái — rải đều cho 3 đồng hành trước khi ghép lên cấp cao)*.\n• **2 Set (12 viên):** Phá kích · Bạo kích *(giữ cho 2 đồng hành chính, dư 12 viên mới ghép lên)*.\n• **1–2 Set (6–12 viên):** Công HP · Công TK · Phòng HP *(tùy con thuần dame / đốt máu)*.\n• **1 Set (6 viên):** Né tránh *(Hebi, Madara CS, Jin7)* · Bị động *(Hidan / Main Hidan)*.\n• **0 Set:** Đá Chakra · Đá cùi *(bán cho gọn kho)*.\n• *⚠️ Lưu ý: Ưu tiên rải đủ set 6 viên cho cả đội hình ("Cân bằng") trước khi dồn ghép lên cấp cao.*',
      imgs: [{ src: 'images/wiki/da-quy/img-18.webp', alt: 'Bảng số set đá nên giữ' }],
      links: [
        { label: '💎 Xem trang Đá Quý', href: wikiHref('p16') },
        { label: '⚔️ Đá theo Build ĐH', href: wikiHref('p40') }
      ]
    },
    {
      re: /(uu tien chi so|chi so nao|deo dai|mau hay|toc do hay|khang khong che|ep ngoc|kham da nao|chi so an)/,
      text: '📊 **Ưu Tiên Chỉ Số & Khảm Đá (Mốc Lv.90–110):**\n• Nên ưu tiên các chỉ số dùng chung cho **tất cả đồng hành** trước như **Máu (HP)** và **Dẻo dai** (tránh bị one-shot), sau đó mới đắp thêm Tốc độ, Kháng khống chế, Phòng TK, Chống đỡ / Bạo kích tùy vai trò tướng.\n• Không thể gắn 2 viên đá cùng loại trên cùng 1 món đồ; ưu tiên **Tam Lực** (Tất sát) & **Tứ Phong Ấn** (Giảm ST nhận).',
      links: [
        { label: '💎 Bảng 17 Dòng Đá Quý', href: wikiHref('p16') },
        { label: '⚔️ Đá theo Build ĐH', href: wikiHref('p40') }
      ]
    },
    {
      re: /(dung level|ham level|ham cap|dung o|moc level|moc dung)/,
      text: '🛑 **Mốc Dừng Cấp (Hãm Level) Tham Khảo:**\n• **Lv.50:** Dừng nhẹ farm bộ Lục Đạo 50 (*Gama / Manda / Katsuyu*) & đi Tháp Thất Lạc.\n• **Lv.90–95:** Mốc dừng quan trọng để tích **Danh vọng + Tinh túy Lục Đạo**, đúc set Lục Đạo 9x (Thể/Nhẫn/Ảo 9x) và Băng đeo + Bùa 90.\n• **Lv.100+:** Mở **Thất Kiếm** & chuẩn bị tài nguyên lên **SSS**.',
      links: [
        { label: '🗺️ Lộ Trình Theo Mốc Level', href: wikiHref('p10b') },
        { label: '🗡️ Thất Kiếm (Lv.100)', href: wikiHref('p32') }
      ]
    },
    {
      re: /(mua gi|shop nao|shop my thuc|shop dau truong|shop su kien)/,
      text: '🛒 **Gợi Ý Mua Sắm Nhanh Theo Từng Shop:**\n• **Shop Sự Kiện:** Ưu tiên **gói 799 → 599**, **Cuộn Phong ấn Kinjutsu (750 xu)**, mặt nạ / nguyên liệu hiếm.\n• **Shop Mỹ Thực (Điểm Nhẫn Giả):** **Cuộn Phong ấn Kinjutsu (15.000)**, *Vĩ thú triệu hồi (1.000)*, *Ki Bán Hồn*, *Cuộn Ninja 1–3*, *Kiếm Kusanagi/Lửa/Hoàng Gia*.\n• **Shop Thiên Địa:** *Thẻ Naruto TN / Sasuke NA / Gaara QT (100)*, *Cuộn SS (20)*, *Mảnh khế SS (3)*.\n• **Shop Đấu Trường:** Set *Gama / Manda / Katsuyu (Lv.50)*, *Set 9x (Lv.90)*, *Thất Kiếm (Lv.100)*.',
      links: [
        { label: '🎪 Shop Sự Kiện', href: wikiHref('p25') },
        { label: '🏪 Shop Mỹ Thực', href: wikiHref('p28') },
        { label: '🏟️ Shop Đấu Trường', href: wikiHref('p30') }
      ]
    },
    {
      isJoke: true,
      re: /(daddy|bo cua sv|bo cua sever|bo cua server|ca sv goi|ca sever goi|ca server goi|lam bo|bo nguoi ta|bo thien ha|trum sv|trum sever|trum server|goi la bo|goi bang bo|kabuking)/,
      text: '😎 Câu này thì **bố *éo biết**! Nhưng có một chân lý bất biến: **bố của server chỉ có 1, đó là Kabuking** 👑',
      links: [
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') },
        { label: '🏆 Tier List', href: wikiHref('p40c') }
      ]
    },
    {
      isJoke: true,
      re: /(con gai|em gai|ban gai|chi gai|xinh gai|nu nhi).*(uu dai|quyen loi|qua|giup|duoc gi|co gi)|(uu dai.*con gai)|(tim nguoi yeu|tim ny|co ny|ket hon|yeu ad|yeu bot)/,
      text: '💁‍♀️ **Ưu đãi cho con gái hả?** Bố *éo biết đâu — server này bình đẳng hết nha! Muốn được cưng chiều thì thử hỏi **bố Kabuking** xem có lì xì không 👑',
      links: [
        { label: '🎁 DONATE (code)', href: wikiHref('p4') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') }
      ]
    },
    {
      isJoke: true,
      re: /(xin acc|cho acc|xin vip|cho vip|hack game|hack ngoc|bug ngoc|buff ban|bot ngu|may ngu)/,
      text: '🤨 Định lách luật hay cà khịa bot hả? **Bố *éo biết** vụ này đâu — cứ cày chuẩn theo lộ trình hoặc hỏi mình về tướng/đá/shop mình chỉ tận răng cho!',
      links: [
        { label: '🗺️ Lộ Trình Chơi Game', href: wikiHref('p10b') },
        { label: '⏰ Lịch Giờ Vàng', href: wikiHref('p11') }
      ]
    },
    {
      re: /(checklist|nhiem vu|phan thuong|chua lam|con thieu)/,
      text: 'Trên trang **Nhiệm vụ (quests.html)**, bạn có thể tick hoàn thành từng nhiệm vụ, xem % tiến độ, bấm **✓ Xong mục đang lọc**, và mở **Tổng hợp phần thưởng → Còn thiếu (chưa làm)**.',
      links: [
        { label: '📜 Mở Cẩm nang Nhiệm vụ', href: 'quests.html' },
        { label: '🎬 Thư viện Video', href: 'videos.html' }
      ]
    }
  ];

  function fmtNum(n) {
    return Number(n || 0).toLocaleString('vi-VN');
  }

  function tryCalcKekkei(qNorm) {
    const list = window.KEKKEI_LEVELS;
    if (!Array.isArray(list) || !list.length) return null;
    if (!/\b(kk|huyet ke|kenkei)\b/.test(qNorm)) return null;
    const nums = (qNorm.match(/\d+/g) || []).map(Number).filter(n => n >= 0 && n <= list.length);
    if (!nums.length) return null;
    const from = nums.length >= 2 ? Math.min(nums[0], nums[1]) : 0;
    const to = nums.length >= 2 ? Math.max(nums[0], nums[1]) : nums[0];
    if (to <= 0 || to === from) return null;
    let exp = 0, bt = 0, reqLv = 0;
    for (let i = from; i < Math.min(to, list.length); i++) {
      exp += Number(list[i]?.exp) || 0;
      bt += Number(list[i]?.biThuat) || 0;
      const lv = Number(list[i]?.reqCharLv) || 0;
      if (lv > reqLv) reqLv = lv;
    }
    return {
      text: `Tính **Huyết kế KK ${from} → ${to}**:\n• **Bí thuật:** ${fmtNum(bt)}\n• **EXP:** ${fmtNum(exp)}${reqLv ? `\n• **Cấp nhân vật yêu cầu:** Lv.${reqLv}` : ''}`,
      links: [
        { label: '🛠️ Mở Duo Builder', href: wikiHref('p40b') },
        { label: '🧬 Xem trang Kenkei', href: wikiHref('p18') }
      ]
    };
  }

  function tryCalcPartnerCost(rawQuery, qNorm) {
    const costs = window.DEFAULT_PARTNER_COSTS;
    if (!costs || typeof costs !== 'object') return null;
    const stepMatch = String(rawQuery || '').toLowerCase().match(/\+\s*(\d{1,2})\b/) || qNorm.match(/\b(?:bac|len)\s*(\d{1,2})\b/);
    if (!stepMatch) return null;
    const target = Math.min(Math.max(1, Number(stepMatch[1])), 30);
    let key = '';
    let label = '';
    if (/\b(d4|minato)\b/.test(qNorm) && costs['char:SS:MINATO- HOKAGE']) {
      key = 'char:SS:MINATO- HOKAGE'; label = 'Minato / D4 (SS)';
    } else if (/\b(hiruzen|d3)\b/.test(qNorm) && costs['char:SS:HIRUZEN- HOKAGE']) {
      key = 'char:SS:HIRUZEN- HOKAGE'; label = 'Hiruzen / D3 (SS)';
    } else if (/\b(hashirama|d1)\b/.test(qNorm) && costs['char:SS:HASHIRAMA- HOKAGE']) {
      key = 'char:SS:HASHIRAMA- HOKAGE'; label = 'Hashirama / D1 (SS)';
    } else if (/\b(jin9|cuu vi|jin\d|sss)\b/.test(qNorm) && costs['tier:SSS']) {
      key = 'tier:SSS'; label = 'Hạng SSS (mặc định)';
    } else if (/\b(akatsuki)\b/.test(qNorm) && costs['tier:SS-AKATSUKI']) {
      key = 'tier:SS-AKATSUKI'; label = 'SS Akatsuki';
    } else if (/\bss\b/.test(qNorm) && costs['tier:SS']) {
      key = 'tier:SS'; label = 'Hạng SS (mặc định)';
    } else if (/\bs\b/.test(qNorm) && costs['tier:S']) {
      key = 'tier:S'; label = 'Hạng S (mặc định)';
    }
    if (!key) return null;
    const tiers = costs[key]?.tiers || [];
    if (!tiers.length) return null;
    const to = Math.min(target, tiers.length);
    const map = new Map();
    let reqLv = 0;
    for (let i = 0; i < to; i++) {
      const t = tiers[i];
      if ((Number(t?.reqLevel) || 0) > reqLv) reqLv = Number(t.reqLevel);
      for (const it of (t?.items || [])) {
        map.set(it.name, (map.get(it.name) || 0) + (Number(it.qty) || 0));
      }
    }
    const itemsTxt = [...map.entries()].map(([name, qty]) => `• **${name}:** ${fmtNum(qty)}`).join('\n');
    return {
      text: `Ước tính nâng **${label}** từ **0 → +${to}**${reqLv ? ` (cần Lv.${reqLv})` : ''}:\n${itemsTxt}`,
      links: [
        { label: '🛠️ Tính chi tiết ở Duo Builder', href: wikiHref('p40b') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') }
      ]
    };
  }

  let awaitingGemPartner = false;

  const PARTNER_GEM_ALIASES = [
    { re: /\b(hanzo)\b/, name: 'Hanzo (S)', group: 'boss' },
    { re: /\b(jin ?3|tam vi|yagura)\b/, name: 'Jinchuriki Tam Vĩ (Jin3)', group: 'notank' },
    { re: /\b(jin ?4|tu vi|roshi)\b/, name: 'Jinchuriki Tứ Vĩ (Jin4)', group: 'notank' },
    { re: /\b(zetsu)\b/, name: 'Zetsu', group: 'notank' },
    { re: /\b(deidara)\b/, name: 'Deidara', group: 'notank' },
    { re: /\b(tobi)\b/, name: 'Tobi', group: 'notank' },
    { re: /\b(sasori)\b/, name: 'Sasori', group: 'notank' },
    { re: /\b(tsunade)\b/, name: 'Tsunade', group: 'notank' },
    { re: /\b(obito cuong no|cuong no|obito ss)\b/, name: 'Obito Cuồng Nộ', group: 'dps' },
    { re: /\b(uchiha obito|obito ssp|obito)\b/, name: 'Uchiha Obito (SS+)', group: 'notank' },
    { re: /\b(jin ?7|that vi|fuu)\b/, name: 'Jinchuriki Thất Vĩ (Jin7)', group: 'dps' },
    { re: /\b(jin ?9|cuu vi|jin9)\b/, name: 'Jinchuriki Cửu Vĩ (Jin9)', group: 'dps' },
    { re: /\b(hiruzen|d3|de tam)\b/, name: 'Hiruzen Hokage (D3)', group: 'dps' },
    { re: /\b(raikage|ay)\b/, name: 'A Raikage', group: 'dps' },
    { re: /\b(kazekage|kaze|gaara)\b/, name: 'Gaara Kazekage', group: 'dps' },
    { re: /\b(hebi|sasuke luu vong)\b/, name: 'Hebi Sasuke', group: 'dps' },
    { re: /\b(jin ?1|nhat vi)\b/, name: 'Jinchuriki Nhất Vĩ (Jin1)', group: 'tankcc' },
    { re: /\b(jin ?2|nhi vi|yugito)\b/, name: 'Jinchuriki Nhị Vĩ (Jin2)', group: 'tankcc' },
    { re: /\b(jin ?5|ngu vi|han)\b/, name: 'Jinchuriki Ngũ Vĩ (Jin5)', group: 'tankcc' },
    { re: /\b(jin ?6|luc vi|utakata)\b/, name: 'Jinchuriki Lục Vĩ (Jin6)', group: 'tankcc' },
    { re: /\b(jin ?8|bat vi|killer bee|bee)\b/, name: 'Jinchuriki Bát Vĩ (Jin8)', group: 'tankcc' },
    { re: /\b(jin ?10|thap vi|obito thap vi)\b/, name: 'Jinchuriki Thập Vĩ (Jin10)', group: 'tankcc' },
    { re: /\b(kabuto)\b/, name: 'Kabuto Tiên Nhân', group: 'tankcc' },
    { re: /\b(otsutsuki madara|madara luc dao|mad ld|madara ld)\b/, name: 'Ōtsutsuki Madara', group: 'tankcc' },
    { re: /\b(uchiha madara|madara chuyen sinh|madara cs|mad cs|madara|marada|madra)\b/, name: 'Uchiha Madara (Madara Chuyển Sinh)', group: 'dps' },
    { re: /\b(hashirama|d1|de nhat)\b/, name: 'Hashirama Hokage (D1)', group: 'tankcc' },
    { re: /\b(tobirama|tobirara|d2|de nhi)\b/, name: 'Tobirama Hokage (D2)', group: 'tankcc' },
    { re: /\b(minato|d4|de tu)\b/, name: 'Minato Hokage (D4)', group: 'tankcc' },
    { re: /\b(itachi)\b/, name: 'Uchiha Itachi', group: 'tankcc' },
    { re: /\b(pain)\b/, name: 'Pain', group: 'tankcc' },
    { re: /\b(konan)\b/, name: 'Konan', group: 'tankcc' },
    { re: /\b(kisame)\b/, name: 'Kisame', group: 'tankcc' },
    { re: /\b(hidan)\b/, name: 'Hidan', group: 'tankcc' },
    { re: /\b(kakuzu)\b/, name: 'Kakuzu', group: 'tankcc' },
    { re: /\b(naruto cuu vi|naruto ss)\b/, name: 'Naruto Cửu Vĩ (SS)', group: 'tankcc' },
    { re: /\b(kinkaku|ginkaku|kingin)\b/, name: 'Kinkaku - Ginkaku', group: 'tankcc' },
    { re: /\b(onoki|tsuchikage)\b/, name: 'Onoki Tsuchikage', group: 'tankcc' },
    { re: /\b(mei|mizukage)\b/, name: 'Mei Mizukage', group: 'tankcc' },
    { re: /\b(chiyo)\b/, name: 'Bà Chiyo', group: 'tankcc' }
  ];

  const BUILD_GROUP_GUIDES = {
    boss: {
      role: 'Chuyên ăn Boss',
      gems: 'Đá Né · Chính xác · Thủ rác (Pet: 9/7/3 Vĩ · Bát môn: CX + Né)',
      set: '1 Manda 50 (rút 2% HP boss) + đồ 6x/8x/9x/110 trâu nhất',
      weapon: 'Bất kỳ (tối ưu sống lâu, ưu tiên Né)'
    },
    notank: {
      role: 'Không có CC (Full Tank)',
      gems: 'Máu (HP) · Dẻo dai · Chính xác · Phòng TK · Phá kích · Chống đỡ (set 10) + ưu tiên Tam Lực / Tứ Phong Ấn',
      set: '1 Gama 50 · 3 Nhẫn 90 · 1 Ảo 90',
      weapon: 'Kabutowari (Phá kích) hoặc VIP 9 (đốt dài hơi)'
    },
    dps: {
      role: 'Full Sát Thương / DPS',
      gems: 'All-in: Công TK · Công HP · Tốc · Chính xác · Phá kích · Bạo kích (hoặc thay Công = HP + Dẻo cho bền)',
      set: '1 Gama 50 · 1 Nhẫn 90 · 1 Sên 50 · 1 Thể 90 · 1 Ảo 90 (hoặc Máu 120)',
      weapon: 'Nuibari / Hiramekarei / Kabutowari / Shibuki / Kiba'
    },
    tankcc: {
      role: 'Tank Dame có CC',
      gems: 'Máu (HP) · Dẻo dai · Chính xác · Phòng TK · Phá kích (hoặc Phòng HP) · Chống đỡ (set 10)',
      set: '1 Gama 50 · 1 Nhẫn 90 · 1 Thể 90 · 1 Ảo 9x · 1 Phòng TK 120 (hoặc 3 Thể lấy 54k máu)',
      weapon: 'Thất Kiếm Thể 9x / Samehada / VIP 9 / Kiba'
    }
  };

  function findMatchedPartners(qNorm) {
    const qExpanded = qNorm.replace(/\bjin\s*(\d+(?:\s*[,/&+]\s*\d+)+)/g, (_, nums) =>
      nums.split(/[,/&+]/).map(n => `jin${n.trim()}`).join(' ')
    );
    const seen = new Set();
    const out = [];
    for (const p of PARTNER_GEM_ALIASES) {
      if ((p.re.test(qExpanded) || p.re.test(qNorm)) && !seen.has(p.name)) {
        seen.add(p.name);
        out.push(p);
      }
    }
    return out;
  }

  function tryGemPartnerAdvisor(qNorm, rawQuery) {
    const list = findMatchedPartners(qNorm);
    if (!list.length) return null;
    const isRoadmap = /\b(5x|6x|7x|8x|9x|10x|end ?game|lo trinh|huong)\b/.test(qNorm);
    const introRoadmap = isRoadmap
      ? `🗺️ **Lộ Trình 5x → 10x+ & Build End-Game cho ${list.map(x => x.name).join(' + ')}:**\n• **5x–7x (Chuẩn bị):** Dùng tạm **Hanzo (S) + D4** hoặc **Hanzo (S) + Chiyo / Kaze** đi map & ăn boss; đúc **Lục Đạo 50** (1 Manda cho Hanzo, 3 Gama cho team); tích **Danh vọng, Tinh túy (TTLĐ/TTVT), Thẻ chiêu mộ** & nuôi sẵn **3 tướng B** truyền Keikei.\n• **8x–9x (Chuyển giao):** Đúc set **Lục Đạo 9x** theo vai trò, đẩy **Keikei lên 66 (Lv.90) → 106 (Lv.100)**.\n• **10x+ (Chi tiết Build End-Game):**\n`
      : '';
    const details = list.map(m => {
      const g = BUILD_GROUP_GUIDES[m.group];
      return `💎 **${m.name}** *(Nhóm: ${g.role})*:\n• **Đá quý:** ${g.gems}\n• **Set Lục Đạo:** ${g.set}\n• **Vũ khí:** ${g.weapon}`;
    }).join('\n\n');
    const text = `${introRoadmap}${details}\n\n*⚠️ Lưu ý: Gợi ý build đá & đồng hành chỉ mang tính tham khảo, tùy đội hình thực tế để điều chỉnh.*`;
    logQuestionToSupabase(`Build ĐH/đồ: ${list.map(x => x.name).join(', ')} (Hỏi: "${rawQuery || qNorm}")`, 'gem_build_ask', text);
    return {
      text,
      links: [
        { label: '⚔️ Xem Build Đồng hành', href: wikiHref('p40') },
        { label: '💎 Bảng 17 Dòng Đá Quý', href: wikiHref('p16') },
        { label: '🛠️ Duo Builder', href: wikiHref('p40b') }
      ]
    };
  }

  function answerQuery(rawQuery) {
    const query = String(rawQuery || '').trim();
    const qNorm = norm(query)
      .replace(/\b(marada|madra)\b/g, 'madara')
      .replace(/\b(obitp|obitto)\b/g, 'obito')
      .replace(/\b(sasuki|sasukee)\b/g, 'sasuke');
    if (!qNorm) {
      return {
        text: 'Bạn thử gõ câu hỏi nhé, ví dụ: "Jin9 +15 tốn gì?", "KK 50 lên 100", "Thất Kiếm", "đá quý" hoặc mã nhiệm vụ "B6".',
        links: []
      };
    }

    // 0. Live data calculators (Kekkei & Partner Upgrade Cost) & 2-turn gem advisor
    if (awaitingGemPartner) {
      awaitingGemPartner = false;
      const gemAns = tryGemPartnerAdvisor(qNorm, query);
      if (gemAns) return gemAns;
    }
    if (/\b(build da|ep da|lap da|tu van da|chon da|da cho)\b/.test(qNorm)) {
      const gemAns = tryGemPartnerAdvisor(qNorm, query);
      if (gemAns) return gemAns;
      awaitingGemPartner = true;
      return {
        text: '💎 Không biết bạn đang muốn **build đá cho đồng hành nào** nhỉ?\nBạn nhắn tên đồng hành (VD: `Jin9`, `Hanzo`, `Obito Cuồng Nộ`, `Kabuto`, `D4`, `Zetsu`...) để mình phân tích nhóm build và gợi ý chuẩn bộ đá cho nhé!',
        links: [
          { label: '⚔️ Mở Build Đồng hành', href: wikiHref('p40') },
          { label: '💎 Xem 17 Dòng Đá Quý', href: wikiHref('p16') }
        ]
      };
    }
    const isPetAsk = /\b(pet|linh thu|1\s*v[yi]|3\s*v[yi]|7\s*v[yi]|8\s*v[yi]|9\s*v[yi])\b/.test(qNorm) && !/\b(da quy|ep da|lap da|tu van da|set do|luc dao)\b/.test(qNorm);

    const kkAns = tryCalcKekkei(qNorm);
    if (kkAns) {
      logQuestionToSupabase(query, 'answered', kkAns.text);
      return kkAns;
    }
    const costAns = tryCalcPartnerCost(query, qNorm);
    if (costAns) {
      logQuestionToSupabase(query, 'answered', costAns.text);
      return costAns;
    }

    if (!isPetAsk && /\b(build|biuld|buil|buid|biul|huong|end ?game|5x|6x|7x|8x|9x|10x|lo trinh|len do|mix do|trang bi cho|do cho|ep do|lap do|vu khi|that kiem|da quy|ep da|lap da|len da|tu van|cach choi|loi choi|choi.*sao|dung.*sao)\b/.test(qNorm)) {
      const partnerBuildAns = tryGemPartnerAdvisor(qNorm, query);
      if (partnerBuildAns) return partnerBuildAns;
    }

    // 1. Check direct FAQ intents (using canonicalized Vietnamese slang/synonyms)
    const qIntent = canonicalizeIntentQuery(qNorm);
    for (let i = 0; i < QUICK_FAQS.length; i++) {
      const faq = QUICK_FAQS[i];
      if (faq.re.test(qIntent) || faq.re.test(qNorm)) {
        if (i > 0 && !faq.isJoke) logQuestionToSupabase(query, 'answered', faq.text);
        return { text: faq.text, links: faq.links, imgs: faq.imgs };
      }
    }

    // 1b. Semantic + fuzzy typo match across all FAQ topics (still logged as uncertain)
    const semanticFaq = findBestFaqSemantic(qNorm, qIntent);
    if (semanticFaq) {
      logQuestionToSupabase(query, 'semantic_guess', semanticFaq.text);
      return { text: semanticFaq.text, links: semanticFaq.links, imgs: semanticFaq.imgs };
    }

    const tokens = expandTokens(qNorm);
    const results = [];

    // 2. Search window.WIKI_PAGES (if loaded)
    const wikiPages = Array.isArray(window.WIKI_PAGES) ? window.WIKI_PAGES : [];
    for (const p of wikiPages) {
      const titleN = norm(p.title);
      const slugN = norm(p.slug);
      const bodyN = norm(p.bodyText || '');
      let score = 0;
      if (titleN.includes(qNorm)) score += 30;
      for (const tok of tokens) {
        if (titleN.includes(tok)) score += 12;
        else if (slugN.includes(tok)) score += 8;
        else if (bodyN.includes(tok)) score += 3;
      }
      if (score >= 6) {
        results.push({
          type: 'wiki',
          score,
          title: p.title,
          href: wikiHref(p.id),
          snippet: bestSnippet(p.bodyText || '', tokens)
        });
      }
    }

    // 3. Search window.QUESTS (if loaded)
    const quests = Array.isArray(window.QUESTS) ? window.QUESTS : [];
    for (const q of quests) {
      const codeN = norm(q.code || q.id || '');
      const titleN = norm(q.title || q.name || '');
      const descN = norm([q.requirement, q.note, (q.rewards || []).map(r => r.name).join(' ')].join(' '));
      let score = 0;
      if (codeN === qNorm || titleN.includes(qNorm)) score += 32;
      for (const tok of tokens) {
        if (codeN.includes(tok)) score += 14;
        else if (titleN.includes(tok)) score += 10;
        else if (descN.includes(tok)) score += 3;
      }
      if (score >= 10) {
        const rewardTxt = (q.rewards || []).slice(0, 3).map(r => `${r.name} ×${r.qty}`).join(', ');
        results.push({
          type: 'quest',
          score,
          title: `${q.code ? q.code + ' · ' : ''}${q.title || q.name || q.id}`,
          href: questHref(q.id),
          snippet: rewardTxt ? `Phần thưởng: ${rewardTxt}` : (q.requirement || '')
        });
      }
    }

    results.sort((a, b) => b.score - a.score);
    const top = results.slice(0, 3);

    if (top.length) {
      const lines = top.map((r, i) => `${i + 1}. **${r.title}**\n   ${r.snippet || 'Mở trang để xem chi tiết.'}`);
      const text = `Mình tìm được ${results.length} mục liên quan tới "${query}":\n\n${lines.join('\n\n')}`;
      logQuestionToSupabase(query, top[0].score < 24 ? 'weak_search' : 'search', text);
      return {
        text,
        links: top.map(r => ({
          label: `${r.type === 'quest' ? '📜' : '📖'} ${r.title.length > 26 ? r.title.slice(0, 24) + '…' : r.title}`,
          href: r.href
        }))
      };
    }

    // 4. Friendly fallback
    const fallbackLinks = [
      { label: '⚔️ Build Đồng hành', href: wikiHref('p40') },
      { label: '🛠️ Duo Builder', href: wikiHref('p40b') },
      { label: '📜 103 Nhiệm vụ', href: 'quests.html' }
    ];
    const hint = wikiPages.length
      ? 'Thử dùng từ khóa ngắn hơn (ví dụ: `jin9`, `đá quý`, `pet`, `manda`, `thất kiếm`, `code`).'
      : 'Gợi ý: ở trang **Wiki (`index.html`)**, mình có thể tra sâu toàn bộ 45 trang hướng dẫn!';
    const fbText = `🤔 Câu **"${query}"** này khó quá, **bố *éo biết** luôn á! (Nhớ là **bố của server chỉ có 1, đó là Kabuking** 😎).\n${hint}`;
    logQuestionToSupabase(query, 'unanswered', fbText);
    return {
      text: fbText,
      links: fallbackLinks
    };
  }

  function logQuestionToSupabase(query, matchType, botAnswer) {
    try {
      const clean = String(query || '').trim().slice(0, 240);
      if (clean.length < 3) return;
      const cleanAns = String(botAnswer || '').replace(/\s+/g, ' ').trim().slice(0, 380);
      const logKey = 'naruto_wiki_logged_q_v1';
      let seen = [];
      try { seen = JSON.parse(sessionStorage.getItem(logKey) || '[]'); } catch {}
      const dedupKey = `${matchType}:${clean.toLowerCase()}`;
      if (seen.includes(dedupKey)) return;
      seen.push(dedupKey);
      try { sessionStorage.setItem(logKey, JSON.stringify(seen.slice(-30))); } catch {}
      const payload = {
        question: clean,
        match_type: matchType || 'unanswered',
        bot_answer: cleanAns,
        page_path: window.location.pathname || ''
      };
      fetch('/api/chatbot-log', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch {}
  }

  function formatBotHtml(text) {
    let html = esc(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(?<!\*)\*([^*\n]+?)\*(?!\*)/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>');

    const EVENT_LINKS = [
      ['Uchiha Phản Tộc', 'p11'],
      ['Boss Akatsuki', 'p11'],
      ['Hoang mạc Lục Đạo', 'p11'],
      ['Đại chiến Làng Lá', 'p11'],
      ['Đại Chiến Làng Lá', 'p11'],
      ['Boss Bang hội', 'p11'],
      ['Đại chiến Bang hội', 'p11'],
      ['Thuyền kho báu', 'p12'],
      ['Đại Hải Trình', 'p12'],
      ['Nhẫn Giới Đại Chiến', 'p12'],
      ['Đại chiến Nhẫn giả', 'p12'],
      ['Tháp Thất Lạc', 'p12'],
      ['Nông trại', 'p12'],
      ['Mèo thần tài', 'p12'],
      ['Mèo may mắn', 'p12'],
      ['Bí cảnh Lục Đạo', 'p12'],
      ['Hành trình Nhẫn giả', 'p12'],
      ['Con đường Hokage', 'p12'],
      ['Đấu liên máy chủ', 'p12'],
      ['Đấu trường', 'p12'],
      ['Shop Sự Kiện', 'p25'],
      ['Shop Thiên Địa', 'p26'],
      ['Shop Nguyên liệu', 'p27'],
      ['Shop Mỹ Thực', 'p28'],
      ['Shop Chiêu Mộ', 'p34'],
      ['Gói Trăng non', 'p25'],
      ['Gói Trăng tròn', 'p25'],
      ['Gói Bình minh', 'p25'],
      ['Gói Hoàng hôn', 'p25'],
      ['Gói Hyuga', 'p25'],
      ['Cừu béo', 'p10c'],
      ['Phó bản Tinh Anh', 'p12'],
      ['Phó bản cốt truyện', 'p12'],
      ['Duo Builder', 'p40b']
    ];
    const placeholders = [];
    for (const [label, pid] of EVENT_LINKS) {
      const safe = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(?<![\\p{L}\\p{N}])(${safe})(?![\\p{L}\\p{N}])`, 'giu');
      html = html.replace(re, (m) => {
        const idx = placeholders.length;
        placeholders.push(`<a class="nw-bot-inline-link" href="${esc(wikiHref(pid))}" title="Mở trang hướng dẫn">${m} ↗</a>`);
        return `\u0000BL${idx}\u0000`;
      });
    }
    return html.replace(/\u0000BL(\d+)\u0000/g, (_, i) => placeholders[Number(i)] || '');
  }

  function loadHistory() {
    try {
      const arr = JSON.parse(localStorage.getItem(SS_KEY) || sessionStorage.getItem(SS_KEY) || '[]');
      if (Array.isArray(arr) && arr.length) return arr.slice(-40);
    } catch {}
    return [
      {
        role: 'bot',
        text: 'Xin chào! Mình là **Trợ lý Naruto Wiki**. Bạn cần tra cứu **build đồng hành**, **Thất Kiếm**, **đá quý**, **Huyết kế**, **code**, hay **nhiệm vụ** nào?',
        links: [
          { label: '⚔️ Build Đồng hành', href: wikiHref('p40') },
          { label: '🛠️ Duo Builder', href: wikiHref('p40b') }
        ]
      }
    ];
  }

  function saveHistory(arr) {
    try {
      localStorage.setItem(SS_KEY, JSON.stringify(arr.slice(-40)));
    } catch {}
  }

  function getFollowUpSuggestions(lastQuery) {
    const qn = norm(lastQuery || '').replace(/\b(marada|madra)\b/g, 'madara');
    const matched = findMatchedPartners(qn);
    if (matched.length) {
      const pName = matched[0].name.replace(/\s*\([^)]*\)/g, '').trim();
      return [
        `Đá quý cho ${pName}?`,
        `${pName} +20 tốn gì?`,
        `Build hướng end game ${pName}`
      ];
    }
    if (/(tan thu|main|doi hinh|moi choi|lv|level|exp|cay)/.test(qn)) {
      return ['Kiếm bạc ở đâu?', 'Đúc đồ Lv.50 thế nào?', 'Giftcode mới nhất?'];
    }
    if (/(da quy|kham da|set da|ep ngoc|ngoc)/.test(qn)) {
      return ['Set đá là gì, nên giữ mấy set?', 'Đá quý cho Jin9?', 'Build hướng Tank Dame?'];
    }
    if (/(than khi|trang bi|90|9x|nhan 90|that kiem|do vang)/.test(qn)) {
      return ['1 nhẫn 90 là gì?', 'Thất Kiếm chọn cây nào?', 'Đá quý nên ép loại nào?'];
    }
    if (/(cam thuat|kinjutsu|ky nang|kenkei|kk|bat mon)/.test(qn)) {
      return ['Mở ô Cấm thuật 3 ở đâu?', 'Điểm kỹ năng kiếm ở đâu?', 'KK 0 lên 100 tốn gì?'];
    }
    if (/(bac|le kim|lk|chieu mo|su kien|goi|cuu beo|ramen)/.test(qn)) {
      return ['Các gói Shop Sự Kiện?', 'Cừu béo đi sao cho lời?', 'Kiếm điểm chiêu mộ ở đâu?'];
    }
    if (/(pet|linh thu|susanoo|vi thu)/.test(qn)) {
      return ['Bug Linh thú quả thế nào?', 'Pet Susanoo có gì?', '1 Vĩ vs 7 Vĩ dùng cho ai?'];
    }
    return ['Đá quý cho tướng nào?', 'Thất Kiếm chọn cây nào?', 'Cừu béo đi thế nào?'];
  }

  function init() {
    if (document.getElementById('nwBotFab')) return;

    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'nwBotFab';
    fab.className = 'nw-bot-fab';
    fab.setAttribute('aria-label', 'Mở trợ lý Naruto Wiki');
    fab.innerHTML = `<span class="nw-bot-fab-icon" aria-hidden="true">💬</span><span class="nw-bot-fab-label">Hỏi Wiki</span>`;

    const panel = document.createElement('div');
    panel.id = 'nwBotPanel';
    panel.className = 'nw-bot-panel';
    panel.hidden = true;
    panel.innerHTML = `
      <div class="nw-bot-head">
        <div class="nw-bot-title-wrap">
          <div class="nw-bot-avatar" aria-hidden="true">忍</div>
          <div>
            <div class="nw-bot-title">Trợ lý Naruto Wiki</div>
            <div class="nw-bot-sub">Tra cứu nhanh Wiki &amp; Nhiệm vụ</div>
          </div>
        </div>
        <div class="nw-bot-head-actions">
          <button type="button" class="nw-bot-icon-btn" id="nwBotClear" title="Xóa lịch sử chat" aria-label="Xóa lịch sử chat">🗑</button>
          <button type="button" class="nw-bot-icon-btn" id="nwBotClose" title="Đóng" aria-label="Đóng">&times;</button>
        </div>
      </div>
      <div class="nw-bot-msgs" id="nwBotMsgs"></div>
      <div class="nw-bot-chips" id="nwBotChips">
        ${SUGGESTIONS.map(s => `<button type="button" class="nw-bot-chip" data-q="${esc(s)}">${esc(s)}</button>`).join('')}
      </div>
      <form class="nw-bot-form" id="nwBotForm">
        <input type="text" class="nw-bot-input" id="nwBotInput" placeholder="Nhập câu hỏi (vd: Jin9 build sao?)" autocomplete="off" />
        <button type="submit" class="nw-bot-send">Gửi</button>
      </form>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const msgsEl = document.getElementById('nwBotMsgs');
    const chipsEl = document.getElementById('nwBotChips');
    const inputEl = document.getElementById('nwBotInput');
    let history = loadHistory();

    function renderChips() {
      if (!chipsEl) return;
      const lastUser = [...history].reverse().find(m => m.role === 'user');
      if (lastUser) {
        const followUps = getFollowUpSuggestions(lastUser.text);
        chipsEl.classList.add('is-compact');
        chipsEl.innerHTML = followUps.map(s => `<button type="button" class="nw-bot-chip" data-q="${esc(s)}">↳ ${esc(s)}</button>`).join('');
      } else {
        chipsEl.classList.remove('is-compact');
        chipsEl.innerHTML = SUGGESTIONS.map(s => `<button type="button" class="nw-bot-chip" data-q="${esc(s)}">${esc(s)}</button>`).join('');
      }
    }

    function renderMsgs() {
      msgsEl.innerHTML = history.map(m => {
        const imgsHtml = Array.isArray(m.imgs) && m.imgs.length
          ? `<div class="nw-bot-imgs">${m.imgs.map(im => `<a class="nw-bot-img-card" href="${esc(im.src)}" target="_blank" rel="noopener" title="Bấm xem ảnh lớn"><img src="${esc(im.src)}" alt="${esc(im.alt || '')}" loading="lazy" />${im.alt ? `<span class="nw-bot-img-cap">${esc(im.alt)}</span>` : ''}</a>`).join('')}</div>`
          : '';
        const linksHtml = Array.isArray(m.links) && m.links.length
          ? `<div class="nw-bot-links">${m.links.map(l => {
              const isExt = /^https?:\/\//i.test(l.href || '');
              return `<a class="nw-bot-link" href="${esc(l.href)}"${isExt ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(l.label)}</a>`;
            }).join('')}</div>`
          : '';
        return `<div class="nw-bot-msg ${m.role === 'user' ? 'user' : 'bot'}">${m.role === 'user' ? esc(m.text) : formatBotHtml(m.text)}${imgsHtml}${linksHtml}</div>`;
      }).join('');
      msgsEl.scrollTop = msgsEl.scrollHeight;
      renderChips();
    }

    function setOpen(open) {
      panel.hidden = !open;
      try { sessionStorage.setItem(OPEN_KEY, open ? '1' : '0'); } catch {}
      if (open) {
        renderMsgs();
        setTimeout(() => inputEl.focus(), 60);
      }
    }

    function ask(text) {
      const q = String(text || '').trim();
      if (!q) return;
      history.push({ role: 'user', text: q });
      const ans = answerQuery(q);
      history.push({ role: 'bot', text: ans.text, links: ans.links, imgs: ans.imgs });
      saveHistory(history);
      renderMsgs();
    }

    fab.addEventListener('click', () => setOpen(panel.hidden));
    document.getElementById('nwBotClose').addEventListener('click', () => setOpen(false));
    document.getElementById('nwBotClear').addEventListener('click', () => {
      try { localStorage.removeItem(SS_KEY); sessionStorage.removeItem(SS_KEY); } catch {}
      history = loadHistory();
      renderMsgs();
    });
    document.getElementById('nwBotForm').addEventListener('submit', e => {
      e.preventDefault();
      const q = inputEl.value;
      inputEl.value = '';
      ask(q);
    });
    document.getElementById('nwBotChips').addEventListener('click', e => {
      const btn = e.target.closest('.nw-bot-chip');
      if (btn) ask(btn.dataset.q);
    });
    msgsEl.addEventListener('click', e => {
      const link = e.target.closest('.nw-bot-link');
      if (link && isWikiPage() && link.getAttribute('href').startsWith('#page-')) {
        if (window.innerWidth <= 560) setOpen(false);
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !panel.hidden) setOpen(false);
    });

    try {
      if (sessionStorage.getItem(OPEN_KEY) === '1') setOpen(true);
    } catch {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  if ('serviceWorker' in navigator && /^https?:/.test(window.location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
