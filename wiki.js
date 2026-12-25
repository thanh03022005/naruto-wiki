(() => {
  'use strict';

  const LS_THEME_KEY = 'ninja_quest_theme_v1';
  const LS_PARTNER_COSTS_KEY = 'ninja_quest_partner_costs_v1';
  const CATS = window.WIKI_CATEGORIES || [];
  const PAGES = window.WIKI_PAGES || [];
  const Sync = window.GuideSync || null;

  const SLUG_TO_TIER = {
    'chiêu-mộ-đồng-hành/đồng-hành-a': 'A',
    'chiêu-mộ-đồng-hành/đồng-hành-s': 'S',
    'chiêu-mộ-đồng-hành/đồng-hành-ss': 'SS',
    'chiêu-mộ-đồng-hành/đồng-hành-sss': 'SSS'
  };
  const ANALYSIS_CHAR_MAP = {
    'phân-tích-đồng-hành/phân-tích-hanzo-s': { name: 'HANZO', tier: 'S' },
    'phân-tích-đồng-hành/phân-tích-hebi-sasuke': { name: 'HEBI SASUKE', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-hidan': { name: 'HIDAN', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-jin1': { name: 'JINCHURIKI NHẤT VĨ', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-jin2': { name: 'JINCHURIKI NHỊ VĨ', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-jin3': { name: 'JINCHURIKI TAM VĨ', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-jin4': { name: 'JINCHURIKI TỨ VĨ', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-jin5': { name: 'JINCHURIKI NGŨ VĨ', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-jin6': { name: 'JINCHURIKI LỤC VĨ', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-jin7': { name: 'JINCHURIKI THẤT VĨ', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-jin8': { name: 'JINCHURIKI BÁT VĨ', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-jin9': { name: 'JINCHURIKI CỬU VĨ', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-jin10': { name: 'JINCHURIKI THẬP VĨ', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-kabuto': { name: 'KABUTO TIÊN NHÂN HOÀN CHỈNH', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-uchiha-madara': { name: 'UCHIHA MADARA', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-otsutsuki-madara': { name: 'ŌTSUTSUKI MADARA', tier: 'SSS' },
    'phân-tích-đồng-hành/phân-tích-uchiha-obito': { name: 'UCHIHA OBITO', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-obito-cuồng-nộ': { name: 'OBITO CUỒNG NỘ', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-d4': { name: 'D4', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-naruto-cửu-vĩ': { name: 'NARUTO CỬU VĨ', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-kinkaku-ginkaku': { name: 'KINKAKU- GINKAKU', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-bà-già-chiyo': { name: 'BÀ GIÀ CHIYO', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-hashirama-d1': { name: 'HASHIRAMA- HOKAGE', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-tobirama-d2': { name: 'TOBIRARA- HOKAGE', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-hiruzen-d3': { name: 'HIRUZEN- HOKAGE', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-tsunade-hokage': { name: 'TSUNADE- HOKAGE', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-onoki-tsuchikage': { name: 'ONOKI- TSUCHIKAGE', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-a-raikage': { name: 'A- RAIKACE', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-mei-mizukage': { name: 'MEI- MIZUKACE', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-gaara-kazekage': { name: 'GAARA- KAZEKAGE', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-pain-yahiko': { name: 'PAIN YAHIKO', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-kakuzu': { name: 'KAKUZU', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-deidara': { name: 'DEIDARA', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-tobi': { name: 'TOBI', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-konan': { name: 'KONAN', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-kisame': { name: 'KISAME', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-uchiha-itachi': { name: 'UCHIHA ITACHI', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-zetsu': { name: 'ZETSU', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-sasori': { name: 'SASORI', tier: 'SS' },
    'phân-tích-đồng-hành/phân-tích-pain-lục-đạo': { name: 'PAIN LỤC ĐẠO', tier: 'SS' }
  };
  const NON_CHAR_HEADINGS = new Set([
    'ĐỒNG HÀNH A', 'ĐỒNG HÀNH S', 'ĐỒNG HÀNH SS', 'ĐỒNG HÀNH SSS',
    'QUAY LẠI', 'TRANG KẾ', 'TRANG ĐẦU', 'KỸ NĂNG', 'THIÊN PHÚ',
    'CHIÊU MỘ ĐỒNG HÀNH', 'KAGE', 'AKATSUKI'
  ]);
  const AKATSUKI_SS = new Set([
    'PAIN YAHIKO', 'KAKUZU', 'DEIDARA', 'TOBI', 'HIDAN',
    'KONAN', 'KISAME', 'UCHIHA ITACHI', 'ZETSU', 'SASORI', 'PAIN LỤC ĐẠO'
  ]);

  function getPartnerRuleProfile(tier, charName) {
    const t = String(tier || 'S').toUpperCase();
    const up = String(charName || '').trim().toUpperCase();
    const scrollName = `Cuộn (${t})`;
    const base = ['Danh vọng', 'Điểm biến thân', scrollName];

    if (t === 'A' || t === 'S') {
      return {
        profileKey: `tier:${t}`,
        label: `Hạng ${t} (chung)`,
        special: false,
        materials: base,
        note: `Đồng hành hạng ${t} dùng chung: Danh vọng, Điểm biến thân và ${scrollName}.`
      };
    }
    if (t === 'SS') {
      if (AKATSUKI_SS.has(up) || up === 'ITACHI' || up === 'PAIN') {
        return {
          profileKey: 'tier:SS-AKATSUKI',
          label: 'Hạng SS · Akatsuki',
          special: true,
          materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SS)', 'Tinh túy lục đạo', 'Thẻ chiêu mộ đồng đội S ngẫu nhiên'],
          note: 'Nhóm Akatsuki (SS, Lv 71→95): tốn Tinh túy lục đạo (50/bậc, tổng 23.250) + mỗi bậc thêm 1 bản sao + 2 Thẻ đồng đội S ngẫu nhiên.'
        };
      }
      if (up === 'NARUTO CỬU VĨ' || up === 'NARUTO CHAKRA CỬU VĨ' || up === 'OBITO CUỒNG NỘ' || up === 'HEBI SASUKE' || up === 'SASUKE LƯU VONG') {
        return {
          profileKey: 'tier:SS-LUCDAO-50',
          label: 'Hạng SS · Lục Đạo (50 TTLĐ)',
          special: true,
          materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SS)', 'Tinh túy lục đạo'],
          note: 'Nhóm SS Lục Đạo 50 (Naruto Cửu Vĩ, Obito Cuồng Nộ, Sasuke Lưu Vong): dùng Tinh túy lục đạo (50/bậc).'
        };
      }
      if (up === 'KINKAKU- GINKAKU' || up === 'KINKAKU VÀ GINKAKU') {
        return {
          profileKey: 'char:SS:KINKAKU- GINKAKU',
          label: 'Hạng SS · Kinkaku & Ginkaku',
          special: true,
          materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SS)', 'Tinh túy lục đạo', 'Thẻ chiêu mộ đồng đội S ngẫu nhiên'],
          note: 'Kinkaku & Ginkaku (SS): mỗi bậc cần thêm Naruto Chakra Cửu Vĩ (SS+5) + 2 Thẻ đồng đội S ngẫu nhiên.'
        };
      }
      if (up === 'MINATO- HOKAGE' || up === 'MINATO NAMIKAZE' || up === 'HIRUZEN- HOKAGE' || up === 'SARUTOBI HIRUZEN' || up === 'TOBIRARA- HOKAGE' || up === 'TOBIRAMA SENJU' || up === 'HASHIRAMA- HOKAGE' || up === 'HASHIRAMA SENJU' || up === 'UCHIHA OBITO') {
        const canonMap = {
          'MINATO NAMIKAZE': 'MINATO- HOKAGE',
          'SARUTOBI HIRUZEN': 'HIRUZEN- HOKAGE',
          'TOBIRAMA SENJU': 'TOBIRARA- HOKAGE',
          'HASHIRAMA SENJU': 'HASHIRAMA- HOKAGE'
        };
        const canon = canonMap[up] || up;
        return {
          profileKey: charCostKey('SS', canon),
          label: 'Hạng SSP (SS+)',
          special: true,
          materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SS)', 'Tinh túy vĩ thú'],
          note: 'Đồng hành SSP (SS+): dùng Cuộn (SS) + Tinh túy vĩ thú (mỗi nhân vật có bảng giá riêng).'
        };
      }
      return {
        profileKey: 'tier:SS',
        label: 'Hạng SS · Kage / Thường',
        special: false,
        materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SS)', 'Tinh túy lục đạo'],
        note: 'Nhóm Kage SS / SS thường: tốn Tinh túy lục đạo (100/bậc) + Điểm chiêu mộ + Danh vọng.'
      };
    }
    if (t === 'SSS') {
      if (up.includes('KABUTO')) {
        return {
          profileKey: 'char:SSS:KABUTO TIÊN NHÂN HOÀN CHỈNH',
          label: 'Hạng SSS · Kabuto Tiên Nhân',
          special: true,
          materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SSS)', 'Tinh túy lục đạo', 'Tinh túy vĩ thú', 'Thẻ chiêu mộ đồng đội S ngẫu nhiên'],
          note: 'Kabuto Tiên Nhân (Lv 108→115): tốn cả Tinh túy lục đạo (50/bậc) + Tinh túy vĩ thú (50/bậc) + 6 Thẻ S + Tobirama Senju (SSP+10) cố định mỗi bậc.'
        };
      }
      if (up.includes('ŌTSUTSUKI') || up.includes('LỤC ĐẠO')) {
        return {
          profileKey: 'char:SSS:ŌTSUTSUKI MADARA',
          label: 'Hạng SSS · Madara Lục Đạo',
          special: true,
          materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SSS)', 'Tinh túy vĩ thú', 'Thẻ chiêu mộ đồng đội S ngẫu nhiên'],
          note: 'Madara Lục Đạo (Lv 113→120): mỗi bậc cần 8 Thẻ đồng đội S + Uchiha Obito (SSP+25) cố định.'
        };
      }
      if (up.includes('MADARA')) {
        return {
          profileKey: 'char:SSS:UCHIHA MADARA',
          label: 'Hạng SSS · Uchiha Madara',
          special: true,
          materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SSS)', 'Tinh túy vĩ thú', 'Thẻ chiêu mộ đồng đội S ngẫu nhiên'],
          note: 'Uchiha Madara (Lv 110→118): mỗi bậc cần 7 Thẻ đồng đội S + Hashirama Senju (SSP+20) cố định.'
        };
      }
      if (up.includes('THẬP VĨ')) {
        return {
          profileKey: 'char:SSS:JINCHURIKI THẬP VĨ',
          label: 'Hạng SSS · Obito Thập Vĩ',
          special: true,
          materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SSS)', 'Tinh túy vĩ thú'],
          note: 'Obito Thập Vĩ (Lv 95→110): KHÔNG tốn Thẻ S, Cuộn (SSS) từ 2→31 + Pain (SS+25) cố định mỗi bậc.'
        };
      }
      if (up.includes('CỬU VĨ')) {
        return {
          profileKey: 'char:SSS:JINCHURIKI CỬU VĨ',
          label: 'Hạng SSS · Naruto Cửu Vĩ',
          special: true,
          materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SSS)', 'Tinh túy vĩ thú', 'Thẻ chiêu mộ đồng đội S ngẫu nhiên'],
          note: 'Naruto Cửu Vĩ (Lv 95→110): mỗi bậc cần 5 Thẻ đồng đội S + Hashirama Senju (SSP+10) cố định.'
        };
      }
      const jinReqMap = {
        'NHẤT VĨ': 'Minato Namikaze (SSP+10)',
        'NHỊ VĨ': 'Hidan (SS+10)',
        'TAM VĨ': 'Deidara (SS+10)',
        'TỨ VĨ': 'Kisame (SS+10)',
        'NGŨ VĨ': 'Konan (SS+10)',
        'LỤC VĨ': 'Súc Sinh Đạo (S+10)',
        'THẤT VĨ': 'Nhân Gian Đạo (S+10)',
        'BÁT VĨ': 'Tu La Đạo (S+10)'
      };
      const jinKey = Object.keys(jinReqMap).find(k => up.includes(k));
      const jinReq = jinKey ? ` · Đồng hành phụ cố định mỗi bậc: ${jinReqMap[jinKey]}.` : '';
      return {
        profileKey: 'tier:SSS',
        label: 'Hạng SSS · 8 Jinchuriki thường',
        special: false,
        materials: ['Danh vọng', 'Điểm chiêu mộ', 'Cuộn (SSS)', 'Tinh túy vĩ thú', 'Thẻ chiêu mộ đồng đội S ngẫu nhiên'],
        note: `Nhóm 8 Jinchuriki thường (Lv 95→110): 4 Thẻ S/bậc, Cuộn SSS (1→30), TTVT (100→3.000)${jinReq}`
      };
    }
    return { profileKey: `tier:${t}`, label: `Hạng ${t}`, special: false, materials: base, note: '' };
  }

  const params = new URLSearchParams(window.location.search);
  const isReadonly = params.get('readonly') === '1';
  const qsSuffix = isReadonly ? '?readonly=1' : '';

  // Backward compatibility: redirect old #quest-XXX links to quests.html#quest-XXX
  const rawHash = decodeURIComponent(window.location.hash || '');
  if (/^#quest-/.test(rawHash)) {
    window.location.replace(`quests.html${qsSuffix}${rawHash}`);
    return;
  }

  const HUB_SLUGS = new Set([
    'thông-tin-cơ-bản',
    'shop',
    'chiêu-mộ-đồng-hành',
    'phân-tích-đồng-hành'
  ]);
  const SUBGROUP_SLUGS = new Set([
    'thông-tin-cơ-bản/hướng-dẫn-đăng-ký',
    'shop/đấu-trường-đồ-lục-đạo'
  ]);
  const CAT_ICONS = {
    home: '🏠',
    info: '📘',
    shop: '🛒',
    recruit: '🎴',
    analysis: '📊',
    khac: '📄'
  };

  const state = {
    activeId: PAGES[0]?.id || '',
    search: '',
    mediaTab: 'all', // 'all' | 'text' | 'imgs' | 'vids' | 'links'
    showAllImgs: false,
    openCats: new Set(['home']),
    allCatsOpen: false,
    lbImages: [],
    lbIndex: 0,
    partnerCosts: {}, // { 'tier:SS': {...}, 'char:SS:UCHIHA OBITO': {...} }
    partnerRemoteReady: false,
    partnerModal: { open: false, tier: 'SS', charName: '', tab: 'view', calcFrom: 0, calcTo: 0, editMode: 'tier' },
    charFilter: { q: '', group: 'all', traits: new Set() },
    duoBuilder: {
      a: { tier: 'SS', name: 'OBITO CUỒNG NỘ', fromLv: 0, toLv: 25, curKk: 0, tps: new Set([1, 2, 3, 4]) },
      b: { tier: 'SS', name: 'TOBI', fromLv: 0, toLv: 20, curKk: 0, tps: new Set([1, 2, 3, 4]) }
    }
  };

  const pageHashMatch = rawHash.match(/^#page-(.+)$/);
  if (pageHashMatch && PAGES.some(p => p.id === pageHashMatch[1])) {
    state.activeId = pageHashMatch[1];
  }
  const initialPage = PAGES.find(p => p.id === state.activeId);
  if (initialPage) state.openCats.add(initialPage.category);

  // ==================== HELPERS ====================
  const esc = s => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const norm = s => String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

  const safeUrl = raw => {
    const u = String(raw || '').trim();
    if (!u) return '';
    if (/^https?:\/\//i.test(u)) return u;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(u)) return u;
    return '';
  };

  function showToast(msg) {
    const el = document.getElementById('wikiToast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  const numFmt = new Intl.NumberFormat('vi-VN');
  const fmtNum = n => numFmt.format(Number(n) || 0);

  function tierCostKey(tier) {
    return `tier:${String(tier || 'S').toUpperCase()}`;
  }
  function charCostKey(tier, name) {
    return `char:${String(tier || 'S').toUpperCase()}:${String(name || '').trim().toUpperCase()}`;
  }
  function getEffectivePartnerCost(tier, charName) {
    const cKey = charCostKey(tier, charName);
    const custom = state.partnerCosts[cKey];
    if (custom && Array.isArray(custom.tiers) && custom.tiers.length) {
      return { source: 'special', costKey: cKey, data: custom };
    }
    const profile = getPartnerRuleProfile(tier, charName);
    const remoteProf = state.partnerCosts[profile.profileKey];
    const profData = (remoteProf && Array.isArray(remoteProf.tiers) && remoteProf.tiers.length)
      ? remoteProf
      : (window.DEFAULT_PARTNER_COSTS?.[profile.profileKey] || window.DEFAULT_PARTNER_COSTS?.[cKey]);
    if (profData && Array.isArray(profData.tiers) && profData.tiers.length) {
      return { source: profile.special ? 'group' : 'tier', costKey: profile.profileKey, data: profData, profile };
    }
    const tKey = tierCostKey(tier);
    const shared = profile.special ? null : state.partnerCosts[tKey];
    return { source: profile.special ? 'group' : 'tier', costKey: profile.profileKey, data: shared || { costKey: profile.profileKey, kind: 'tier', tier, tiers: [] }, profile };
  }
  function hasSpecialCost(tier, charName) {
    const custom = state.partnerCosts[charCostKey(tier, charName)];
    if (custom && Array.isArray(custom.tiers) && custom.tiers.length) return true;
    return getPartnerRuleProfile(tier, charName).special;
  }
  function isCharacterSectionTitle(title, pageTier, hasNextImg) {
    if (!title || !pageTier) return false;
    const up = title.trim().toUpperCase();
    if (NON_CHAR_HEADINGS.has(up)) return false;
    if (pageTier === 'A' && up === 'TEMARI') return true;
    const isUpper = title.length >= 2 && title.length <= 45 && /^[A-ZÀ-ỸŌ0-9\s\-+()./]+$/.test(title) && /[A-ZÀ-ỸŌ]/.test(title);
    return isUpper && hasNextImg;
  }

  function loadLocalPartnerCosts() {
    try {
      const obj = JSON.parse(localStorage.getItem(LS_PARTNER_COSTS_KEY) || '{}');
      state.partnerCosts = (obj && typeof obj === 'object') ? obj : {};
    } catch {
      state.partnerCosts = {};
    }
  }
  function saveLocalPartnerCosts() {
    localStorage.setItem(LS_PARTNER_COSTS_KEY, JSON.stringify(state.partnerCosts));
  }
  async function initPartnerCostsSync() {
    if (!Sync || !Sync.isConfigured() || !Sync.hasSdk() || typeof Sync.fetchPartnerCosts !== 'function') {
      return;
    }
    try {
      const remote = await Sync.fetchPartnerCosts();
      state.partnerCosts = remote || {};
      state.partnerRemoteReady = true;
      renderArticle();
      if (state.partnerModal.open) renderPartnerModal();
      Sync.subscribePartnerCostsRealtime(evt => {
        if (!evt || !evt.costKey) return;
        if (evt.type === 'DELETE') delete state.partnerCosts[evt.costKey];
        else if (evt.entry) state.partnerCosts[evt.costKey] = evt.entry;
        renderArticle();
        if (state.partnerModal.open) renderPartnerModal();
      });
    } catch (err) {
      console.warn('partner_upgrade_costs table not ready yet:', err?.message || err);
      state.partnerRemoteReady = false;
    }
  }

  const NAV_NOISE = new Set([
    'naruto wiki', 'trang chủ', 'lộ trình chơi game - bản dễ hiểu',
    'nạp xèng ( code )', 'thông tin cơ bản', 'shop', 'more', 'chiêu mộ đồng hành',
    'phân tích đồng hành', 'bắt đầu tu luyện', 'đấu trường ( đồ lục đạo )'
  ]);

  function cleanBodyLines(page) {
    const raw = String(page.bodyText || '').replace(/\r\n/g, '\n');
    const lines = raw.split('\n');
    let i = 0;
    const titleLow = page.title.trim().toLowerCase();
    while (i < Math.min(lines.length, 16)) {
      const t = lines[i].trim().toLowerCase().replace(/\u00a0/g, ' ');
      if (!t || NAV_NOISE.has(t) || (i > 0 && t === titleLow)) i++;
      else break;
    }
    return lines.slice(i).map(l => l.replace(/\u00a0/g, ' ').trim()).filter(Boolean);
  }

  function isHeadingLine(line, headingSet) {
    if (headingSet.has(line.toLowerCase())) return true;
    if (line.length >= 4 && line.length <= 72 && /^[A-ZÀ-Ỹ0-9\s\-+()/:&?.,]+$/.test(line) && /[A-ZÀ-Ỹ]/.test(line)) {
      return true;
    }
    if (/^\d+\s*\/\s*-?\s+/.test(line) && line.length <= 90) return true;
    return false;
  }

  function normalizeEmbedSrc(iframe) {
    const raw = String(iframe?.src || '').trim();
    if (!raw) return '';
    const yt = raw.match(/youtube\.com\/embed\/([A-Za-z0-9_-]{11})/);
    if (yt) return `https://www.youtube.com/embed/${yt[1]}?rel=0`;
    return /^https?:\/\//i.test(raw) ? raw : '';
  }

  /**
   * Renders blocks in 100% exact top-to-bottom order, grouped into modern section cards!
   * Works both for pages with `page.blocks` (text + inline imgs + inline videos)
   * AND for text-only fallback mode.
   */
  function renderStructuredSections(page, blocksInput) {
    const headingSet = new Set((page.headings || []).map(h => String(h || '').trim().toLowerCase()).filter(Boolean));
    const titleLow = page.title.trim().toLowerCase();
    const isDonatePage = page.slug === 'nạp-xèng-code';
    const pageTier = SLUG_TO_TIER[page.slug] || '';

    const srcToLbIdx = new Map();
    state.lbImages.forEach((im, i) => srcToLbIdx.set(im.src, i));

    // Group sequential blocks into sections (a new section begins at each heading)
    const sections = [];
    let current = { id: 'sec-0', title: null, items: [], isChar: false };
    let started = false;

    for (let bi = 0; bi < blocksInput.length; bi++) {
      const b = blocksInput[bi];
      if (!b || !b.type) continue;
      if (b.type === 'img' || b.type === 'video') {
        started = true;
        current.items.push(b);
        continue;
      }
      const line = String(b.text || '').replace(/\u00a0/g, ' ').trim();
      if (!line) continue;
      const low = line.toLowerCase();
      if (!started && (NAV_NOISE.has(low) || low === titleLow)) continue;
      started = true;

      if (b.type === 'heading' || isHeadingLine(line, headingSet)) {
        if (current.title !== null || current.items.length > 0) {
          sections.push(current);
        }
        const nextIsImg = blocksInput[bi + 1]?.type === 'img' || (blocksInput[bi + 1]?.type === 'text' && blocksInput[bi + 2]?.type === 'img');
        const isChar = isCharacterSectionTitle(line, pageTier, nextIsImg);
        current = { id: `sec-${sections.length + 1}`, title: line, items: [], isChar };
      } else {
        current.items.push({ type: 'text', text: line });
      }
    }
    if (current.title !== null || current.items.length > 0) {
      sections.push(current);
    }

    const toc = [];
    const cardsHtml = sections.map((sec, sIdx) => {
      const bodyParts = [];
      let bulletBuf = [];
      let codeBuf = [];
      let imgBuf = [];
      let vidBuf = [];
      const inCodeSec = isDonatePage && sec.title && /NHẬP CODE/i.test(sec.title);

      const flushBullets = () => {
        if (bulletBuf.length) {
          bodyParts.push(`<ul class="w-list">${bulletBuf.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`);
          bulletBuf = [];
        }
      };
      const flushCodes = () => {
        if (codeBuf.length) {
          let used = new Set();
          try { used = new Set(JSON.parse(localStorage.getItem('naruto_used_codes_v1') || '[]')); } catch {}
          bodyParts.push(`<div class="wiki-codes-grid">${codeBuf.map(c => {
            const isUsed = used.has(c);
            return `
            <div class="wiki-code-card ${isUsed ? 'is-used' : ''}">
              <label class="code-used-lbl" title="Đánh dấu code đã nhập">
                <input type="checkbox" class="code-used-cb" data-code="${esc(c)}" ${isUsed ? 'checked' : ''} />
                <code>${esc(c)}</code>
              </label>
              <button type="button" class="btn btn-sm btn-ghost" data-copycode="${esc(c)}">Copy</button>
            </div>`;
          }).join('')}</div>`);
          codeBuf = [];
        }
      };
      const flushImgs = () => {
        if (!imgBuf.length) return;
        const renderImg = im => {
          const lbIdx = srcToLbIdx.has(im.src) ? srcToLbIdx.get(im.src) : 0;
          return `
            <figure class="wiki-inline-img">
              <img src="${esc(im.src)}" alt="${esc(im.alt || sec.title || page.title)}" loading="lazy" data-lbidx="${lbIdx}" title="Bấm để phóng to" />
              <span class="wiki-inline-img-cap">Ảnh #${lbIdx + 1} · Bấm để phóng to</span>
            </figure>`;
        };
        if (imgBuf.length === 1) {
          bodyParts.push(renderImg(imgBuf[0]));
        } else {
          bodyParts.push(`<div class="wiki-inline-img-row">${imgBuf.map(renderImg).join('')}</div>`);
        }
        imgBuf = [];
      };
      const flushVids = () => {
        if (!vidBuf.length) return;
        const renderVid = v => `
          <div class="wiki-inline-video">
            <div class="wiki-vid-head">
              <span>🎬 ${esc(v.title || 'Video hướng dẫn')}</span>
              <a href="${esc(v.embSrc.replace('/embed/', '/watch?v='))}" target="_blank" rel="noopener noreferrer">Mở ↗</a>
            </div>
            <div class="video-frame"><iframe src="${esc(v.embSrc)}" title="${esc(v.title || 'Video')}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
          </div>`;
        if (vidBuf.length === 1) {
          bodyParts.push(renderVid(vidBuf[0]));
        } else {
          bodyParts.push(`<div class="wiki-inline-video-row">${vidBuf.map(renderVid).join('')}</div>`);
        }
        vidBuf = [];
      };

      for (const item of sec.items) {
        if (item.type === 'img') {
          const src = safeUrl(item.src);
          if (!src) continue;
          flushBullets(); flushCodes(); flushVids();
          imgBuf.push({ src, alt: item.alt || null });
          continue;
        }
        flushImgs();

        if (item.type === 'video') {
          const embSrc = normalizeEmbedSrc(item);
          if (!embSrc) continue;
          flushBullets(); flushCodes();
          vidBuf.push({ embSrc, title: item.title || '' });
          continue;
        }
        flushVids();

        const line = item.text;
        if (inCodeSec) {
          const cm = line.match(/^\d+\.\s*([A-Za-z0-9\-_]+)$/);
          if (cm) { codeBuf.push(cm[1]); continue; }
          flushCodes();
        }
        const bm = line.match(/^[-*•]\s+(.+)$/);
        if (bm) { bulletBuf.push(bm[1]); continue; }
        flushBullets();

        const sm = line.match(/^(Bước\s+\d+)\s*:\s*(.+)$/i);
        if (sm) {
          bodyParts.push(`<div class="w-step"><strong>${esc(sm[1])}:</strong> ${esc(sm[2])}</div>`);
          continue;
        }
        if (/^(Lưu ý|Mẹo|Chú ý|Quan trọng)\s*[:\-]/i.test(line)) {
          bodyParts.push(`<div class="w-callout">${esc(line)}</div>`);
          continue;
        }
        bodyParts.push(`<p>${esc(line)}</p>`);
      }
      flushImgs();
      flushVids();
      flushBullets();
      flushCodes();

      if (sec.title) {
        toc.push({
          id: sec.id,
          label: sec.title.length > 48 ? `${sec.title.slice(0, 46)}…` : sec.title
        });
      }

      const special = sec.isChar && hasSpecialCost(pageTier, sec.title);
      let charAttrs = '';
      if (sec.isChar) {
        const upName = sec.title.trim().toUpperCase();
        const groupKind = pageTier === 'SS'
          ? (AKATSUKI_SS.has(upName) ? 'akatsuki' : ((upName.includes('CỬU VĨ') || upName.includes('VĨ')) ? 'special' : 'normal'))
          : (pageTier === 'SSS' && upName.includes('KABUTO') ? 'special' : 'normal');
        const fullSecText = [sec.title, ...sec.items.filter(x => x.type === 'text').map(x => x.text)].join(' ');
        const matchedFactions = FACTION_RULES.filter(r => r.re.test(fullSecText)).map(r => r.id).join(',');
        charAttrs = `data-charcard="1" data-charname="${esc(norm(sec.title))}" data-chargroup="${groupKind}" data-chartraits="${esc(matchedFactions)}" data-chartext="${esc(norm(fullSecText))}"`;
      }
      const headHtml = sec.title ? `
        <div class="wiki-sec-card-head">
          <h3>
            <span class="wiki-sec-num">#${sIdx + 1}</span>
            ${sec.isChar
              ? `<button type="button" class="wiki-char-trigger" data-charcost="${esc(sec.title)}" data-chartier="${esc(pageTier)}" title="Bấm để xem giá nâng cấp các bậc">${esc(sec.title)}</button>`
              : `<span>${esc(sec.title)}</span>`}
          </h3>
          ${sec.isChar ? `<button type="button" class="wiki-char-cost-btn ${special ? 'is-special' : ''}" data-charcost="${esc(sec.title)}" data-chartier="${esc(pageTier)}">${special ? '⭐ Giá riêng' : '💰 Giá nâng bậc'}</button>` : ''}
        </div>` : '';

      return `
        <section class="wiki-sec-card ${sec.isChar ? 'is-character' : ''}" id="${esc(sec.id)}" ${charAttrs}>
          ${headHtml}
          <div class="wiki-sec-body">${bodyParts.join('') || '<p style="color:var(--text-3);font-style:italic">(Xem tiếp mục bên dưới)</p>'}</div>
        </section>`;
    });

    return { html: cardsHtml.join(''), toc };
  }

  function findPageIdBySlug(end) {
    return PAGES.find(p => p.slug.endsWith(end))?.id || '';
  }
  function getCategoryPages(catId) {
    return PAGES.filter(p => p.category === catId);
  }
  function visiblePages() {
    const q = norm(state.search.trim());
    if (!q) return PAGES;
    return PAGES.filter(p => {
      const hay = norm([
        p.title, p.slug, p.bodyText,
        (p.contentLinks || []).map(l => `${l.text} ${l.href}`).join(' '),
        (p.iframes || []).map(f => f.title || '').join(' ')
      ].join(' '));
      return q.split(/\s+/).every(tok => hay.includes(tok));
    });
  }

  // ==================== SIDEBAR ====================
  function renderSidebar() {
    const searching = !!state.search.trim();
    const list = visiblePages();
    const nav = document.getElementById('wikiNavTree');

    const html = CATS.map(cat => {
      const items = list.filter(p => p.category === cat.id);
      if (!items.length) return '';
      const isOpen = searching || state.openCats.has(cat.id);
      return `
        <div class="wiki-cat-group ${isOpen ? 'open' : ''}" data-catgroup="${esc(cat.id)}">
          <button type="button" class="wiki-cat-btn" data-cattoggle="${esc(cat.id)}">
            <span class="wiki-cat-btn-left">
              <span class="wiki-chev">▸</span>
              <span>${CAT_ICONS[cat.id] || '📄'} ${esc(cat.title)}</span>
            </span>
            <span class="wiki-cat-count">${items.length}</span>
          </button>
          <div class="wiki-cat-items">
            ${items.map(p => {
              const isHub = HUB_SLUGS.has(p.slug) || SUBGROUP_SLUGS.has(p.slug);
              const dClass = p.depth >= 3 ? 'depth-3' : '';
              const meta = [];
              if (p.iframes?.length) meta.push(`🎬${p.iframes.length}`);
              if (p.imgs?.length) meta.push(`🖼${p.imgs.length}`);
              return `
                <button type="button" class="wiki-nav-item ${dClass} ${isHub ? 'is-hub' : ''} ${p.id === state.activeId ? 'active' : ''}" data-pid="${esc(p.id)}">
                  <span class="wiki-nav-label">${esc(p.title)}</span>
                  ${meta.length ? `<span class="wiki-nav-meta">${meta.join(' ')}</span>` : ''}
                </button>`;
            }).join('')}
          </div>
        </div>`;
    }).join('');

    nav.innerHTML = html || `<p style="padding:12px;color:var(--text-3);font-size:12.5px">Không tìm thấy trang phù hợp.</p>`;
    document.getElementById('wikiToggleAllCatsBtn').textContent = state.allCatsOpen ? 'Thu gọn' : 'Mở hết';
  }

  // ==================== DIRECTORY & HOMEPAGE ====================
  function renderDirectoryCards(pagesList, titleLabel) {
    if (!pagesList.length) return '';
    return `
      <section class="wiki-dir-section">
        <h3 class="wiki-dir-title">${titleLabel}</h3>
        <div class="wiki-dir-grid">
          ${pagesList.map(p => {
            const parts = [];
            if (p.imgs?.length) parts.push(`${p.imgs.length} ảnh`);
            if (p.iframes?.length) parts.push(`${p.iframes.length} video`);
            return `
              <button type="button" class="wiki-dir-card" data-jump="${esc(p.id)}">
                <strong>${esc(p.title)}</strong>
                <span class="wiki-dir-card-meta">${parts.length ? parts.join(' · ') : 'Trang hướng dẫn'}</span>
              </button>`;
          }).join('')}
        </div>
      </section>`;
  }

  function renderHomePortal() {
    const donateId = findPageIdBySlug('nạp-xèng-code');
    const regId = findPageIdBySlug('hướng-dẫn-đăng-ký/đăng-ký');
    const buildId = findPageIdBySlug('build-đồng-hành') || 'p40';
    const duoId = findPageIdBySlug('tính-build-cặp-đồng-hành') || 'p40b';
    const mainCats = CATS.filter(c => c.id !== 'home' && getCategoryPages(c.id).length > 0);
    let recentIds = [];
    try { recentIds = JSON.parse(localStorage.getItem('naruto_wiki_recent_v1') || '[]'); } catch {}
    const recentPages = Array.isArray(recentIds)
      ? recentIds.map(id => PAGES.find(p => p.id === id)).filter(Boolean).slice(0, 6)
      : [];
    return `
      <div class="wiki-welcome-banner">
        <h3>Chào mừng đến với Naruto Wiki</h3>
        <p>Tổng hợp đầy đủ <b>${PAGES.length} trang hướng dẫn</b>, <b>Cẩm nang 119 Nhiệm vụ</b> (checklist &amp; còn thiếu), <b>Duo Builder</b> và <b>Thư viện Video</b> trong cùng một chỗ.</p>
        <div class="bg-quick-actions" style="margin-top:10px">
          <button type="button" class="btn btn-sm btn-primary" data-jump="${esc(duoId)}">🛠️ Duo Builder</button>
          <button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(findPageIdBySlug('tier-list-đồng-hành') || 'p40c')}">🏆 Tier List</button>
          <button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(buildId)}">⚔️ Build Đồng hành</button>
          <button type="button" class="btn btn-sm btn-ghost" id="backupExportBtn">💾 Xuất backup cá nhân (.json)</button>
          <label class="btn btn-sm btn-ghost" style="cursor:pointer;margin:0">
            📥 Nhập backup
            <input type="file" id="backupImportInp" accept=".json,application/json" hidden />
          </label>
        </div>
      </div>
      <div class="wiki-hero-grid">
        <a class="wiki-hero-card primary" href="quests.html${qsSuffix}">
          <strong>📜 Cẩm nang Nhiệm vụ</strong>
          <span>103 mốc GĐ 1 &amp; 2 · Checklist, phần thưởng còn thiếu &amp; upload MP4</span>
        </a>
        <a class="wiki-hero-card" href="videos.html${qsSuffix}">
          <strong>🎬 Thư viện Video</strong>
          <span>Tổng hợp toàn bộ video hướng dẫn &amp; link thẳng tới từng nhiệm vụ</span>
        </a>
        ${regId ? `<button type="button" class="wiki-hero-card" data-jump="${esc(regId)}">
          <strong>👤 Đăng ký &amp; Tài khoản</strong>
          <span>Tạo tài khoản &amp; quên/đổi mật khẩu theo beta.naruto-konoha.online</span>
        </button>` : ''}
        ${donateId ? `<button type="button" class="wiki-hero-card" data-jump="${esc(donateId)}">
          <strong>🎁 Donate &amp; Giftcode</strong>
          <span>Thông tin vũ khí VIP, Copy nhanh &amp; tick mã code đã nhập</span>
        </button>` : ''}
      </div>
      ${recentPages.length ? renderDirectoryCards(recentPages, '🕘 Vừa xem gần đây') : ''}
      ${mainCats.map(cat => {
        const sub = getCategoryPages(cat.id).filter(p => !HUB_SLUGS.has(p.slug));
        return renderDirectoryCards(sub.slice(0, 6), `${CAT_ICONS[cat.id] || '📄'} ${esc(cat.title)} (${sub.length})`);
      }).join('')}
    `;
  }

  // ==================== DUO PARTNER BUILDER ====================
  function computeKekkeiCost(targetLv, fromLv = 0) {
    const list = window.KEKKEI_LEVELS || [];
    const to = Math.min(Math.max(0, Number(targetLv) || 0), list.length);
    const from = Math.min(Math.max(0, Number(fromLv) || 0), to);
    let exp = 0, biThuat = 0, reqCharLv = 0;
    for (let i = from; i < to; i++) {
      exp += Number(list[i]?.exp) || 0;
      biThuat += Number(list[i]?.biThuat) || 0;
      const lv = Number(list[i]?.reqCharLv) || 0;
      if (lv > reqCharLv) reqCharLv = lv;
    }
    return { exp, biThuat, reqCharLv, targetLv: to, fromLv: from };
  }

  function parseReqStep(reqStr) {
    const m = String(reqStr || '').match(/\+(\d+)/);
    return m ? Number(m[1]) : 0;
  }

  function computeDuoSlotSummary(slot, allChars) {
    let char = allChars.find(c => c.tier === slot.tier && c.name.toUpperCase() === String(slot.name || '').toUpperCase());
    if (!char) char = allChars.find(c => c.tier === slot.tier) || allChars[0];
    if (!char) return null;

    slot.tier = char.tier;
    slot.name = char.name;

    const eff = getEffectivePartnerCost(char.tier, char.name);
    const tiers = eff.data?.tiers || [];
    const rule = getPartnerRuleProfile(char.tier, char.name);
    const bonds = getCharTalentBonds(char.tier, char.name);
    const wikiTalents = getCharTalentsFromWiki(char.tier, char.name);
    const selfNorm = normalizePartnerName(char.name);

    const maxStep = Math.max(30, tiers.length);
    const fromLv = Math.min(Math.max(0, Number(slot.fromLv) || 0), maxStep - 1);
    const toLv = Math.min(Math.max(fromLv + 1, Number(slot.toLv) || 1), maxStep);
    slot.fromLv = fromLv;
    slot.toLv = toLv;

    const hasPriceData = tiers.length > 0;
    const upgradeTotals = hasPriceData ? computeRangeTotals(tiers, fromLv, Math.min(toLv, tiers.length)) : [];
    let upgradeReqLv = 0;
    if (hasPriceData) {
      for (let i = fromLv; i < Math.min(toLv, tiers.length); i++) {
        const lv = Number(tiers[i]?.reqLevel) || 0;
        if (lv > upgradeReqLv) upgradeReqLv = lv;
      }
    }

    const selectedTPs = [...(slot.tps || new Set([1, 2, 3, 4]))].sort((a, b) => a - b);
    let minTpStep = 0;
    let maxHuyetKe = 0;
    const activators = new Map();

    for (const tpNum of selectedTPs) {
      // Check unlockTalent in price table
      if (hasPriceData) {
        const idx = tiers.findIndex(t => Number(t.unlockTalent) === tpNum);
        if (idx >= 0 && idx + 1 > minTpStep) minTpStep = idx + 1;
      }
      const b = bonds.find(x => Number(x.num) === tpNum);
      if (!b) continue;
      if (Number(b.huyetKe) > maxHuyetKe) maxHuyetKe = Number(b.huyetKe);
      const reqs = Array.isArray(b.partnerReqs) && b.partnerReqs.length
        ? b.partnerReqs
        : (b.partners || []).map(p => ({ name: p, req: '' }));
      for (const r of reqs) {
        const nKey = normalizePartnerName(r.name);
        if (!nKey) continue;
        const step = parseReqStep(r.req);
        if (nKey === selfNorm) {
          if (step > minTpStep) minTpStep = step;
          continue;
        }
        const cur = activators.get(nKey) || { normName: nKey, displayName: r.name, maxStep: -1, maxReq: '', tpNums: new Set() };
        cur.tpNums.add(tpNum);
        if (step > cur.maxStep) {
          cur.maxStep = step;
          cur.maxReq = r.req || '';
        }
        activators.set(nKey, cur);
      }
    }

    const tpTotals = (hasPriceData && minTpStep > fromLv)
      ? computeRangeTotals(tiers, fromLv, Math.min(minTpStep, tiers.length))
      : [];
    let tpReqLv = 0;
    if (hasPriceData && minTpStep > 0) {
      for (let i = fromLv; i < Math.min(minTpStep, tiers.length); i++) {
        const lv = Number(tiers[i]?.reqLevel) || 0;
        if (lv > tpReqLv) tpReqLv = lv;
      }
    }

    return {
      char, eff, tiers, hasPriceData, rule, bonds, wikiTalents, selfNorm,
      fromLv, toLv, maxStep, upgradeTotals, upgradeReqLv,
      selectedTPs, minTpStep, tpTotals, tpReqLv, maxHuyetKe,
      activators
    };
  }

  function computeDuoCompatibility(sumA, sumB, allChars) {
    const aNorm = sumA.selfNorm;
    const bNorm = sumB.selfNorm;
    const aRaw = sumA.char.name.toUpperCase();
    const bRaw = sumB.char.name.toUpperCase();

    const findDirect = (targetSum, helperNorm, helperRaw) => {
      const hits = [];
      for (const b of targetSum.bonds) {
        const reqs = Array.isArray(b.partnerReqs) && b.partnerReqs.length
          ? b.partnerReqs
          : (b.partners || []).map(p => ({ name: p, req: '' }));
        for (const r of reqs) {
          const rn = normalizePartnerName(r.name);
          if (rn === helperNorm || rn === helperRaw) {
            hits.push({ tp: b.num, tpName: b.name || `TP ${b.num}`, req: r.req || '', selected: targetSum.selectedTPs.includes(Number(b.num)) });
          }
        }
      }
      return hits;
    };

    const aActivatesB = findDirect(sumB, aNorm, aRaw);
    const bActivatesA = findDirect(sumA, bNorm, bRaw);

    const sharedActivators = [];
    for (const [k, actA] of sumA.activators.entries()) {
      if (sumB.activators.has(k)) {
        const actB = sumB.activators.get(k);
        const needStep = Math.max(actA.maxStep, actB.maxStep);
        const needReq = actA.maxStep >= actB.maxStep ? actA.maxReq : actB.maxReq;
        sharedActivators.push({
          normName: k,
          displayName: actA.displayName,
          reqA: actA.maxReq || 'Có mặt',
          reqB: actB.maxReq || 'Có mặt',
          needReq: needReq || 'Có mặt',
          needStep
        });
      }
    }

    const facA = new Set((sumA.char.factions || []).map(f => f.id));
    const sharedFactions = (sumB.char.factions || []).filter(f => facA.has(f.id));

    let score = 0;
    if (aActivatesB.length) score += 30;
    if (bActivatesA.length) score += 30;
    score += Math.min(30, sharedActivators.length * 10);
    score += Math.min(10, sharedFactions.length * 5);
    score = Math.min(100, score);

    let verdict = { label: 'Ít liên kết trực tiếp', cls: 'badge-video' };
    if (score >= 75) verdict = { label: 'Cực kỳ tương thích', cls: 'badge-guided' };
    else if (score >= 50) verdict = { label: 'Tương thích cao', cls: 'badge-edited' };
    else if (score >= 25) verdict = { label: 'Tương thích trung bình', cls: 'badge-note' };

    const allNeededNorms = new Set([...sumA.activators.keys(), ...sumB.activators.keys()]);
    return { score, verdict, aActivatesB, bActivatesA, sharedActivators, sharedFactions, allNeededCount: allNeededNorms.size };
  }

  function mergeResourceTotals(listA, listB) {
    const map = new Map();
    for (const item of [...listA, ...listB]) {
      map.set(item.name, (map.get(item.name) || 0) + item.qty);
    }
    return [...map.entries()].map(([name, qty]) => ({ name, qty }));
  }

  function getDuoSlot2Recommendations(sumA, allChars, limit = 6) {
    const aNorm = sumA.selfNorm;
    const aRaw = sumA.char.name.toUpperCase();
    const facA = new Set((sumA.char.factions || []).map(f => f.id));
    const scored = [];
    for (const c of allChars) {
      const cNorm = normalizePartnerName(c.name);
      const cRaw = c.name.toUpperCase();
      if (cNorm === aNorm && cRaw === aRaw) continue;
      const cBonds = getCharTalentBonds(c.tier, c.name);
      const cActs = new Set();
      let aActivatesC = false;
      for (const b of cBonds) {
        const reqs = Array.isArray(b.partnerReqs) && b.partnerReqs.length
          ? b.partnerReqs
          : (b.partners || []).map(p => ({ name: p, req: '' }));
        for (const r of reqs) {
          const rn = normalizePartnerName(r.name);
          if (!rn) continue;
          if (rn === aNorm || rn === aRaw) aActivatesC = true;
          if (rn !== cNorm) cActs.add(rn);
        }
      }
      let cActivatesA = false;
      for (const b of sumA.bonds) {
        const reqs = Array.isArray(b.partnerReqs) && b.partnerReqs.length
          ? b.partnerReqs
          : (b.partners || []).map(p => ({ name: p, req: '' }));
        for (const r of reqs) {
          const rn = normalizePartnerName(r.name);
          if (rn === cNorm || rn === cRaw) { cActivatesA = true; break; }
        }
        if (cActivatesA) break;
      }
      let sharedCount = 0;
      for (const k of sumA.activators.keys()) {
        if (cActs.has(k)) sharedCount++;
      }
      const sharedFac = (c.factions || []).filter(f => facA.has(f.id)).length;
      let score = 0;
      if (aActivatesC) score += 30;
      if (cActivatesA) score += 30;
      score += Math.min(30, sharedCount * 10);
      score += Math.min(10, sharedFac * 5);
      score = Math.min(100, score);
      if (score <= 0) continue;
      const tags = [];
      if (aActivatesC && cActivatesA) tags.push('Kích 2 chiều');
      else if (aActivatesC) tags.push('ĐH1 kích ĐH2');
      else if (cActivatesA) tags.push('ĐH2 kích ĐH1');
      if (sharedCount > 0) tags.push(`Trùng ${sharedCount} kích TP`);
      scored.push({ char: c, score, tags });
    }
    return scored
      .sort((x, y) => y.score - x.score || y.char.ease.score - x.char.ease.score)
      .slice(0, limit);
  }

  function renderDuoBuilderPage(art, page, prev, next, cat, catHubPage) {
    const allChars = getAllPartnerTalentsIndex();
    const db = state.duoBuilder;
    const sumA = computeDuoSlotSummary(db.a, allChars);
    const sumB = computeDuoSlotSummary(db.b, allChars);

    if (!sumA || !sumB) {
      art.innerHTML = `<div class="fb-empty">Chưa nạp được danh sách đồng hành.</div>`;
      return;
    }

    const compat = computeDuoCompatibility(sumA, sumB, allChars);
    const slot2Recs = getDuoSlot2Recommendations(sumA, allChars, 6);
    const totalUpgrade = mergeResourceTotals(sumA.upgradeTotals, sumB.upgradeTotals);
    const curKkA = Math.min(Math.max(0, Number(db.a.curKk) || 0), 179);
    const curKkB = Math.min(Math.max(0, Number(db.b.curKk) || 0), 179);
    const hkA = sumA.maxHuyetKe > 0 ? computeKekkeiCost(sumA.maxHuyetKe, curKkA) : null;
    const hkB = sumB.maxHuyetKe > 0 ? computeKekkeiCost(sumB.maxHuyetKe, curKkB) : null;
    const totalKkBiThuat = (hkA && curKkA < sumA.maxHuyetKe ? hkA.biThuat : 0) + (hkB && curKkB < sumB.maxHuyetKe ? hkB.biThuat : 0);
    const totalKkExp = (hkA && curKkA < sumA.maxHuyetKe ? hkA.exp : 0) + (hkB && curKkB < sumB.maxHuyetKe ? hkB.exp : 0);
    const maxNeedHk = Math.max(sumA.maxHuyetKe, sumB.maxHuyetKe);
    const maxNeedLv = Math.max(sumA.upgradeReqLv, sumB.upgradeReqLv, sumA.tpReqLv, sumB.tpReqLv, hkA?.reqCharLv || 0, hkB?.reqCharLv || 0);

    // Merge activators across both slots
    const combinedActivators = new Map();
    for (const [k, v] of sumA.activators.entries()) {
      combinedActivators.set(k, { ...v, forA: v.maxReq || 'Có mặt', forB: null, maxStep: v.maxStep, maxReq: v.maxReq });
    }
    for (const [k, v] of sumB.activators.entries()) {
      const cur = combinedActivators.get(k);
      if (cur) {
        cur.forB = v.maxReq || 'Có mặt';
        if (v.maxStep > cur.maxStep) {
          cur.maxStep = v.maxStep;
          cur.maxReq = v.maxReq;
        }
      } else {
        combinedActivators.set(k, { ...v, forA: null, forB: v.maxReq || 'Có mặt', maxStep: v.maxStep, maxReq: v.maxReq });
      }
    }

    const renderSlotCard = (slotKey, label, sum) => {
      const tiersFilter = ['A', 'S', 'SS', 'SSS'];
      const charsInTier = allChars.filter(c => c.tier === sum.char.tier);
      const fromOpts = Array.from({ length: sum.maxStep }, (_, i) =>
        `<option value="${i}" ${i === sum.fromLv ? 'selected' : ''}>${i === 0 ? 'Bậc 0' : esc(sum.tiers[i - 1]?.label || `${sum.char.tier}+${i}`)}</option>`
      ).join('');
      const toOpts = Array.from({ length: sum.maxStep }, (_, i) => {
        const step = i + 1;
        if (step <= sum.fromLv) return '';
        return `<option value="${step}" ${step === sum.toLv ? 'selected' : ''}>${esc(sum.tiers[step - 1]?.label || `${sum.char.tier}+${step}`)}</option>`;
      }).join('');

      const tpRows = [1, 2, 3, 4].map(n => {
        const checked = sum.selectedTPs.includes(n);
        const b = sum.bonds.find(x => Number(x.num) === n);
        const w = sum.wikiTalents.find(x => x.num === n);
        const title = b?.name ? `TP ${n}: ${b.name}` : `Thiên phú ${n}`;
        const desc = (b?.effects && b.effects.length) ? b.effects.join(' · ') : (w?.text || '');
        const hkBadge = b?.huyetKe ? `<span class="badge badge-milestone">HK ≥ ${b.huyetKe}</span>` : '';
        return `
          <label class="duo-tp-item ${checked ? 'is-checked' : ''}">
            <input type="checkbox" class="duo-tp-cb" data-slot="${slotKey}" data-tp="${n}" ${checked ? 'checked' : ''} />
            <div class="duo-tp-meta">
              <div class="duo-tp-title"><strong>${esc(title)}</strong>${hkBadge}</div>
              ${desc ? `<div class="duo-tp-desc">${esc(desc)}</div>` : ''}
            </div>
          </label>`;
      }).join('');

      const stepWarn = (sum.minTpStep > 0 && sum.toLv < sum.minTpStep)
        ? `<div class="duo-warn">⚠️ Các Thiên phú đã chọn yêu cầu ít nhất <strong>${esc(sum.char.tier)}+${sum.minTpStep}</strong> (bạn đang chọn tới +${sum.toLv}).</div>`
        : '';

      const slotCurKk = slotKey === 'a' ? curKkA : curKkB;
      const slotHk = slotKey === 'a' ? hkA : hkB;
      const slotNeedCharLv = Math.max(sum.upgradeReqLv, sum.tpReqLv, slotHk?.reqCharLv || 0);

      return `
        <div class="duo-card">
          <div class="duo-card-head">
            <h3>${esc(label)}: ${esc(sum.char.name)}</h3>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <span class="badge ${sum.char.ease.cls}">${esc(sum.char.ease.label)}</span>
              <button type="button" class="btn btn-sm btn-ghost duo-open-modal" data-mtier="${esc(sum.char.tier)}" data-mname="${esc(sum.char.name)}">Bảng giá &amp; TP →</button>
            </div>
          </div>

          <div class="duo-controls">
            <div class="duo-row-2">
              <label class="duo-field">Hạng
                <select class="duo-tier-sel" data-slot="${slotKey}">
                  ${tiersFilter.map(t => `<option value="${t}" ${t === sum.char.tier ? 'selected' : ''}>Hạng ${t}</option>`).join('')}
                </select>
              </label>
              <label class="duo-field">Chọn đồng hành
                <select class="duo-char-sel" data-slot="${slotKey}">
                  ${charsInTier.map(c => `<option value="${esc(c.name)}" ${c.name === sum.char.name ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                </select>
              </label>
            </div>
            <div class="duo-row-lv" style="grid-template-columns:repeat(3,minmax(0,1fr))">
              <label class="duo-field">Từ bậc hiện tại
                <select class="duo-from-sel" data-slot="${slotKey}">${fromOpts}</select>
              </label>
              <label class="duo-field">Đến bậc muốn có
                <select class="duo-to-sel" data-slot="${slotKey}">${toOpts}</select>
              </label>
              <label class="duo-field">KK hiện tại (0–179)
                <input type="number" class="duo-kk-inp" data-slot="${slotKey}" min="0" max="179" value="${slotCurKk}" />
              </label>
            </div>
          </div>

          ${slotKey === 'b' && slot2Recs.length ? `
            <div class="duo-subbox">
              <div class="duo-subbox-title"><span>💡 Gợi ý Đồng hành 2 hợp TP với ${esc(sumA.char.name)}</span></div>
              <div class="pc-totals-grid">
                ${slot2Recs.map(r => {
                  const isSel = r.char.tier === sumB.char.tier && r.char.name === sumB.char.name;
                  return `<button type="button" class="chip ${isSel ? 'active' : ''} duo-pick-b" data-btier="${esc(r.char.tier)}" data-bname="${esc(r.char.name)}" title="${esc(r.tags.join(' · '))}">${esc(r.char.name)} (${esc(r.char.tier)}) · <b>${r.score}%</b></button>`;
                }).join('')}
              </div>
            </div>` : ''}

          <div class="duo-subbox">
            <div class="duo-subbox-title">
              <span>💰 Tài nguyên nâng lên ${esc(sum.char.tier)}+${sum.toLv}</span>
              ${slotNeedCharLv > 0 ? `<span class="badge badge-milestone">Cần cấp ≥ ${slotNeedCharLv}</span>` : ''}
            </div>
            ${sum.hasPriceData
              ? `<div class="pc-totals-grid">${sum.upgradeTotals.length ? sum.upgradeTotals.map(t => `<span class="reward-chip cat-currency"><span class="reward-name">${esc(t.name)}</span><span class="reward-qty">× ${fmtNum(t.qty)}</span></span>`).join('') : '<span class="field-hint">Chưa có số lượng trong khoảng bậc này.</span>'}</div>`
              : `<div class="field-hint">Chưa nhập bảng giá số lượng cho <b>${esc(sum.rule.label)}</b>. Nguyên liệu bắt buộc: ${sum.rule.materials.map(m => `<b>${esc(m)}</b>`).join(', ')}.</div>`}
          </div>

          <div class="duo-subbox">
            <div class="duo-subbox-title">
              <span>✨ Chọn Thiên phú muốn kích hoạt</span>
              ${sum.minTpStep > 0 ? `<span class="badge badge-edited">Bản thân cần ≥ ${esc(sum.char.tier)}+${sum.minTpStep}</span>` : ''}
            </div>
            <div class="duo-tp-list">${tpRows}</div>
            ${stepWarn}
            <div class="duo-subbox-title" style="margin-top:4px">
              <span>📦 Cần để mở các Thiên phú đã chọn:</span>
              ${sum.maxHuyetKe > 0 ? `<span class="badge badge-milestone">Huyết kế ≥ ${sum.maxHuyetKe}</span>` : ''}
            </div>
            ${sum.hasPriceData && sum.minTpStep > 0
              ? `<div class="pc-totals-grid">${sum.tpTotals.length ? sum.tpTotals.map(t => `<span class="reward-chip cat-currency"><span class="reward-name">${esc(t.name)}</span><span class="reward-qty">× ${fmtNum(t.qty)}</span></span>`).join('') : `<span class="badge badge-guided">Đã đủ bậc từ +${sum.fromLv}</span>`}</div>`
              : ''}
            ${slotHk ? `
              <div style="margin-top:4px;padding-top:6px;border-top:1px dashed var(--border)">
                <div class="duo-subbox-title" style="margin-bottom:4px">
                  <span>🧬 Huyết kế riêng (${slotCurKk} → ${sum.maxHuyetKe})</span>
                  ${slotHk.reqCharLv ? `<span class="badge badge-milestone">Cần Lv ≥ ${slotHk.reqCharLv}</span>` : ''}
                </div>
                ${slotCurKk >= sum.maxHuyetKe
                  ? `<span class="badge badge-guided">✅ KK hiện tại (${slotCurKk}) đã đủ mở TP này</span>`
                  : `<div class="pc-totals-grid">
                      <span class="reward-chip cat-currency"><span class="reward-name">Bí thuật</span><span class="reward-qty">× ${fmtNum(slotHk.biThuat)}</span></span>
                      <span class="reward-chip cat-currency"><span class="reward-name">EXP</span><span class="reward-qty">× ${fmtNum(slotHk.exp)}</span></span>
                    </div>`}
              </div>` : ''}
            <div class="pc-totals-grid">
              ${sum.activators.size
                ? [...sum.activators.values()].map(a => `<span class="reward-chip cat-material"><span class="reward-name">${esc(a.displayName)}</span>${a.maxReq ? `<span class="reward-qty">${esc(a.maxReq)}</span>` : ''}</span>`).join('')
                : '<span class="field-hint">Chưa có dữ liệu đồng hành kích TP (hoặc TP đã chọn không cần đồng hành ngoài).</span>'}
            </div>
          </div>
        </div>`;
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
            <h2>🛠️ ${esc(page.title)}</h2>
            <p style="margin:6px 0 0;color:var(--text-2);font-size:13.5px">Chọn 2 đồng hành, bậc mục tiêu và các Thiên phú muốn mở để tính tổng tài nguyên nâng cấp, điều kiện kích Thiên phú và độ tương thích đội hình.</p>
            <div class="bg-quick-actions">
              <button type="button" class="btn btn-sm btn-primary" id="duoShareBtn">🔗 Copy link cặp này</button>
              <button type="button" class="btn btn-sm btn-ghost" id="duoSavePresetBtn">💾 Lưu preset</button>
              <button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(findPageIdBySlug('build-đồng-hành') || 'p40')}">⚔️ Xem Build Đồng hành</button>
            </div>
            ${(() => {
              let presets = [];
              try { presets = JSON.parse(localStorage.getItem('naruto_duo_presets_v1') || '[]'); } catch {}
              if (!Array.isArray(presets) || !presets.length) return '';
              return `<div class="bg-quick-actions" style="margin-top:8px">
                <span class="field-hint">Preset đã lưu:</span>
                ${presets.map((pr, idx) => `<span class="duo-preset-pill">
                  <button type="button" class="chip duo-load-preset" data-pidx="${idx}">${esc(pr.label)}</button>
                  <button type="button" class="duo-del-preset" data-pidx="${idx}" title="Xóa preset" aria-label="Xóa preset">&times;</button>
                </span>`).join('')}
              </div>`;
            })()}
          </header>

          <div class="duo-grid">
            ${renderSlotCard('a', 'Đồng hành 1', sumA)}
            ${renderSlotCard('b', 'Đồng hành 2', sumB)}
          </div>

          <div class="duo-compat-card">
            <div class="duo-card-head">
              <h3>🤝 Độ tương thích Thiên phú: ${esc(sumA.char.name)} + ${esc(sumB.char.name)}</h3>
              <div style="display:flex;align-items:center;gap:8px">
                <strong style="font-size:18px;font-family:var(--font-mono)">${compat.score}%</strong>
                <span class="badge ${compat.verdict.cls}">${esc(compat.verdict.label)}</span>
              </div>
            </div>
            <div class="duo-compat-meter"><div class="duo-compat-fill" style="width:${compat.score}%"></div></div>
            <div class="pc-totals-grid">
              ${compat.aActivatesB.length
                ? `<span class="badge badge-guided">✅ ${esc(sumA.char.name)} kích TP ${compat.aActivatesB.map(h => `${h.tp} (${h.req || 'có mặt'})`).join(', ')} cho ${esc(sumB.char.name)}</span>`
                : `<span class="badge badge-note">${esc(sumA.char.name)} không kích trực tiếp cho ${esc(sumB.char.name)}</span>`}
              ${compat.bActivatesA.length
                ? `<span class="badge badge-guided">✅ ${esc(sumB.char.name)} kích TP ${compat.bActivatesA.map(h => `${h.tp} (${h.req || 'có mặt'})`).join(', ')} cho ${esc(sumA.char.name)}</span>`
                : `<span class="badge badge-note">${esc(sumB.char.name)} không kích trực tiếp cho ${esc(sumA.char.name)}</span>`}
              ${compat.sharedFactions.map(f => `<span class="badge badge-edited">Cùng nhóm ${esc(f.label)}</span>`).join('')}
            </div>

            ${compat.sharedActivators.length ? `
              <div class="duo-subbox">
                <div class="duo-subbox-title"><span>🎯 Đồng hành kích Thiên phú dùng chung (${compat.sharedActivators.length} trùng lặp — tiết kiệm nâng bậc!)</span></div>
                <div class="pc-totals-grid">
                  ${compat.sharedActivators.map(s => `<span class="reward-chip cat-material"><span class="reward-name">${esc(s.displayName)}</span><span class="reward-qty">A: ${esc(s.reqA)} · B: ${esc(s.reqB)} → Cần ${esc(s.needReq)}</span></span>`).join('')}
                </div>
              </div>` : ''}
          </div>

          <div class="duo-compat-card">
            <div class="duo-card-head">
              <h3>📊 Tổng hợp tài nguyên &amp; điều kiện cho cả 2 đồng hành</h3>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                ${maxNeedLv > 0 ? `<span class="badge badge-milestone">Cấp nhân vật ≥ ${maxNeedLv}</span>` : ''}
                ${maxNeedHk > 0 ? `<span class="badge badge-milestone">Huyết kế ≥ ${maxNeedHk}</span>` : ''}
              </div>
            </div>
            <div class="duo-subbox">
              <div class="duo-subbox-title"><span>💰 Tổng tài nguyên nâng bậc (ĐH 1 + ĐH 2)</span></div>
              ${totalUpgrade.length
                ? `<div class="pc-totals-grid">${totalUpgrade.map(t => `<span class="reward-chip cat-currency"><span class="reward-name">${esc(t.name)}</span><span class="reward-qty">× ${fmtNum(t.qty)}</span></span>`).join('')}</div>`
                : `<div class="field-hint">Chưa có bảng giá số lượng cho 2 đồng hành này. Bấm <b>Bảng giá &amp; TP →</b> ở từng thẻ để nhập bảng giá dùng chung hoặc riêng.</div>`}
            </div>
            <div class="duo-subbox">
              <div class="duo-subbox-title">
                <span>🧬 Tổng tài nguyên Huyết kế cần cho cả 2 đồng hành (nâng riêng từng con)</span>
              </div>
              ${(sumA.maxHuyetKe > 0 || sumB.maxHuyetKe > 0)
                ? (() => {
                    const btA = (hkA && curKkA < sumA.maxHuyetKe) ? hkA.biThuat : 0;
                    const btB = (hkB && curKkB < sumB.maxHuyetKe) ? hkB.biThuat : 0;
                    const expA = (hkA && curKkA < sumA.maxHuyetKe) ? hkA.exp : 0;
                    const expB = (hkB && curKkB < sumB.maxHuyetKe) ? hkB.exp : 0;
                    if (totalKkBiThuat === 0 && totalKkExp === 0) {
                      return `<span class="badge badge-guided">✅ Cả 2 đồng hành đều đã đủ cấp KK yêu cầu!</span>`;
                    }
                    return `
                      <div class="pc-totals-grid">
                        <span class="reward-chip cat-currency"><span class="reward-name">Tổng Bí thuật (ĐH 1 + ĐH 2)</span><span class="reward-qty">× ${fmtNum(totalKkBiThuat)}</span></span>
                        <span class="reward-chip cat-currency"><span class="reward-name">Tổng EXP (ĐH 1 + ĐH 2)</span><span class="reward-qty">× ${fmtNum(totalKkExp)}</span></span>
                      </div>
                      <div class="field-hint" style="line-height:1.6">
                        • <strong>Bí thuật:</strong> ĐH 1 (${esc(sumA.char.name)}: <b>${fmtNum(btA)}</b>) + ĐH 2 (${esc(sumB.char.name)}: <b>${fmtNum(btB)}</b>) = <b>${fmtNum(totalKkBiThuat)}</b><br/>
                        • <strong>EXP:</strong> ĐH 1 (${esc(sumA.char.name)}: <b>${fmtNum(expA)}</b>) + ĐH 2 (${esc(sumB.char.name)}: <b>${fmtNum(expB)}</b>) = <b>${fmtNum(totalKkExp)}</b>
                      </div>`;
                  })()
                : '<span class="field-hint">Các Thiên phú đã chọn không yêu cầu cấp Huyết kế.</span>'}
            </div>
            <div class="duo-subbox">
              <div class="duo-subbox-title">
                <span>👥 Toàn bộ đồng hành cần có để kích hết các Thiên phú đã chọn (${combinedActivators.size} người)</span>
                <span class="field-hint">Bấm để đánh dấu đã sở hữu</span>
              </div>
              <div class="pc-totals-grid">
                ${(() => {
                  if (!combinedActivators.size) return '<span class="field-hint">Chưa có điều kiện đồng hành cho lựa chọn hiện tại.</span>';
                  let owned = new Set();
                  try { owned = new Set(JSON.parse(localStorage.getItem('naruto_owned_partners_v1') || '[]')); } catch {}
                  return [...combinedActivators.values()].map(a => {
                    const inPair = a.normName === sumA.selfNorm || a.normName === sumB.selfNorm;
                    const isOwned = inPair || owned.has(a.normName);
                    return `<button type="button" class="reward-chip duo-owned-toggle ${isOwned ? 'cat-exp is-owned' : 'cat-material'}" data-ownkey="${esc(a.normName)}" title="Bấm để đánh dấu đã sở hữu"><span class="reward-name">${isOwned ? '✅ ' : ''}${esc(a.displayName)}${inPair ? ' (Trong cặp)' : ''}</span><span class="reward-qty">${esc(a.maxReq || 'Có mặt')}</span></button>`;
                  }).join('');
                })()}
              </div>
            </div>
          </div>

          <details class="duo-compat-card" open>
            <summary style="cursor:pointer;font-weight:700;font-size:14px">⚖️ So sánh nhanh 2 đồng hành: ${esc(sumA.char.name)} vs ${esc(sumB.char.name)}</summary>
            <div class="summary-table-wrap" style="margin-top:10px;overflow-x:auto">
              <table class="summary-table bg-table">
                <thead>
                  <tr>
                    <th>Tiêu chí</th>
                    <th>${esc(sumA.char.name)} (${esc(sumA.char.tier)})</th>
                    <th>${esc(sumB.char.name)} (${esc(sumB.char.tier)})</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Độ dễ nâng</strong></td>
                    <td><span class="badge ${sumA.char.ease.cls}">${esc(sumA.char.ease.label)}</span></td>
                    <td><span class="badge ${sumB.char.ease.cls}">${esc(sumB.char.ease.label)}</span></td>
                  </tr>
                  <tr>
                    <td><strong>Khoảng bậc đang tính</strong></td>
                    <td>+${sumA.fromLv} → +${sumA.toLv}</td>
                    <td>+${sumB.fromLv} → +${sumB.toLv}</td>
                  </tr>
                  <tr>
                    <td><strong>Bậc tối thiểu mở TP đã chọn</strong></td>
                    <td>${sumA.minTpStep > 0 ? `${esc(sumA.char.tier)}+${sumA.minTpStep}` : '—'}</td>
                    <td>${sumB.minTpStep > 0 ? `${esc(sumB.char.tier)}+${sumB.minTpStep}` : '—'}</td>
                  </tr>
                  <tr>
                    <td><strong>Huyết kế (KK) yêu cầu</strong></td>
                    <td>${sumA.maxHuyetKe > 0 ? `KK ${sumA.maxHuyetKe} (đang có ${curKkA})` : 'Không yêu cầu'}</td>
                    <td>${sumB.maxHuyetKe > 0 ? `KK ${sumB.maxHuyetKe} (đang có ${curKkB})` : 'Không yêu cầu'}</td>
                  </tr>
                  <tr>
                    <td><strong>Cấp nhân vật tối thiểu</strong></td>
                    <td>${Math.max(sumA.upgradeReqLv, sumA.tpReqLv, hkA?.reqCharLv || 0) || '—'}</td>
                    <td>${Math.max(sumB.upgradeReqLv, sumB.tpReqLv, hkB?.reqCharLv || 0) || '—'}</td>
                  </tr>
                  <tr>
                    <td><strong>Số đồng hành kích TP</strong></td>
                    <td>${sumA.activators.size} người</td>
                    <td>${sumB.activators.size} người</td>
                  </tr>
                  <tr>
                    <td><strong>Tài nguyên nâng (+${sumA.fromLv}→+${sumA.toLv} / +${sumB.fromLv}→+${sumB.toLv})</strong></td>
                    <td>${sumA.upgradeTotals.length ? sumA.upgradeTotals.map(t => `${esc(t.name)}: <b>${fmtNum(t.qty)}</b>`).join('<br/>') : '<span class="field-hint">Chưa có bảng giá</span>'}</td>
                    <td>${sumB.upgradeTotals.length ? sumB.upgradeTotals.map(t => `${esc(t.name)}: <b>${fmtNum(t.qty)}</b>`).join('<br/>') : '<span class="field-hint">Chưa có bảng giá</span>'}</td>
                  </tr>
                  ${[1, 2, 3, 4].map(n => {
                    const bA = sumA.bonds.find(x => Number(x.num) === n);
                    const bB = sumB.bonds.find(x => Number(x.num) === n);
                    const tA = bA ? `<strong>${esc(bA.name || `TP ${n}`)}</strong>${(bA.effects||[]).length ? `<br/><small>${esc(bA.effects.join(' · '))}</small>` : ''}` : '<span class="field-hint">—</span>';
                    const tB = bB ? `<strong>${esc(bB.name || `TP ${n}`)}</strong>${(bB.effects||[]).length ? `<br/><small>${esc(bB.effects.join(' · '))}</small>` : ''}` : '<span class="field-hint">—</span>';
                    return `<tr><td><strong>Thiên phú ${n}</strong></td><td>${tA}</td><td>${tB}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </details>

          <details class="duo-compat-card" id="duoBudgetDetails">
            <summary style="cursor:pointer;font-weight:700;font-size:14px">🧮 Máy tính ngân sách: Tôi đang có X tài nguyên → nâng được tới +mấy?</summary>
            <div style="margin-top:10px;display:flex;flex-direction:column;gap:10px">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                <span class="field-hint">Tính cho:</span>
                <select id="budgetSlotSel" style="background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:7px;padding:6px 10px;font-size:13px">
                  <option value="a">ĐH 1: ${esc(sumA.char.name)} (${esc(sumA.char.tier)} · từ +${sumA.fromLv})</option>
                  <option value="b">ĐH 2: ${esc(sumB.char.name)} (${esc(sumB.char.tier)} · từ +${sumB.fromLv})</option>
                </select>
                <span class="field-hint">Nhập số lượng bạn đang có rồi bấm <strong>Tính ngay</strong>:</span>
              </div>
              <div id="budgetInputsWrap" class="bg-set-grid"></div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button type="button" class="btn btn-sm btn-primary" id="budgetCalcBtn">🧮 Tính bậc tối đa</button>
                <button type="button" class="btn btn-sm btn-ghost" id="budgetResetBtn">↺ Xóa số đã nhập</button>
              </div>
              <div id="budgetResultBox" class="duo-subbox" style="display:none"></div>
            </div>
          </details>

          <details class="duo-compat-card">
            <summary style="cursor:pointer;font-weight:700;font-size:14px">📜 Bảng tra cứu Huyết kế chuẩn (KK 1 → 179 · Đã test thực tế tới Max Lv.119)</summary>
            <div class="summary-table-wrap" style="max-height:380px;overflow:auto;margin-top:10px">
              <table class="summary-table">
                <thead>
                  <tr><th>KK</th><th>Lv NV</th><th>EXP cần</th><th>Tổng EXP</th><th>Bí thuật</th><th>Tổng Bí thuật</th></tr>
                </thead>
                <tbody>
                  ${(() => {
                    let sExp = 0, sBt = 0;
                    return (window.KEKKEI_LEVELS || []).map(r => {
                      sExp += r.exp; sBt += r.biThuat;
                      const isBreak = [17, 35, 53, 71, 89, 107, 125, 143, 161, 179].includes(r.lv);
                      return `<tr${isBreak ? ' style="background:rgba(245,158,11,0.08);font-weight:600"' : ''}>
                        <td>KK ${r.lv}</td>
                        <td>${r.reqCharLv ? `Lv.${r.reqCharLv}` : '—'}</td>
                        <td>${fmtNum(r.exp)}</td>
                        <td>${fmtNum(sExp)}</td>
                        <td>${fmtNum(r.biThuat)}</td>
                        <td>${fmtNum(sBt)}</td>
                      </tr>`;
                    }).join('');
                  })()}
                </tbody>
              </table>
            </div>
          </details>

          <div class="wiki-pager">
            ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
            ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
          </div>
        </div>
      </div>`;

    art.querySelectorAll('.duo-pick-b').forEach(btn => {
      btn.addEventListener('click', () => {
        state.duoBuilder.b.tier = btn.dataset.btier;
        state.duoBuilder.b.name = btn.dataset.bname;
        renderArticle();
      });
    });
    art.querySelectorAll('.duo-kk-inp').forEach(inp => {
      inp.addEventListener('change', () => {
        state.duoBuilder[inp.dataset.slot].curKk = Math.min(Math.max(0, Number(inp.value) || 0), 179);
        renderArticle();
      });
    });
    art.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => selectPage(btn.dataset.jump)));
    art.querySelectorAll('.duo-open-modal').forEach(btn => {
      btn.addEventListener('click', () => openPartnerModal(btn.dataset.mtier, btn.dataset.mname, 'view'));
    });
    art.querySelectorAll('.duo-tier-sel').forEach(sel => {
      sel.addEventListener('change', () => {
        const s = state.duoBuilder[sel.dataset.slot];
        s.tier = sel.value;
        const first = allChars.find(c => c.tier === s.tier);
        if (first) s.name = first.name;
        renderArticle();
      });
    });
    art.querySelectorAll('.duo-char-sel').forEach(sel => {
      sel.addEventListener('change', () => {
        state.duoBuilder[sel.dataset.slot].name = sel.value;
        renderArticle();
      });
    });
    art.querySelectorAll('.duo-from-sel').forEach(sel => {
      sel.addEventListener('change', () => {
        const s = state.duoBuilder[sel.dataset.slot];
        s.fromLv = Number(sel.value) || 0;
        if (s.toLv <= s.fromLv) s.toLv = s.fromLv + 1;
        renderArticle();
      });
    });
    art.querySelectorAll('.duo-to-sel').forEach(sel => {
      sel.addEventListener('change', () => {
        state.duoBuilder[sel.dataset.slot].toLv = Number(sel.value) || 1;
        renderArticle();
      });
    });
    art.querySelectorAll('.duo-tp-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        const s = state.duoBuilder[cb.dataset.slot];
        const tp = Number(cb.dataset.tp);
        if (cb.checked) s.tps.add(tp);
        else s.tps.delete(tp);
        renderArticle();
      });
    });

    const shareBtn = document.getElementById('duoShareBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        const encSlot = (s) => [s.tier, s.name, s.fromLv, s.toLv, s.curKk || 0, [...(s.tps || [1,2,3,4])].join('.')].join(':');
        const payload = encodeURIComponent(`${encSlot(state.duoBuilder.a)}|${encSlot(state.duoBuilder.b)}`);
        const url = `${window.location.origin}${window.location.pathname}${window.location.search}#page-${encodeURIComponent(page.id)}&duo=${payload}`;
        history.replaceState(null, '', url);
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(url).then(() => showToast('Đã copy link cặp đồng hành!')).catch(() => showToast('Đã cập nhật URL để copy!'));
        } else {
          showToast('Đã cập nhật URL — bạn có thể copy trên thanh địa chỉ.');
        }
      });
    }
    const savePresetBtn = document.getElementById('duoSavePresetBtn');
    if (savePresetBtn) {
      savePresetBtn.addEventListener('click', () => {
        const defaultName = `${sumA.char.name} + ${sumB.char.name}`;
        const label = (window.prompt('Đặt tên cho preset đội hình:', defaultName) || '').trim();
        if (!label) return;
        let presets = [];
        try { presets = JSON.parse(localStorage.getItem('naruto_duo_presets_v1') || '[]'); } catch {}
        if (!Array.isArray(presets)) presets = [];
        const pack = (s) => ({ tier: s.tier, name: s.name, fromLv: s.fromLv, toLv: s.toLv, curKk: s.curKk || 0, tps: [...(s.tps || [1,2,3,4])] });
        presets.unshift({ label, a: pack(state.duoBuilder.a), b: pack(state.duoBuilder.b) });
        if (presets.length > 12) presets = presets.slice(0, 12);
        localStorage.setItem('naruto_duo_presets_v1', JSON.stringify(presets));
        showToast(`Đã lưu preset "${label}"`);
        renderArticle();
      });
    }
    art.querySelectorAll('.duo-load-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        let presets = [];
        try { presets = JSON.parse(localStorage.getItem('naruto_duo_presets_v1') || '[]'); } catch {}
        const pr = presets[Number(btn.dataset.pidx)];
        if (!pr) return;
        state.duoBuilder.a = { ...pr.a, tps: new Set(pr.a.tps || [1,2,3,4]) };
        state.duoBuilder.b = { ...pr.b, tps: new Set(pr.b.tps || [1,2,3,4]) };
        showToast(`Đã nạp preset "${pr.label}"`);
        renderArticle();
      });
    });
    art.querySelectorAll('.duo-del-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        let presets = [];
        try { presets = JSON.parse(localStorage.getItem('naruto_duo_presets_v1') || '[]'); } catch {}
        presets.splice(Number(btn.dataset.pidx), 1);
        localStorage.setItem('naruto_duo_presets_v1', JSON.stringify(presets));
        renderArticle();
      });
    });
    art.querySelectorAll('.duo-owned-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.ownkey;
        if (!key) return;
        let owned = new Set();
        try { owned = new Set(JSON.parse(localStorage.getItem('naruto_owned_partners_v1') || '[]')); } catch {}
        if (owned.has(key)) owned.delete(key);
        else owned.add(key);
        localStorage.setItem('naruto_owned_partners_v1', JSON.stringify([...owned]));
        renderArticle();
      });
    });

    // Budget Planner: "I have X resources -> how high can I upgrade?"
    const budgetSel = document.getElementById('budgetSlotSel');
    const budgetWrap = document.getElementById('budgetInputsWrap');
    const budgetOut = document.getElementById('budgetResultBox');
    const renderBudgetInputs = () => {
      if (!budgetSel || !budgetWrap) return;
      const sum = budgetSel.value === 'b' ? sumB : sumA;
      if (!sum.hasPriceData || !sum.tiers.length) {
        budgetWrap.innerHTML = `<span class="field-hint">Chưa có bảng giá số lượng cho <b>${esc(sum.char.name)}</b>.</span>`;
        if (budgetOut) budgetOut.style.display = 'none';
        return;
      }
      const itemNames = new Set();
      for (let i = sum.fromLv; i < sum.tiers.length; i++) {
        for (const it of (sum.tiers[i]?.items || [])) itemNames.add(it.name);
      }
      let saved = {};
      try { saved = JSON.parse(localStorage.getItem('naruto_budget_v1') || '{}'); } catch {}
      budgetWrap.innerHTML = [...itemNames].map(name => `
        <label class="duo-field">${esc(name)} đang có
          <input type="number" class="budget-inp" data-bitem="${esc(name)}" min="0" value="${Number(saved[name]) || 0}" />
        </label>`).join('') || '<span class="field-hint">Không có nguyên liệu nào trong khoảng bậc này.</span>';
      if (budgetOut) budgetOut.style.display = 'none';
    };
    const calcBudget = () => {
      if (!budgetSel || !budgetWrap || !budgetOut) return;
      const sum = budgetSel.value === 'b' ? sumB : sumA;
      if (!sum.hasPriceData || !sum.tiers.length) return;
      const have = {};
      budgetWrap.querySelectorAll('.budget-inp').forEach(inp => {
        have[inp.dataset.bitem] = Math.max(0, Number(inp.value) || 0);
      });
      try { localStorage.setItem('naruto_budget_v1', JSON.stringify(have)); } catch {}
      const spent = {};
      let maxStep = sum.fromLv;
      let nextShortfall = [];
      for (let i = sum.fromLv; i < sum.tiers.length; i++) {
        const t = sum.tiers[i];
        const trial = { ...spent };
        let ok = true;
        const misses = [];
        for (const it of (t?.items || [])) {
          const need = (trial[it.name] || 0) + (Number(it.qty) || 0);
          trial[it.name] = need;
          const curHave = have[it.name] || 0;
          if (need > curHave) {
            ok = false;
            misses.push({ name: it.name, short: need - curHave });
          }
        }
        if (ok) {
          Object.assign(spent, trial);
          maxStep = i + 1;
        } else {
          nextShortfall = misses;
          break;
        }
      }
      const nextStepLabel = maxStep < sum.tiers.length ? `${sum.char.tier}+${maxStep + 1}` : null;
      const reachedTarget = maxStep >= sum.toLv;
      budgetOut.style.display = 'flex';
      budgetOut.innerHTML = `
        <div class="duo-subbox-title">
          <span>Kết quả cho <strong>${esc(sum.char.name)}</strong> (từ +${sum.fromLv})</span>
          <span class="badge ${reachedTarget ? 'badge-guided' : 'badge-edited'}">Nâng tối đa: ${esc(sum.char.tier)}+${maxStep}</span>
        </div>
        ${reachedTarget
          ? `<div class="field-hint" style="color:#22c55e">✅ Đủ tài nguyên để lên mục tiêu <b>${esc(sum.char.tier)}+${sum.toLv}</b>!</div>`
          : `<div class="field-hint">Chưa đủ lên mục tiêu <b>${esc(sum.char.tier)}+${sum.toLv}</b> (hiện lên tối đa được <b>+${maxStep}</b>).</div>`}
        ${nextStepLabel && nextShortfall.length
          ? `<div class="pc-totals-grid">${nextShortfall.map(m => `<span class="reward-chip cat-material"><span class="reward-name">Thiếu lên ${esc(nextStepLabel)}: ${esc(m.name)}</span><span class="reward-qty">× ${fmtNum(m.short)}</span></span>`).join('')}</div>`
          : `<div class="field-hint">Bạn đã đủ tài nguyên tới bậc cao nhất trong bảng giá!</div>`}
      `;
    };
    renderBudgetInputs();
    budgetSel?.addEventListener('change', renderBudgetInputs);
    document.getElementById('budgetCalcBtn')?.addEventListener('click', calcBudget);
    document.getElementById('budgetResetBtn')?.addEventListener('click', () => {
      try { localStorage.removeItem('naruto_budget_v1'); } catch {}
      renderBudgetInputs();
    });
  }

  // ==================== BUILD ĐỒNG HÀNH GUIDE ====================
  function renderBuildGuidePage(art, page, prev, next, cat, catHubPage) {
    const thatKiemId = findPageIdBySlug('shop-lvl-100-thất-kiếm') || 'p32';
    const daQuyId = findPageIdBySlug('đá-quý') || 'p16';
    const duoId = findPageIdBySlug('tính-build-cặp-đồng-hành') || 'p40b';
    const imgCount = page.imgs?.length || 0;
    const links = (page.contentLinks || []).filter(l => l && safeUrl(l.href));

    state.lbImages = (page.imgs || []).map((im, i) => ({
      src: safeUrl(typeof im === 'string' ? im : im.src),
      alt: (typeof im === 'object' && im.alt) ? im.alt : `${page.title} — ảnh ${i + 1} / ${imgCount}`
    })).filter(x => x.src);

    const srcToLbIdx = new Map();
    state.lbImages.forEach((im, i) => srcToLbIdx.set(im.src, i));

    const renderImgGroup = (srcs, caption) => {
      const items = srcs.map(src => {
        const lbIdx = srcToLbIdx.has(src) ? srcToLbIdx.get(src) : 0;
        return `
          <figure class="wiki-inline-img">
            <img src="${esc(src)}" alt="${esc(caption)}" loading="lazy" data-lbidx="${lbIdx}" title="Bấm để phóng to" />
            <span class="wiki-inline-img-cap">Ảnh #${lbIdx + 1} · Bấm để phóng to</span>
          </figure>`;
      }).join('');
      return srcs.length === 1 ? items : `<div class="wiki-inline-img-row">${items}</div>`;
    };

    const analysisLinkFor = (label) => {
      const k = String(label || '').toLowerCase();
      if (/^jin1\b/.test(k)) return 'p43';
      if (/^jin2\b/.test(k)) return 'p50';
      if (/^jin3\b/.test(k)) return 'p51';
      if (/^jin4\b/.test(k)) return 'p52';
      if (/^jin5\b/.test(k)) return 'p53';
      if (/^jin6\b/.test(k)) return 'p45';
      if (/^jin7\b/.test(k)) return 'p54';
      if (/^jin8\b/.test(k)) return 'p55';
      if (/^jin9\b/.test(k)) return 'p42';
      if (/^jin10\b/.test(k)) return 'p56';
      if (/^kabuto\b/.test(k)) return 'p57';
      if (/madara\s*lục\s*đạo|ōtsutsuki\s*madara/.test(k)) return 'p59';
      if (/uchiha\s*madara/.test(k)) return 'p58';
      if (/obito\s*cuồng\s*nộ/.test(k)) return 'p49';
      if (/uchiha\s*obito|^obito\b/.test(k)) return 'p48';
      if (/naruto\s*ss|naruto\s*cửu\s*vĩ/.test(k)) return 'p60';
      if (/kinkaku|ginkaku/.test(k)) return 'p61';
      if (/chiyo/.test(k)) return 'p62';
      if (/^d1\b|hashirama/.test(k)) return 'p63';
      if (/^d2\b|tobirama/.test(k)) return 'p64';
      if (/^d3\b|hiruzen/.test(k)) return 'p65';
      if (/^d4\b|minato/.test(k)) return 'p44';
      if (/^d5\b|tsunade/.test(k)) return 'p66';
      if (/tsuchikage|onoki/.test(k)) return 'p67';
      if (/raikage/.test(k)) return 'p68';
      if (/mizukage|mizu\b/.test(k)) return 'p69';
      if (/kazekage|gaara/.test(k)) return 'p70';
      if (/pain\s*yahiko/.test(k)) return 'p71';
      if (/pain\s*lục\s*đạo/.test(k)) return 'p80';
      if (/kakuzu/.test(k)) return 'p72';
      if (/deidara/.test(k)) return 'p73';
      if (/tobi/.test(k)) return 'p74';
      if (/^hidan\b/.test(k)) return 'p46';
      if (/konan/.test(k)) return 'p75';
      if (/kisame/.test(k)) return 'p76';
      if (/itachi/.test(k)) return 'p77';
      if (/zetsu/.test(k)) return 'p78';
      if (/sasori/.test(k)) return 'p79';
      if (/^hanzo\b/.test(k)) return 'p41';
      if (/hebi/.test(k)) return 'p47';
      return '';
    };

    const renderPartnerBadges = (tier, names) => `
      <div class="bg-tier-row">
        <span class="badge ${tier === 'SSS' ? 'badge-milestone' : 'badge-edited'}">${esc(tier)}</span>
        <div class="bg-chip-list">
          ${names.map(n => {
            const pid = analysisLinkFor(n);
            return pid
              ? `<button type="button" class="bg-partner-chip is-link" data-jump="${esc(pid)}" title="Mở bài phân tích ${esc(n)}">${esc(n)} ↗</button>`
              : `<span class="bg-partner-chip">${esc(n)}</span>`;
          }).join('')}
        </div>
      </div>`;

    const renderGemsBlock = (title, note, gems) => `
      <div class="bg-gem-box">
        <div class="bg-gem-head">
          <strong>${esc(title)}</strong>
          ${note ? `<span class="field-hint">${esc(note)}</span>` : ''}
        </div>
        <div class="bg-gem-grid">
          ${gems.map(g => `
            <div class="bg-gem-slot">
              <span class="bg-gem-name">${esc(g.name)}</span>
              ${g.note ? `<small>${esc(g.note)}</small>` : ''}
            </div>`).join('')}
        </div>
      </div>`;

    const renderWeapons = (items) => `
      <ul class="bg-weapon-list">
        ${items.map(w => `<li><strong>${esc(w.name)}</strong> — ${esc(w.desc)}</li>`).join('')}
      </ul>`;

    const toc = [
      { id: 'bg-gear', label: 'Tổng quan Trang bị Lục Đạo' },
      { id: 'bg-main', label: 'Main: Nhân Vật Chính' },
      { id: 'bg-dps', label: 'Full Sát Thương' },
      { id: 'bg-nocc', label: 'Không có khống chế (CC)' },
      { id: 'bg-tankcc', label: 'Tank Dame có choáng (CC)' }
    ];

    const tabsHtml = `
      <div class="wiki-media-tabs" id="wikiMediaTabs">
        <button type="button" class="tab ${state.mediaTab === 'all' ? 'active' : ''}" data-mtab="all">Bài viết đầy đủ</button>
        <button type="button" class="tab ${state.mediaTab === 'text' ? 'active' : ''}" data-mtab="text">Chỉ chữ</button>
        ${imgCount ? `<button type="button" class="tab ${state.mediaTab === 'imgs' ? 'active' : ''}" data-mtab="imgs">Thư viện ảnh <span class="tab-count">${imgCount}</span></button>` : ''}
        ${links.length ? `<button type="button" class="tab ${state.mediaTab === 'links' ? 'active' : ''}" data-mtab="links">Liên kết <span class="tab-count">${links.length}</span></button>` : ''}
      </div>`;

    art.innerHTML = `
      <div class="wiki-doc-layout">
        <div class="wiki-doc-body">
          <header class="wiki-art-head">
            <div class="wiki-breadcrumb">
              <button type="button" class="wiki-bc-btn" data-jump="${esc(PAGES[0].id)}">Trang chủ</button>
              ${cat ? `<span>›</span>${catHubPage && catHubPage.id !== page.id ? `<button type="button" class="wiki-bc-btn" data-jump="${esc(catHubPage.id)}">${esc(cat.title)}</button>` : `<span>${esc(cat.title)}</span>`}` : ''}
              <span>›</span><span>${esc(page.title)}</span>
            </div>
            <h2>⚔️ ${esc(page.title)}</h2>
            <p class="bg-lead">Tổng hợp cách phối <strong>trang bị Lục Đạo (Lv 50 / 90 / 100)</strong>, <strong>Thất Kiếm</strong> và <strong>đá quý</strong> theo từng nhóm vai trò đồng hành.</p>
            <div class="bg-quick-actions">
              <button type="button" class="btn btn-sm btn-primary" data-jump="${esc(duoId)}">🛠️ Tính Build &amp; Ghép cặp</button>
              <button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(thatKiemId)}">🗡️ Xem SHOP LVL 100 (Thất Kiếm)</button>
              <button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(daQuyId)}">💎 Xem trang Đá Quý</button>
              <span class="badge badge-edited">🖼 ${imgCount} ảnh</span>
            </div>
          </header>

          ${tabsHtml}

          <details class="wiki-toc-mobile">
            <summary>Mục lục nhanh (${toc.length} phần)</summary>
            <div class="wiki-toc-list">
              ${toc.map(t => `<button type="button" class="wiki-toc-chip" data-toc="${esc(t.id)}">${esc(t.label)}</button>`).join('')}
            </div>
          </details>

          <section class="wiki-sec-card" id="bg-gear">
            <div class="wiki-sec-card-head">
              <h3><span class="wiki-sec-num">#1</span><span>Tổng quan Trang bị Lục Đạo &amp; Thất Kiếm</span></h3>
            </div>
            <div class="wiki-sec-body">
              <p>Ở các mốc <strong>Lv 50, Lv 90 và Lv 100</strong>, trang bị Lục Đạo có hiệu ứng đặc biệt — <strong>chỉ cần đeo 1 món</strong> là kích hoạt hiệu ứng của bộ đó.</p>
              <div class="summary-table-wrap bg-table-wrap">
                <table class="summary-table bg-table">
                  <thead>
                    <tr>
                      <th>Giai đoạn</th>
                      <th>Vị trí gợi ý</th>
                      <th>Set / Trang bị</th>
                      <th>Hiệu ứng chính</th>
                      <th>Phù hợp với</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><span class="badge badge-note">Lv 50</span></td>
                      <td rowspan="3">Áo, Đai lưng, Dây chuyền<br/><small>(Phòng TT / NT / AT)</small></td>
                      <td><strong>Gama (Cóc)</strong></td>
                      <td>Sát thương kỹ năng <strong>+15%</strong></td>
                      <td>Tất cả đồng hành — <strong>bắt buộc nên có 1 món</strong></td>
                    </tr>
                    <tr>
                      <td><span class="badge badge-note">Lv 50</span></td>
                      <td><strong>Manda (Rắn)</strong></td>
                      <td>Rút <strong>2% máu hiện tại</strong> của đối thủ mỗi hiệp</td>
                      <td>Đồng hành chuyên boss (Hanzo) hoặc ăn boss nhanh</td>
                    </tr>
                    <tr>
                      <td><span class="badge badge-note">Lv 50</span></td>
                      <td><strong>Katsuyu (Sên)</strong></td>
                      <td>Tăng <strong>15% sát thương chí mạng</strong></td>
                      <td>Full dame / bạo kích cao (Tank không cần)</td>
                    </tr>
                    <tr>
                      <td><span class="badge badge-edited">Lv 90</span></td>
                      <td rowspan="3">Mũ (Phòng TK),<br/>Hộ Ngạch (HP)</td>
                      <td><strong>Thể 9x</strong></td>
                      <td><strong>+15% tỉ lệ choáng</strong></td>
                      <td>Mọi đồng hành có CC (trừ Jin3, Jin4…)</td>
                    </tr>
                    <tr>
                      <td><span class="badge badge-edited">Lv 90</span></td>
                      <td><strong>Nhẫn 9x</strong></td>
                      <td>Tăng <strong>15% sát thương gây ra</strong></td>
                      <td>Tất cả đồng hành — <strong>nên có 1 món</strong></td>
                    </tr>
                    <tr>
                      <td><span class="badge badge-edited">Lv 90</span></td>
                      <td><strong>Ảo 9x</strong></td>
                      <td>Hút máu = <strong>10% ST gây ra</strong> (tối đa 10k, theo liên kích)</td>
                      <td>Nhiều skill liên kích (Jin9, Naruto SS, Kazekage, Jin1…)</td>
                    </tr>
                    <tr>
                      <td><span class="badge badge-milestone">Lv 100</span></td>
                      <td>Vũ khí</td>
                      <td><strong>7 thanh Thất Kiếm</strong></td>
                      <td>Hiệu ứng riêng theo từng thanh</td>
                      <td>
                        Build theo tình huống —
                        <button type="button" class="link-btn" data-jump="${esc(thatKiemId)}">Mở chi tiết Thất Kiếm →</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="w-callout">Ví dụ hiệu ứng <strong>Manda (Rắn)</strong>: mục tiêu có 100M máu thì hiệp 1 rút 2% (2M), hiệp 2 rút 2% của 98M… rất mạnh khi đánh boss máu lớn.</div>
            </div>
          </section>

          <section class="wiki-sec-card bg-arch-card" id="bg-main">
            <div class="wiki-sec-card-head">
              <h3><span class="wiki-sec-num">#2</span><span>Main: Nhân Vật Chính</span></h3>
              <span class="badge badge-guided">Hướng Tank / CC</span>
            </div>
            <div class="wiki-sec-body">
              ${renderImgGroup([
                'images/wiki/build-dong-hanh/img-00.webp',
                'images/wiki/build-dong-hanh/img-01.webp',
                'images/wiki/build-dong-hanh/img-02.webp'
              ], 'Build Main - Nhân Vật Chính')}

              <h4 class="bg-subhead">🗡️ Vũ khí khuyên dùng</h4>
              ${renderWeapons([
                { name: 'Shibuki (Cây Ảo)', desc: 'Khỏi xài đá tốc vì tự động được ra đòn trước nếu thua tốc và né hiệp đầu tiên. Nếu không sốc được trong 1 chuỗi CC sẽ mất lợi thế khi đánh dài hơi.' },
                { name: 'VIP 9', desc: 'Vũ khí OP thứ 2 của Main. Chỉ số thủ của Main vượt trội hơn cả đồng hành SS nên sát thương kết liễu phụ thuộc vào dame đốt.' },
                { name: 'VIP 11', desc: 'Main cầm VIP 11 cực mạnh, gần như chỉ ngại kèo Jin6 / Hanzo.' }
              ])}

              <h4 class="bg-subhead">🛡️ Trang bị Lục Đạo, Ashi &amp; Pet</h4>
              <div class="bg-set-grid">
                <div class="bg-set-box">
                  <strong>Trước Lv 120</strong>
                  <ul class="w-list">
                    <li><strong>3 món Thể 9x</strong> — lấy khống chế (CC)</li>
                    <li><strong>1 Nhẫn 9x</strong> — thêm sát thương</li>
                    <li><strong>1 Ảo 9x</strong> — lấy hồi phục</li>
                  </ul>
                </div>
                <div class="bg-set-box">
                  <strong>Khi lên Lv 120</strong>
                  <ul class="w-list">
                    <li><strong>1 món 120</strong> (HP)</li>
                    <li><strong>1 Ảo 9x · 1 Nhẫn 9x · 1 Thể 9x · 1 Gama 50</strong></li>
                  </ul>
                </div>
              </div>
              <div class="bg-extra-pills">
                <span class="reward-chip cat-material"><span class="reward-name">Ashi</span><span class="reward-qty">Full Thủ + Chống + Máu</span></span>
                <span class="reward-chip cat-currency"><span class="reward-name">Pet</span><span class="reward-qty">7 Vĩ / 8 Vĩ</span></span>
              </div>

              <h4 class="bg-subhead">💎 Cơ cấu đá quý tham khảo</h4>
              ${renderGemsBlock('Main hướng Tank', 'Đủ bền để câu CC & dame đốt', [
                { name: 'Chính xác' },
                { name: 'Dẻo dai' },
                { name: 'Sinh Mệnh (HP)' },
                { name: 'Phòng TK' },
                { name: 'Chống đỡ' },
                { name: 'Phòng HP / Bị động' }
              ])}
              <div class="w-callout">Lưu ý: <strong>Đá Né</strong> chỉ dùng cho Main Ảo cầm VIP 9 để one-hit boss, cơ bản không cần thiết.</div>
              ${renderImgGroup([
                'images/wiki/build-dong-hanh/img-03.webp',
                'images/wiki/build-dong-hanh/img-04.webp'
              ], 'Đá quý Main tham khảo')}
            </div>
          </section>

          <section class="wiki-sec-card bg-arch-card" id="bg-dps">
            <div class="wiki-sec-card-head">
              <h3><span class="wiki-sec-num">#3</span><span>Đồng hành Full Sát Thương</span></h3>
              <span class="badge badge-video">Full DPS / Sốc dame</span>
            </div>
            <div class="wiki-sec-body">
              <div class="bg-tier-box">
                ${renderPartnerBadges('SSS', ['Jin7', 'Jin9', 'Jin8 (full dame)', 'Kabuto (full dame)', 'Jin1 (full dame)'])}
                ${renderPartnerBadges('SS', ['Mizukage (full dame)', 'Tsuchikage', 'Naruto SS', 'D3', 'Raikage', 'Kazekage (full dame)'])}
              </div>
              ${renderImgGroup(['images/wiki/build-dong-hanh/img-05.webp'], 'Build đồng hành Full Sát Thương')}

              <h4 class="bg-subhead">🗡️ Vũ khí khuyên dùng</h4>
              ${renderWeapons([
                { name: 'Nuibari (Cây Roi)', desc: 'Phù hợp cho đồng hành Nhẫn thuật one-hit nhờ bỏ qua phòng thủ và cộng thêm chỉ số tất sát.' },
                { name: 'Hiramekarei (Cây Ván)', desc: 'Buff dame ổn định lâu dài, không phụ thuộc may rủi như Nuibari.' },
                { name: 'Kabutowari (Cây Phá Kích)', desc: 'Khắc chế các đồng hành có bị động cao như Mizukage, Jin1, D1.' },
                { name: 'Shibuki', desc: 'Không cần đá tốc (ưu tiên dame trước nếu thua tốc và né hiệp đầu). Nếu không sốc được trong 1 chuỗi CC sẽ mất lợi thế khi đánh dài hơi.' },
                { name: 'Kiba (Cây Chính Xác)', desc: 'Dùng khi đối thủ có né cao hơn chính xác bản thân khoảng 4–5k.' }
              ])}

              <h4 class="bg-subhead">🛡️ Trang bị Lục Đạo</h4>
              <div class="bg-set-grid">
                <div class="bg-set-box">
                  <strong>3 món bắt buộc</strong>
                  <ul class="w-list">
                    <li><strong>1 Gama 50</strong> (+15% ST kỹ năng)</li>
                    <li><strong>1 Nhẫn 90</strong> (+15% ST gây ra)</li>
                    <li><strong>1 Sên / Katsuyu 50</strong> (+15% ST chí mạng)</li>
                  </ul>
                </div>
                <div class="bg-set-box">
                  <strong>2 món phụ</strong>
                  <ul class="w-list">
                    <li><strong>1 Thể thuật</strong> — lấy hiệu ứng CC</li>
                    <li><strong>1 Ảo 90</strong> — hút máu (hợp nhiều liên kích)</li>
                    <li>Không có liên kích → thay Ảo bằng <strong>món Máu 120</strong></li>
                  </ul>
                </div>
              </div>

              <h4 class="bg-subhead">💎 Cơ cấu đá quý tham khảo</h4>
              <div class="bg-gem-pair">
                ${renderGemsBlock('All-in (Được ăn cả ngã về không)', 'Jin7, Mizukage, Tsuchikage, Naruto SS', [
                  { name: 'Công TK' },
                  { name: 'Công HP' },
                  { name: 'Tốc đánh' },
                  { name: 'Chính xác' },
                  { name: 'Phá kích' },
                  { name: 'Bạo kích' }
                ])}
                ${renderGemsBlock('Tank Dame đánh lâu dài', 'Jin9, Kabuto, Mizukage', [
                  { name: 'Máu (HP)', note: 'Đá 5 là dùng được' },
                  { name: 'Dẻo dai', note: 'Chống sốc dame ngược' },
                  { name: 'Tốc đánh', note: 'Thua tốc → thay Phòng TK' },
                  { name: 'Chính xác' },
                  { name: 'Phá kích' },
                  { name: 'Bạo kích' }
                ])}
              </div>
            </div>
          </section>

          <section class="wiki-sec-card bg-arch-card" id="bg-nocc">
            <div class="wiki-sec-card-head">
              <h3><span class="wiki-sec-num">#4</span><span>Đồng hành không có kỹ năng khống chế (CC)</span></h3>
              <span class="badge badge-note">Khuyên dùng Full Tank</span>
            </div>
            <div class="wiki-sec-body">
              <div class="bg-tier-box">
                ${renderPartnerBadges('SSS', ['Jin3', 'Jin4'])}
                ${renderPartnerBadges('SS', ['Zetsu', 'D5', 'Deidara', 'Tobi', 'Sasori', 'Uchiha Obito'])}
              </div>
              ${renderImgGroup(['images/wiki/build-dong-hanh/img-06.webp'], 'Build đồng hành không có khống chế (CC)')}

              <h4 class="bg-subhead">🗡️ Vũ khí khuyên dùng</h4>
              ${renderWeapons([
                { name: 'Kabutowari (Cây Phá Kích)', desc: 'Khắc chế đồng hành có bị động như Mizukage, Jin1, D1; tương tác dame cực tốt với Jin3, Jin4, Madara Lục Đạo.' },
                { name: 'VIP 9', desc: 'Dame đốt cực ngon cho các trận đấu dài hơi.' }
              ])}

              <h4 class="bg-subhead">🛡️ Trang bị Lục Đạo (Bắt buộc)</h4>
              <div class="bg-extra-pills">
                <span class="reward-chip cat-currency"><span class="reward-name">1 Gama 50</span></span>
                <span class="reward-chip cat-currency"><span class="reward-name">3 Nhẫn 90</span></span>
                <span class="reward-chip cat-currency"><span class="reward-name">1 Ảo 90</span></span>
              </div>

              <h4 class="bg-subhead">💎 Cơ cấu đá quý tham khảo</h4>
              ${renderGemsBlock('Full Tank', 'Jin3, Jin4, Zetsu', [
                { name: 'Máu (HP)', note: 'Đá 5 là dùng được' },
                { name: 'Dẻo dai', note: 'Chống sốc dame ngược' },
                { name: 'Chính xác' },
                { name: 'Phòng TK' },
                { name: 'Phá kích' },
                { name: 'Chống đỡ', note: 'Nên dùng set Chống đỡ 10' }
              ])}
            </div>
          </section>

          <section class="wiki-sec-card bg-arch-card" id="bg-tankcc">
            <div class="wiki-sec-card-head">
              <h3><span class="wiki-sec-num">#5</span><span>Đồng hành Tank Dame có kỹ năng choáng (CC)</span></h3>
              <span class="badge badge-edited">Đa dụng / Bền</span>
            </div>
            <div class="wiki-sec-body">
              <div class="bg-tier-box">
                ${renderPartnerBadges('SSS', ['Jin5', 'Kabuto', 'Jin8', 'Jin1', 'Madara Lục Đạo'])}
                ${renderPartnerBadges('SS', ['Tsuchikage', 'Mizukage', 'D4'])}
              </div>
              ${renderImgGroup([
                'images/wiki/build-dong-hanh/img-07.webp',
                'images/wiki/build-dong-hanh/img-08.webp'
              ], 'Build đồng hành Tank Dame có CC')}

              <h4 class="bg-subhead">🗡️ Vũ khí khuyên dùng</h4>
              ${renderWeapons([
                { name: 'Thất Kiếm theo nhu cầu', desc: 'Tùy đội hình chọn Thể / Samehada / VIP 9 / Chính xác (Kiba).' },
                { name: 'Ưu tiên khi ít buff', desc: 'Nên lấy cây Thất Kiếm Thể 9x.' }
              ])}

              <h4 class="bg-subhead">🛡️ Trang bị Lục Đạo</h4>
              <p><strong>Khung bắt buộc:</strong> 1 Gama 50 · 1 Nhẫn 90 · 1 Thể 90.</p>
              <div class="bg-set-grid">
                <div class="bg-set-box">
                  <strong>Set 1: Tank Dame (Jin8, Kabuto)</strong>
                  <p>Thất Kiếm · 1 Thể · 1 món Phòng TK 120 · 1 Ảo 9x · 1 Gama · 1 Nhẫn.</p>
                </div>
                <div class="bg-set-box">
                  <strong>Set 2: Thuần Tank Dame (D4, Jin8, Raikage)</strong>
                  <p>Thất Kiếm · 3 Thể · 1 Nhẫn · 1 Gama.<br/><small>Tối ưu set 3 món lấy <strong>54k máu</strong> cho đồng hành ít liên kích (bỏ Ảo 90).</small></p>
                </div>
              </div>

              <h4 class="bg-subhead">💎 Cơ cấu đá quý tham khảo</h4>
              ${renderGemsBlock('Tank Dame cân bằng', 'Đủ trâu & giữ được áp lực CC', [
                { name: 'Máu (HP)', note: 'Đá 5 là dùng được' },
                { name: 'Dẻo dai', note: 'Chống sốc dame ngược' },
                { name: 'Chính xác' },
                { name: 'Phòng TK' },
                { name: 'Phá kích', note: 'Hoặc thay bằng Phòng HP' },
                { name: 'Chống đỡ', note: 'Nên dùng set Chống đỡ 10' }
              ])}
            </div>
          </section>

          <div class="wiki-pager">
            ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
            ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
          </div>
        </div>

        <aside class="wiki-toc-rail" aria-label="Mục lục trang">
          <div class="wiki-toc-rail-title">Trong trang này (${toc.length})</div>
          <div class="wiki-toc-rail-list">
            ${toc.map((t, i) => `<button type="button" class="wiki-toc-link ${i === 0 ? 'active' : ''}" data-toc="${esc(t.id)}">${esc(t.label)}</button>`).join('')}
          </div>
        </aside>
      </div>`;

    art.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => selectPage(btn.dataset.jump)));
    art.querySelectorAll('[data-mtab]').forEach(btn => btn.addEventListener('click', () => {
      state.mediaTab = btn.dataset.mtab;
      renderArticle();
    }));
    art.querySelectorAll('[data-lbidx]').forEach(img => {
      img.addEventListener('click', () => openLightbox(Number(img.dataset.lbidx)));
    });
    art.querySelectorAll('[data-toc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(btn.dataset.toc);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const det = btn.closest('details');
        if (det) det.removeAttribute('open');
      });
    });

    if (tocObserver) tocObserver.disconnect();
    const tocLinks = [...art.querySelectorAll('.wiki-toc-link')];
    if (tocLinks.length && 'IntersectionObserver' in window) {
      tocObserver = new IntersectionObserver(entries => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (!visible.length) return;
        const id = visible[0].target.id;
        tocLinks.forEach(l => l.classList.toggle('active', l.dataset.toc === id));
      }, { rootMargin: '-90px 0px -65% 0px', threshold: 0.01 });
      toc.forEach(t => {
        const el = document.getElementById(t.id);
        if (el) tocObserver.observe(el);
      });
    }
  }

  // ==================== PARTNER ANALYSIS PAGES (p41–p47) ====================
  function renderAnalysisCharPage(art, page, prev, next, cat, catHubPage, analysisChar) {
    const buildId = findPageIdBySlug('build-đồng-hành') || 'p40';
    const duoId = findPageIdBySlug('tính-build-cặp-đồng-hành') || 'p40b';
    const thatKiemId = findPageIdBySlug('shop-lvl-100-thất-kiếm') || 'p32';
    const imgCount = page.imgs?.length || 0;
    const vidCount = page.iframes?.length || 0;
    const links = (page.contentLinks || []).filter(l => l && safeUrl(l.href));

    state.lbImages = (page.imgs || []).map((im, i) => ({
      src: safeUrl(typeof im === 'string' ? im : im.src),
      alt: (typeof im === 'object' && im.alt) ? im.alt : `${page.title} — ảnh ${i + 1} / ${imgCount}`
    })).filter(x => x.src);

    const srcToLbIdx = new Map();
    state.lbImages.forEach((im, i) => srcToLbIdx.set(im.src, i));

    // Group blocks into clean sections
    const sections = [];
    let current = { id: 'an-sec-0', title: null, items: [], kind: 'default' };
    const detectKind = (title) => {
      const t = String(title || '').toLowerCase();
      if (/^ưu điểm/i.test(t)) return 'pros';
      if (/^nhược điểm/i.test(t)) return 'cons';
      if (/^kỹ năng/i.test(t)) return 'skills';
      if (/^thiên phú/i.test(t)) return 'talents';
      if (/video/i.test(t)) return 'video';
      return 'default';
    };

    for (const b of (page.blocks || [])) {
      if (!b || !b.type) continue;
      if (b.type === 'heading') {
        if (current.title !== null || current.items.length > 0) sections.push(current);
        const hTitle = String(b.text || '').trim();
        current = { id: `an-sec-${sections.length + 1}`, title: hTitle, items: [], kind: detectKind(hTitle) };
      } else {
        current.items.push(b);
      }
    }
    if (current.title !== null || current.items.length > 0) sections.push(current);

    const formatRichLine = (line) => {
      const lm = line.match(/^([A-Za-zÀ-ỹ0-9\s/()]+?)\s*:\s*(.+)$/);
      if (lm && lm[1].length <= 36 && /^(Ashi|Đá|Đá quý|Bát môn|Pet|Trang bị|Vũ khí|Combo|Đồng hành đi cùng|Lối chơi|Hồi chiêu|Tiêu hao|Lưu ý|Tóm lại|Đặc biệt|Cấp SSS|Cấp SS|QTE|Shibuki|Nuibari|Hiramekarei|Kabutowari|Kiba|VIP\s*\d+)/i.test(lm[1])) {
        return `<strong>${esc(lm[1])}:</strong> ${esc(lm[2])}`;
      }
      return esc(line);
    };

    const renderSectionBody = (sec) => {
      const parts = [];
      let imgBuf = [];
      let vidBuf = [];
      let skillBuf = null;

      const flushImgs = () => {
        if (!imgBuf.length) return;
        const html = imgBuf.map(im => {
          const lbIdx = srcToLbIdx.has(im.src) ? srcToLbIdx.get(im.src) : 0;
          return `
            <figure class="wiki-inline-img">
              <img src="${esc(im.src)}" alt="${esc(im.alt || sec.title || page.title)}" loading="lazy" data-lbidx="${lbIdx}" title="Bấm để phóng to" />
              <span class="wiki-inline-img-cap">Ảnh #${lbIdx + 1} · Bấm để phóng to</span>
            </figure>`;
        }).join('');
        parts.push(imgBuf.length === 1 ? html : `<div class="wiki-inline-img-row">${html}</div>`);
        imgBuf = [];
      };

      const flushVids = () => {
        if (!vidBuf.length) return;
        vidBuf.forEach(v => {
          parts.push(`
            <div class="wiki-inline-video">
              <div class="wiki-vid-head">
                <span>🎬 ${esc(v.title || 'Video tham khảo')}</span>
                <a href="${esc(v.embSrc.replace('/embed/', '/watch?v='))}" target="_blank" rel="noopener noreferrer">Mở ↗</a>
              </div>
              <div class="video-frame"><iframe src="${esc(v.embSrc)}" title="${esc(v.title || 'Video')}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
            </div>`);
        });
        vidBuf = [];
      };

      const flushSkill = () => {
        if (!skillBuf) return;
        parts.push(`
          <div class="an-skill-card">
            <div class="an-skill-head">
              <strong>${esc(skillBuf.title)}</strong>
              <div class="an-skill-meta">
                ${skillBuf.cd ? `<span class="badge badge-note">⏱ ${esc(skillBuf.cd)}</span>` : ''}
                ${skillBuf.cost ? `<span class="badge badge-edited">⚡ ${esc(skillBuf.cost)}</span>` : ''}
              </div>
            </div>
            ${skillBuf.lines.map(l => `<p>${formatRichLine(l)}</p>`).join('')}
          </div>`);
        skillBuf = null;
      };

      for (const item of sec.items) {
        if (item.type === 'img') {
          const src = safeUrl(item.src);
          if (!src) continue;
          flushSkill(); flushVids();
          imgBuf.push({ src, alt: item.alt || null });
          continue;
        }
        flushImgs();

        if (item.type === 'video') {
          const embSrc = normalizeEmbedSrc(item);
          if (!embSrc) continue;
          flushSkill();
          vidBuf.push({ embSrc, title: item.title || sec.title || 'Video tham khảo' });
          continue;
        }
        flushVids();

        const line = String(item.text || '').trim();
        if (!line) continue;

        if (sec.kind === 'skills') {
          if (/^Kỹ năng\s+\d+/i.test(line)) {
            flushSkill();
            skillBuf = { title: line, cd: '', cost: '', lines: [] };
            continue;
          }
          if (skillBuf) {
            if (/^Hồi chiêu\s*:/i.test(line)) {
              skillBuf.cd = line.replace(/^Hồi chiêu\s*:\s*/i, '').trim();
              continue;
            }
            if (/^Tiêu hao\s*:/i.test(line) && line.length < 40) {
              skillBuf.cost = line.replace(/^Tiêu hao\s*:\s*/i, '').trim();
              continue;
            }
            skillBuf.lines.push(line);
            continue;
          }
        }

        if (/^(=>|Lưu ý|Mẹo|Chú ý|Quan trọng|Tóm lại)/i.test(line)) {
          parts.push(`<div class="w-callout">${formatRichLine(line)}</div>`);
          continue;
        }

        parts.push(`<p>${formatRichLine(line)}</p>`);
      }
      flushSkill();
      flushImgs();
      flushVids();
      return parts.join('') || '<p style="color:var(--text-3);font-style:italic">(Xem tiếp mục bên dưới)</p>';
    };

    const toc = sections.filter(s => s.title).map(s => ({
      id: s.id,
      label: s.title.length > 42 ? `${s.title.slice(0, 40)}…` : s.title
    }));

    const tabsHtml = `
      <div class="wiki-media-tabs" id="wikiMediaTabs">
        <button type="button" class="tab ${state.mediaTab === 'all' ? 'active' : ''}" data-mtab="all">Bài viết đầy đủ</button>
        <button type="button" class="tab ${state.mediaTab === 'text' ? 'active' : ''}" data-mtab="text">Chỉ chữ</button>
        ${vidCount ? `<button type="button" class="tab ${state.mediaTab === 'vids' ? 'active' : ''}" data-mtab="vids">Video <span class="tab-count">${vidCount}</span></button>` : ''}
        ${imgCount ? `<button type="button" class="tab ${state.mediaTab === 'imgs' ? 'active' : ''}" data-mtab="imgs">Thư viện ảnh <span class="tab-count">${imgCount}</span></button>` : ''}
        ${links.length ? `<button type="button" class="tab ${state.mediaTab === 'links' ? 'active' : ''}" data-mtab="links">Liên kết <span class="tab-count">${links.length}</span></button>` : ''}
      </div>`;

    const sp = analysisChar ? hasSpecialCost(analysisChar.tier, analysisChar.name) : false;

    const sectionIcon = (kind) => {
      if (kind === 'pros') return '✅ ';
      if (kind === 'cons') return '⚠️ ';
      if (kind === 'skills') return '🔥 ';
      if (kind === 'talents') return '✨ ';
      if (kind === 'video') return '🎬 ';
      return '';
    };

    const cardsHtml = sections.map((sec, sIdx) => {
      const cls = sec.kind === 'pros' ? 'an-card-pros'
        : sec.kind === 'cons' ? 'an-card-cons'
        : '';
      const head = sec.title ? `
        <div class="wiki-sec-card-head">
          <h3><span class="wiki-sec-num">#${sIdx + 1}</span><span>${sectionIcon(sec.kind)}${esc(sec.title)}</span></h3>
        </div>` : '';
      return `
        <section class="wiki-sec-card an-sec-card ${cls}" id="${esc(sec.id)}">
          ${head}
          <div class="wiki-sec-body">${renderSectionBody(sec)}</div>
        </section>`;
    }).join('');

    const showRail = toc.length >= 2;
    art.innerHTML = `
      <div class="wiki-doc-layout ${showRail ? '' : 'no-rail'}">
        <div class="wiki-doc-body">
          <header class="wiki-art-head">
            <div class="wiki-breadcrumb">
              <button type="button" class="wiki-bc-btn" data-jump="${esc(PAGES[0].id)}">Trang chủ</button>
              ${cat ? `<span>›</span>${catHubPage && catHubPage.id !== page.id ? `<button type="button" class="wiki-bc-btn" data-jump="${esc(catHubPage.id)}">${esc(cat.title)}</button>` : `<span>${esc(cat.title)}</span>`}` : ''}
              <span>›</span><span>${esc(page.title)}</span>
            </div>
            <h2>${esc(page.title)}</h2>
            <div class="bg-quick-actions">
              ${analysisChar ? `<button type="button" class="wiki-char-cost-btn ${sp ? 'is-special' : ''}" data-charcost="${esc(analysisChar.name)}" data-chartier="${esc(analysisChar.tier)}">${sp ? '⭐ Giá nâng bậc riêng' : `💰 Giá nâng bậc (${analysisChar.tier})`}</button>` : ''}
              <button type="button" class="btn btn-sm btn-primary" data-jump="${esc(duoId)}">🛠️ Ghép cặp (Duo Builder)</button>
              <button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(buildId)}">⚔️ Build Đồng hành</button>
              <button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(thatKiemId)}">🗡️ Thất Kiếm (Lv 100)</button>
              ${vidCount ? `<span class="badge badge-video">🎬 ${vidCount} video</span>` : ''}
              ${imgCount ? `<span class="badge badge-edited">🖼 ${imgCount} ảnh</span>` : ''}
            </div>
          </header>

          ${tabsHtml}

          ${showRail ? `
            <details class="wiki-toc-mobile">
              <summary>Mục lục nhanh (${toc.length} phần)</summary>
              <div class="wiki-toc-list">
                ${toc.map(t => `<button type="button" class="wiki-toc-chip" data-toc="${esc(t.id)}">${esc(t.label)}</button>`).join('')}
              </div>
            </details>` : ''}

          ${cardsHtml}

          <div class="wiki-pager">
            ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
            ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
          </div>
        </div>

        ${showRail ? `
          <aside class="wiki-toc-rail" aria-label="Mục lục trang">
            <div class="wiki-toc-rail-title">Trong trang này (${toc.length})</div>
            <div class="wiki-toc-rail-list">
              ${toc.map((t, i) => `<button type="button" class="wiki-toc-link ${i === 0 ? 'active' : ''}" data-toc="${esc(t.id)}">${esc(t.label)}</button>`).join('')}
            </div>
          </aside>` : ''}
      </div>`;

    art.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => selectPage(btn.dataset.jump)));
    art.querySelectorAll('[data-mtab]').forEach(btn => btn.addEventListener('click', () => {
      state.mediaTab = btn.dataset.mtab;
      renderArticle();
    }));
    art.querySelectorAll('[data-lbidx]').forEach(img => {
      img.addEventListener('click', () => openLightbox(Number(img.dataset.lbidx)));
    });
    art.querySelectorAll('[data-charcost]').forEach(btn => {
      btn.addEventListener('click', () => openPartnerModal(btn.dataset.chartier, btn.dataset.charcost, 'view'));
    });
    art.querySelectorAll('[data-toc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(btn.dataset.toc);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const det = btn.closest('details');
        if (det) det.removeAttribute('open');
      });
    });

    if (tocObserver) tocObserver.disconnect();
    const tocLinks = [...art.querySelectorAll('.wiki-toc-link')];
    if (tocLinks.length && 'IntersectionObserver' in window) {
      tocObserver = new IntersectionObserver(entries => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (!visible.length) return;
        const id = visible[0].target.id;
        tocLinks.forEach(l => l.classList.toggle('active', l.dataset.toc === id));
      }, { rootMargin: '-90px 0px -65% 0px', threshold: 0.01 });
      toc.forEach(t => {
        const el = document.getElementById(t.id);
        if (el) tocObserver.observe(el);
      });
    }
  }

  // ==================== TIER LIST ĐỒNG HÀNH (p40c) ====================
  function renderTierListPage(art, page, prev, next, cat, catHubPage) {
    const duoId = findPageIdBySlug('tính-build-cặp-đồng-hành') || 'p40b';
    const buildId = findPageIdBySlug('build-đồng-hành') || 'p40';
    const tiers = [
      {
        rank: 'S+',
        label: 'Đỉnh cao Meta',
        color: '#f97316',
        items: [
          { name: 'Jin9 (Cửu Vĩ)', tier: 'SSS', pid: 'p42', tags: ['pvp', 'support'], note: 'Vua PvP, buff +10% mọi chỉ số, QTE 5% kết liễu + phản dame' },
          { name: 'Kabuto Tiên Nhân', tier: 'SSS', pid: 'p57', tags: ['pvp'], note: 'Hồi 7% HP bất chấp giảm hồi máu, hồi sinh, phản CC' },
          { name: 'Ōtsutsuki Madara', tier: 'SSS', pid: 'p59', tags: ['pvp'], note: 'Miễn 100% ST đòn thường, +100% công thể thuật, QTE 5% kết liễu' },
          { name: 'Jin8 (Bát Vĩ)', tier: 'SSS', pid: 'p55', tags: ['pvp', 'support'], note: 'Buff +20% HP, khóa hồi chakra 5 hiệp, 25% phản toàn bộ ST' },
          { name: 'Jin10 (Thập Vĩ)', tier: 'SSS', pid: 'p56', tags: ['pvp'], note: 'Né mọi đòn 3 hiệp đầu PvP, bỏ qua hồi chiêu tất cả kỹ năng' }
        ]
      },
      {
        rank: 'S',
        label: 'Rất mạnh / Chuyên dụng',
        color: '#eab308',
        items: [
          { name: 'Jin7 (Thất Vĩ)', tier: 'SSS', pid: 'p54', tags: ['pvp'], note: '3/4 skill choáng, +50% tất sát PvP, tự giải debuff' },
          { name: 'Jin1 (Nhất Vĩ)', tier: 'SSS', pid: 'p43', tags: ['pvp'], note: 'Tank Dame có CC & bị động khó chịu' },
          { name: 'Jin4 (Tứ Vĩ)', tier: 'SSS', pid: 'p52', tags: ['boss', 'support'], note: 'Đốt 3% HP tối đa (ăn được boss), phản dame kép, buff +20% công TK' },
          { name: 'Uchiha Madara', tier: 'SSS', pid: 'p58', tags: ['pvp', 'support'], note: '+100% công hệ phái theo chakra, buff +200 chakra toàn đội' },
          { name: 'Jin6 (Lục Vĩ)', tier: 'SSS', pid: 'p45', tags: ['pvp'], note: 'Sát thương/hiệu ứng khó chịu trong PvP' },
          { name: 'Jin5 (Ngũ Vĩ)', tier: 'SSS', pid: 'p53', tags: ['pvp', 'support'], note: 'Khắc chế team bạo kích/hồi máu, KN3 55% choáng' },
          { name: 'Hanzo (S)', tier: 'S', pid: 'p41', tags: ['boss', 'f2p'], note: 'Vua ăn boss trước khi có VIP 9 (đốt theo % máu + né)' },
          { name: 'Obito Cuồng Nộ', tier: 'SS', pid: 'p49', tags: ['pvp'], note: 'Tích Mầm Mộc + kích nổ Kamui + trạng thái Điên Loạn' },
          { name: 'Minato (D4)', tier: 'SS', pid: 'p44', tags: ['pvp'], note: 'Tank Dame có CC rất bền trong nhóm SS' }
        ]
      },
      {
        rank: 'A',
        label: 'Tốt / Dễ dùng giữa game',
        color: '#22c55e',
        items: [
          { name: 'Jin3 (Tam Vĩ)', tier: 'SSS', pid: 'p51', tags: ['support'], note: 'Buff +50% def TK, +60% def hệ phái, +2000 dẻo' },
          { name: 'Jin2 (Nhị Vĩ)', tier: 'SSS', pid: 'p50', tags: ['support'], note: 'Buff +2000 chính xác, +2000 né, +4000 chống đỡ' },
          { name: 'Uchiha Obito', tier: 'SS', pid: 'p48', tags: ['pvp'], note: 'Khóa hồi chakra 3 hiệp, giảm 50% ST nhận vào' },
          { name: 'Mei (Mizukage)', tier: 'SS', pid: 'p69', tags: ['pvp', 'f2p'], note: 'Lên được cả Full Dame lẫn Tank Dame có CC' },
          { name: 'Onoki (Tsuchikage)', tier: 'SS', pid: 'p67', tags: ['pvp', 'f2p'], note: 'Đa dụng, dùng tốt Full DPS lẫn Tank CC' },
          { name: 'Naruto Cửu Vĩ', tier: 'SS', pid: 'p60', tags: ['pvp', 'f2p'], note: 'DPS liên kích mạnh, hợp đồ Ảo 90' },
          { name: 'Hebi Sasuke', tier: 'SS', pid: 'p47', tags: ['pvp', 'f2p'], note: 'SS Lục Đạo 50, dễ nâng hơn SS thường' },
          { name: 'Hidan', tier: 'SS', pid: 'p46', tags: ['f2p'], note: 'Nhóm Akatsuki không tốn Tinh túy lục đạo' },
          { name: 'Deidara / Tobi / Zetsu / Sasori', tier: 'SS', pid: 'p73', tags: ['f2p'], note: 'Nhóm Akatsuki rẻ, hợp build Full Tank' },
          { name: 'Hiruzen (D3) / Raikage / Kazekage', tier: 'SS', pid: 'p65', tags: ['pvp'], note: 'Nhóm SS Full Sát Thương giữa game' }
        ]
      }
    ];

    const filters = [
      { id: 'all', label: 'Tất cả' },
      { id: 'pvp', label: '⚔️ PvP' },
      { id: 'boss', label: '👹 Đánh Boss' },
      { id: 'support', label: '🛡️ Hỗ trợ / Buff' },
      { id: 'f2p', label: '💰 Dễ farm / Người mới' }
    ];

    let active = 'all';
    const draw = () => {
      const rowsHtml = tiers.map(t => {
        const list = active === 'all' ? t.items : t.items.filter(it => it.tags.includes(active));
        if (!list.length) return '';
        return `
          <div class="tl-row">
            <div class="tl-badge" style="background:${t.color}">
              <strong>${esc(t.rank)}</strong>
              <small>${esc(t.label)}</small>
            </div>
            <div class="tl-grid">
              ${list.map(it => `
                <button type="button" class="tl-card" data-jump="${esc(it.pid)}">
                  <div class="tl-card-head">
                    <strong>${esc(it.name)}</strong>
                    <span class="badge ${it.tier === 'SSS' ? 'badge-milestone' : it.tier === 'SS' ? 'badge-edited' : 'badge-note'}">${esc(it.tier)}</span>
                  </div>
                  <span>${esc(it.note)}</span>
                </button>`).join('')}
            </div>
          </div>`;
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
              <h2>🏆 ${esc(page.title)}</h2>
              <p class="bg-lead">Bảng xếp hạng tham khảo tổng hợp từ bộ kỹ năng/thiên phú thực tế và hướng dẫn trong Wiki. Bấm vào từng đồng hành để mở bài phân tích chi tiết.</p>
              <div class="bg-quick-actions">
                <button type="button" class="btn btn-sm btn-primary" data-jump="${esc(duoId)}">🛠️ Tính Build &amp; Ghép cặp</button>
                <button type="button" class="btn btn-sm btn-ghost" data-jump="${esc(buildId)}">⚔️ Build Đồng hành</button>
              </div>
            </header>

            <div class="filter-chips" style="margin:12px 0 16px">
              ${filters.map(f => `<button type="button" class="chip tl-filter ${active === f.id ? 'active' : ''}" data-tlf="${esc(f.id)}">${esc(f.label)}</button>`).join('')}
            </div>

            <div class="tl-list">${rowsHtml || '<p class="field-hint">Không có mục nào trong bộ lọc này.</p>'}</div>

            <div class="wiki-pager">
              ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
              ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
            </div>
          </div>
        </div>`;

      art.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => selectPage(btn.dataset.jump)));
      art.querySelectorAll('.tl-filter').forEach(btn => btn.addEventListener('click', () => {
        active = btn.dataset.tlf;
        draw();
      }));
    };
    draw();
  }

  // ==================== ARTICLE ====================
  let tocObserver = null;

  function renderArticle() {
    const art = document.getElementById('wikiArticle');
    const idx = PAGES.findIndex(p => p.id === state.activeId);
    const page = idx >= 0 ? PAGES[idx] : PAGES[0];
    if (!page) return;
    state.activeId = page.id;

    const cat = CATS.find(c => c.id === page.category);
    const prev = idx > 0 ? PAGES[idx - 1] : null;
    const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;
    const catHubPage = cat ? getCategoryPages(cat.id).find(p => HUB_SLUGS.has(p.slug)) : null;

    if (page.slug === 'phân-tích-đồng-hành/tính-build-cặp-đồng-hành') {
      if (tocObserver) tocObserver.disconnect();
      renderDuoBuilderPage(art, page, prev, next, cat, catHubPage);
      return;
    }

    if (page.slug === 'phân-tích-đồng-hành/tier-list-đồng-hành') {
      if (tocObserver) tocObserver.disconnect();
      renderTierListPage(art, page, prev, next, cat, catHubPage);
      return;
    }

    if (page.slug === 'phân-tích-đồng-hành/build-đồng-hành' && state.mediaTab === 'all') {
      renderBuildGuidePage(art, page, prev, next, cat, catHubPage);
      return;
    }

    const analysisCharForPage = ANALYSIS_CHAR_MAP[page.slug] || null;
    if (analysisCharForPage && state.mediaTab === 'all') {
      renderAnalysisCharPage(art, page, prev, next, cat, catHubPage, analysisCharForPage);
      return;
    }

    const isHome = page.slug === 'trang-chủ';
    const isHub = HUB_SLUGS.has(page.slug);
    const isSubHub = SUBGROUP_SLUGS.has(page.slug);

    const imgCount = page.imgs?.length || 0;
    const vidCount = page.iframes?.length || 0;
    const links = (page.contentLinks || []).filter(l => l && safeUrl(l.href));
    const hasMediaTabs = !isHome && (imgCount > 0 || vidCount > 0 || links.length > 0);

    state.lbImages = (page.imgs || []).map((im, i) => ({
      src: safeUrl(typeof im === 'string' ? im : im.src),
      alt: (typeof im === 'object' && im.alt) ? im.alt : `${page.title} — ảnh ${i + 1} / ${imgCount}`
    })).filter(x => x.src);

    const hasInlineBlocks = !isHome && Array.isArray(page.blocks) && page.blocks.length > 0;
    const textOnlyBlocks = cleanBodyLines(page).map(t => ({ type: 'text', text: t }));
    const useInlineFlow = hasInlineBlocks && state.mediaTab === 'all';
    const showTextMode = !isHome && (useInlineFlow || state.mediaTab === 'text' || (!hasInlineBlocks && state.mediaTab === 'all'));

    const parsed = showTextMode
      ? renderStructuredSections(page, useInlineFlow ? page.blocks : textOnlyBlocks)
      : { html: '', toc: [] };

    const analysisChar = ANALYSIS_CHAR_MAP[page.slug] || null;
    const metaBadges = [];
    if (vidCount) metaBadges.push(`<span class="badge badge-video">🎬 ${vidCount} video</span>`);
    if (imgCount) metaBadges.push(`<span class="badge badge-edited">🖼 ${imgCount} ảnh</span>`);
    if (links.length) metaBadges.push(`<span class="badge badge-note">🔗 ${links.length} liên kết</span>`);
    if (analysisChar) {
      const sp = hasSpecialCost(analysisChar.tier, analysisChar.name);
      metaBadges.push(`<button type="button" class="wiki-char-cost-btn ${sp ? 'is-special' : ''}" data-charcost="${esc(analysisChar.name)}" data-chartier="${esc(analysisChar.tier)}">${sp ? '⭐ Giá nâng bậc riêng' : `💰 Xem giá nâng bậc (${analysisChar.tier})`}</button>`);
    }

    const tabsHtml = hasMediaTabs ? `
      <div class="wiki-media-tabs" id="wikiMediaTabs">
        <button type="button" class="tab ${state.mediaTab === 'all' ? 'active' : ''}" data-mtab="all">Bài viết đầy đủ</button>
        ${textOnlyBlocks.length ? `<button type="button" class="tab ${state.mediaTab === 'text' ? 'active' : ''}" data-mtab="text">Chỉ chữ</button>` : ''}
        ${vidCount ? `<button type="button" class="tab ${state.mediaTab === 'vids' ? 'active' : ''}" data-mtab="vids">Video <span class="tab-count">${vidCount}</span></button>` : ''}
        ${imgCount ? `<button type="button" class="tab ${state.mediaTab === 'imgs' ? 'active' : ''}" data-mtab="imgs">Thư viện ảnh <span class="tab-count">${imgCount}</span></button>` : ''}
        ${links.length ? `<button type="button" class="tab ${state.mediaTab === 'links' ? 'active' : ''}" data-mtab="links">Liên kết <span class="tab-count">${links.length}</span></button>` : ''}
      </div>` : '';

    let childrenHtml = '';
    if (isHub) {
      const children = getCategoryPages(page.category).filter(p => p.id !== page.id);
      childrenHtml = renderDirectoryCards(children, `📚 Các trang trong mục ${esc(page.title)}`);
    } else if (isSubHub) {
      const prefix = `${page.slug}/`;
      const children = PAGES.filter(p => p.slug.startsWith(prefix));
      childrenHtml = renderDirectoryCards(children, `📂 Các trang con trong ${esc(page.title)}`);
    }

    const showRail = parsed.toc.length >= 3 && showTextMode;
    const mobileTocHtml = showRail ? `
      <details class="wiki-toc-mobile">
        <summary>Mục lục nhanh (${parsed.toc.length} phần)</summary>
        <div class="wiki-toc-list">
          ${parsed.toc.map(t => `<button type="button" class="wiki-toc-chip" data-toc="${esc(t.id)}">${esc(t.label)}</button>`).join('')}
        </div>
      </details>` : '';

    const rightRailHtml = showRail ? `
      <aside class="wiki-toc-rail" aria-label="Mục lục trang">
        <div class="wiki-toc-rail-title">Trong trang này (${parsed.toc.length})</div>
        <div class="wiki-toc-rail-list">
          ${parsed.toc.map((t, i) => `<button type="button" class="wiki-toc-link ${i === 0 ? 'active' : ''}" data-toc="${esc(t.id)}">${esc(t.label)}</button>`).join('')}
        </div>
      </aside>` : '';

    const showVids = vidCount > 0 && (state.mediaTab === 'vids' || (!useInlineFlow && state.mediaTab === 'all'));
    const vidsHtml = showVids ? `
      <section class="wiki-section">
        <h3><span>🎬 Video hướng dẫn (${vidCount})</span></h3>
        <div class="wiki-video-grid">
          ${page.iframes.map((f, i) => {
            const src = normalizeEmbedSrc(f);
            if (!src) return '';
            const title = f.title || f.ariaLabel || `Video #${i + 1}`;
            return `
              <div class="wiki-vid-card">
                <div class="wiki-vid-head">
                  <span>${esc(title)}</span>
                  <a href="${esc(src.replace('/embed/', '/watch?v='))}" target="_blank" rel="noopener noreferrer">Mở ↗</a>
                </div>
                <div class="video-frame"><iframe src="${esc(src)}" title="${esc(title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
              </div>`;
          }).join('')}
        </div>
      </section>` : '';

    const showImgs = imgCount > 0 && (state.mediaTab === 'imgs' || (!useInlineFlow && state.mediaTab === 'all'));
    const limitImgs = (state.mediaTab === 'all' && !state.showAllImgs && imgCount > 12) ? 12 : imgCount;
    const shownImgs = state.lbImages.slice(0, limitImgs);
    const hiddenImgCount = imgCount - shownImgs.length;
    const imgsHtml = showImgs ? `
      <section class="wiki-section">
        <h3>
          <span>🖼 Hình ảnh minh họa (${imgCount})</span>
          <small style="color:var(--text-3);font-weight:500;text-transform:none">Bấm ảnh để phóng to · Dùng ← → chuyển ảnh</small>
        </h3>
        <div class="wiki-img-grid">
          ${shownImgs.map((im, i) => `
            <div class="wiki-img-tile" data-lbidx="${i}" title="${esc(im.alt)}">
              <img src="${esc(im.src)}" alt="${esc(im.alt)}" loading="lazy" />
              <span class="wiki-img-idx">${i + 1}</span>
            </div>`).join('')}
        </div>
        ${hiddenImgCount > 0 ? `
          <div class="wiki-show-more">
            <button type="button" class="btn btn-ghost" id="showAllImgsBtn">Xem thêm ${hiddenImgCount} ảnh còn lại</button>
          </div>` : (state.mediaTab === 'all' && state.showAllImgs && imgCount > 12 ? `
          <div class="wiki-show-more">
            <button type="button" class="btn btn-ghost" id="collapseImgsBtn">Thu gọn bớt ảnh</button>
          </div>` : '')}
      </section>` : '';

    const showLinks = links.length > 0 && (state.mediaTab === 'links' || (!isHome && state.mediaTab === 'all'));
    const linksHtml = showLinks ? `
      <section class="wiki-section">
        <h3><span>🔗 Liên kết tham khảo (${links.length})</span></h3>
        <ul class="wiki-link-list">
          ${links.map(l => `
            <li>
              <a href="${esc(safeUrl(l.href))}" target="_blank" rel="noopener noreferrer">${esc(l.text || l.href)} ↗</a>
              <span class="wiki-link-url">${esc(l.href)}</span>
            </li>`).join('')}
        </ul>
      </section>` : '';

    const pageTier = SLUG_TO_TIER[page.slug] || '';
    const showCharFilter = !!pageTier && showTextMode;
    const charFilterHtml = showCharFilter ? `
      <div class="char-filter-bar" id="charFilterBar">
        <div class="char-filter-top">
          <input type="search" class="char-filter-input" id="cfSearchInput" placeholder="Lọc nhanh tên đồng hành, kỹ năng, hiệu ứng (VD: Obito, choáng, chakra, boss)..." value="${esc(state.charFilter.q)}" autocomplete="off" />
          <span class="char-filter-count" id="cfCountLabel"></span>
          <button type="button" class="btn btn-sm btn-ghost" id="cfResetBtn">Đặt lại</button>
        </div>
        ${pageTier === 'SS' || pageTier === 'SSS' ? `
          <div class="char-filter-chips" id="cfGroupChips">
            <span class="char-filter-label">Nhóm:</span>
            <button type="button" class="chip ${state.charFilter.group === 'all' ? 'active' : ''}" data-cfgroup="all">Tất cả</button>
            <button type="button" class="chip ${state.charFilter.group === 'normal' ? 'active' : ''}" data-cfgroup="normal">${pageTier === 'SS' ? 'Thường (Lục đạo)' : 'Thường (Vĩ thú)'}</button>
            ${pageTier === 'SS' ? `<button type="button" class="chip ${state.charFilter.group === 'akatsuki' ? 'active' : ''}" data-cfgroup="akatsuki">Akatsuki (Dễ kích)</button>` : ''}
            <button type="button" class="chip ${state.charFilter.group === 'special' ? 'active' : ''}" data-cfgroup="special">${pageTier === 'SS' ? 'Vĩ thú (Đặc biệt)' : 'Kabuto (Lục đạo + Vĩ thú)'}</button>
          </div>` : ''}
        ${pageTier !== 'A' ? `
          <div class="char-filter-chips" id="cfTraitChips">
            <span class="char-filter-label">Phe / Dòng:</span>
            ${FACTION_RULES.map(tr => `<button type="button" class="chip ${state.charFilter.traits.has(tr.id) ? 'active' : ''}" data-cftrait="${esc(tr.id)}">${esc(tr.label)}</button>`).join('')}
          </div>` : ''}
      </div>
      <div class="fb-empty" id="cfEmptyState" hidden>Không tìm thấy đồng hành nào khớp bộ lọc — bấm <b>Đặt lại</b> để xem lại tất cả.</div>` : '';

    art.innerHTML = `
      <div class="wiki-doc-layout ${showRail ? '' : 'no-rail'}">
        <div class="wiki-doc-body">
          <header class="wiki-art-head">
            <div class="wiki-breadcrumb">
              <button type="button" class="wiki-bc-btn" data-jump="${esc(PAGES[0].id)}">Trang chủ</button>
              ${!isHome && cat ? `<span>›</span>${catHubPage && catHubPage.id !== page.id ? `<button type="button" class="wiki-bc-btn" data-jump="${esc(catHubPage.id)}">${esc(cat.title)}</button>` : `<span>${esc(cat.title)}</span>`}` : ''}
              ${!isHome ? `<span>›</span><span>${esc(page.title)}</span>` : ''}
            </div>
            <h2>${esc(page.title)}</h2>
            ${!isHome && metaBadges.length ? `<div class="wiki-art-meta">${metaBadges.join('')}</div>` : ''}
          </header>

          ${isHome ? renderHomePortal() : ''}
          ${tabsHtml}
          ${childrenHtml}
          ${mobileTocHtml}
          ${charFilterHtml}
          ${showTextMode && parsed.html ? `<div class="wiki-prose">${parsed.html}</div>` : ''}
          ${vidsHtml}
          ${imgsHtml}
          ${linksHtml}

          <div class="wiki-pager">
            ${prev ? `<button type="button" class="btn btn-ghost" data-jump="${esc(prev.id)}">← ${esc(prev.title)}</button>` : '<span></span>'}
            ${next ? `<button type="button" class="btn btn-primary" data-jump="${esc(next.id)}">${esc(next.title)} →</button>` : '<span></span>'}
          </div>
        </div>
        ${rightRailHtml}
      </div>
    `;

    // Wire interactions
    art.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => selectPage(btn.dataset.jump));
    });
    art.querySelector('#wikiMediaTabs')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-mtab]');
      if (!btn) return;
      state.mediaTab = btn.dataset.mtab;
      renderArticle();
    });
    art.querySelectorAll('[data-toc]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.toc)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    art.querySelectorAll('[data-copycode]').forEach(btn => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copycode);
          showToast(`Đã copy code: ${btn.dataset.copycode}`);
        } catch {
          showToast(btn.dataset.copycode);
        }
      });
    });
    art.querySelectorAll('.code-used-cb').forEach(cb => {
      cb.addEventListener('change', () => {
        let used = new Set();
        try { used = new Set(JSON.parse(localStorage.getItem('naruto_used_codes_v1') || '[]')); } catch {}
        if (cb.checked) used.add(cb.dataset.code);
        else used.delete(cb.dataset.code);
        localStorage.setItem('naruto_used_codes_v1', JSON.stringify([...used]));
        cb.closest('.wiki-code-card')?.classList.toggle('is-used', cb.checked);
      });
    });
    art.querySelector('#backupExportBtn')?.addEventListener('click', () => {
      const keys = [
        'ninja_quest_done_v1',
        'naruto_duo_presets_v1',
        'naruto_used_codes_v1',
        'naruto_owned_partners_v1',
        'naruto_wiki_recent_v1'
      ];
      const data = { version: 1, exportedAt: new Date().toISOString(), items: {} };
      for (const k of keys) {
        try {
          const val = localStorage.getItem(k);
          if (val !== null) data.items[k] = JSON.parse(val);
        } catch {}
      }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `naruto-wiki-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Đã tải file backup cá nhân (.json)!');
    });
    art.querySelector('#backupImportInp')?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        const items = parsed?.items || parsed;
        if (!items || typeof items !== 'object') throw new Error('Invalid backup');
        const allowed = ['ninja_quest_done_v1', 'naruto_duo_presets_v1', 'naruto_used_codes_v1', 'naruto_owned_partners_v1', 'naruto_wiki_recent_v1'];
        let count = 0;
        for (const k of allowed) {
          if (k in items) {
            localStorage.setItem(k, JSON.stringify(items[k]));
            count++;
          }
        }
        showToast(`Đã khôi phục ${count} mục dữ liệu cá nhân!`);
        renderArticle();
      } catch {
        showToast('File backup không hợp lệ.');
      }
      e.target.value = '';
    });
    art.querySelector('#showAllImgsBtn')?.addEventListener('click', () => {
      state.showAllImgs = true;
      renderArticle();
    });
    art.querySelector('#collapseImgsBtn')?.addEventListener('click', () => {
      state.showAllImgs = false;
      renderArticle();
    });
    art.querySelectorAll('[data-lbidx]').forEach(tile => {
      tile.addEventListener('click', () => openLightbox(Number(tile.dataset.lbidx)));
    });
    art.querySelectorAll('[data-charcost]').forEach(btn => {
      btn.addEventListener('click', () => openPartnerModal(btn.dataset.chartier, btn.dataset.charcost, 'view'));
    });

    if (showCharFilter) {
      const applyCharFilters = () => {
        const cards = [...art.querySelectorAll('[data-charcard="1"]')];
        const qNorm = norm(state.charFilter.q.trim());
        const toks = qNorm ? qNorm.split(/\s+/) : [];
        let visible = 0;
        for (const c of cards) {
          const okGroup = state.charFilter.group === 'all' || c.dataset.chargroup === state.charFilter.group;
          const cardTraits = new Set((c.dataset.chartraits || '').split(',').filter(Boolean));
          let okTraits = true;
          for (const reqT of state.charFilter.traits) {
            if (!cardTraits.has(reqT)) { okTraits = false; break; }
          }
          const okText = !toks.length || toks.every(tok => (c.dataset.chartext || '').includes(tok));
          const show = okGroup && okTraits && okText;
          c.classList.toggle('cf-hidden', !show);
          if (show) visible++;
        }
        const lbl = art.querySelector('#cfCountLabel');
        if (lbl) lbl.textContent = `${visible}/${cards.length} đồng hành`;
        const emp = art.querySelector('#cfEmptyState');
        if (emp) emp.hidden = visible > 0;
      };

      art.querySelector('#cfSearchInput')?.addEventListener('input', e => {
        state.charFilter.q = e.target.value;
        applyCharFilters();
      });
      art.querySelector('#cfGroupChips')?.addEventListener('click', e => {
        const chip = e.target.closest('[data-cfgroup]');
        if (!chip) return;
        state.charFilter.group = chip.dataset.cfgroup;
        art.querySelectorAll('#cfGroupChips .chip').forEach(c => c.classList.toggle('active', c === chip));
        applyCharFilters();
      });
      art.querySelector('#cfTraitChips')?.addEventListener('click', e => {
        const chip = e.target.closest('[data-cftrait]');
        if (!chip) return;
        const tid = chip.dataset.cftrait;
        if (state.charFilter.traits.has(tid)) state.charFilter.traits.delete(tid);
        else state.charFilter.traits.add(tid);
        chip.classList.toggle('active', state.charFilter.traits.has(tid));
        applyCharFilters();
      });
      art.querySelector('#cfResetBtn')?.addEventListener('click', () => {
        state.charFilter = { q: '', group: 'all', traits: new Set() };
        const inp = art.querySelector('#cfSearchInput');
        if (inp) inp.value = '';
        art.querySelectorAll('#cfGroupChips .chip').forEach(c => c.classList.toggle('active', c.dataset.cfgroup === 'all'));
        art.querySelectorAll('#cfTraitChips .chip').forEach(c => c.classList.remove('active'));
        applyCharFilters();
      });
      applyCharFilters();
    }

    // Scroll-spy for right sticky TOC
    if (tocObserver) tocObserver.disconnect();
    if (showRail) {
      tocObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            art.querySelectorAll('.wiki-toc-link').forEach(l => l.classList.toggle('active', l.dataset.toc === id));
          }
        }
      }, { rootMargin: '-95px 0px -70% 0px' });
      art.querySelectorAll('.wiki-sec-card[id]').forEach(sec => tocObserver.observe(sec));
    }
  }

  // ==================== PARTNER UPGRADE COST MODAL ====================
  function openPartnerModal(tier, charName, tab = 'view') {
    const t = String(tier || 'S').toUpperCase();
    const eff = getEffectivePartnerCost(t, charName);
    const len = eff.data?.tiers?.length || 0;
    state.partnerModal = {
      open: true,
      tier: t,
      charName: charName || '',
      tab,
      calcFrom: 0,
      calcTo: len,
      editMode: eff.source === 'special' ? 'char' : 'tier'
    };
    renderPartnerModal();
    document.getElementById('partnerModal').hidden = false;
  }

  function closePartnerModal() {
    state.partnerModal.open = false;
    document.getElementById('partnerModal').hidden = true;
  }

  function computeRangeTotals(tiers, fromLv, toLv) {
    const totals = new Map();
    for (let i = Math.max(0, fromLv); i < Math.min(tiers.length, toLv); i++) {
      for (const it of (tiers[i]?.items || [])) {
        const name = String(it?.name || '').trim();
        const qty = Number(it?.qty) || 0;
        if (!name || qty <= 0) continue;
        totals.set(name, (totals.get(name) || 0) + qty);
      }
    }
    return [...totals.entries()].map(([name, qty]) => ({ name, qty }));
  }

  const FACTION_RULES = [
    { id: 'akatsuki', label: 'Akatsuki', re: /akatsuki|pain|kakuzu|deidara|tobi|hidan|konan|kisame|itachi|zetsu|sasori/i },
    { id: 'kage', label: 'Kage / Hokage', re: /hokage|tsuchikage|raikage|raikace|mizukage|mizukace|kazekage|hashirama|tobirama|tobirara|hiruzen|minato|tsunade|onoki|gaara|garra/i },
    { id: 'jinchuriki', label: 'Vĩ thú / Jinchuriki', re: /jinchuriky|vĩ|cửu vĩ|nhất vĩ|thập vĩ/i },
    { id: 'uchiha', label: 'Uchiha', re: /uchiha|obito|sasuke|itachi|madara/i },
    { id: 'sannin', label: 'Sannin / Tiên nhân', re: /tiên nhân|jiraiya|jiraija|tsunade|kabuto|orochimaru/i }
  ];

  function getPartnerFactions(name, talents) {
    const txt = `${name || ''} ${(talents || []).map(t => t.text).join(' ')}`;
    return FACTION_RULES.filter(r => r.re.test(txt));
  }

  function getEaseInfo(tier, charName) {
    const t = String(tier || 'S').toUpperCase();
    const up = String(charName || '').trim().toUpperCase();
    if (t === 'A') return { score: 5, label: 'Rất dễ kích', cls: 'badge-guided' };
    if (t === 'S') return { score: 4, label: 'Dễ kích (Cuộn S)', cls: 'badge-guided' };
    if (t === 'SS' && AKATSUKI_SS.has(up)) return { score: 4, label: 'Dễ kích (không tốn Tinh túy)', cls: 'badge-guided' };
    if (t === 'SS' && (up.includes('CỬU VĨ') || up.includes('VĨ'))) return { score: 2, label: 'Khó (Tinh túy vĩ thú)', cls: 'badge-note' };
    if (t === 'SS') return { score: 3, label: 'Trung bình (Tinh túy Lục đạo)', cls: 'badge-edited' };
    if (t === 'SSS' && up.includes('KABUTO')) return { score: 1, label: 'Rất khó (Lục đạo + Vĩ thú)', cls: 'badge-video' };
    return { score: 2, label: 'Khó (Tinh túy vĩ thú)', cls: 'badge-note' };
  }

  let _partnerIndexCache = null;
  function getAllPartnerTalentsIndex() {
    if (_partnerIndexCache) return _partnerIndexCache;
    const out = [];
    for (const [slug, tier] of Object.entries(SLUG_TO_TIER)) {
      const page = PAGES.find(p => p.slug === slug);
      if (!page || !Array.isArray(page.blocks)) continue;
      const blocks = page.blocks;
      let cur = null;
      let inTalents = false;
      const rawLines = [];
      const flushChar = () => {
        if (!cur) return;
        const map = new Map();
        let num = null;
        for (const l of rawLines) {
          const m = l.match(/^([1-4])\s*\.\s*(.+)$/);
          if (m) { num = Number(m[1]); map.set(num, [m[2].trim()]); }
          else if (num != null) map.get(num).push(l);
        }
        const talents = [...map.entries()].sort((a, b) => a[0] - b[0]).map(([n, arr]) => ({ num: n, text: arr.join(' · ') }));
        out.push({ name: cur, tier, talents, factions: getPartnerFactions(cur, talents), ease: getEaseInfo(tier, cur) });
      };
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        if (b.type !== 'text' && b.type !== 'heading') continue;
        const txt = String(b.text || '').trim();
        const up = txt.toUpperCase();
        const nextIsImg = blocks[i + 1]?.type === 'img' || (blocks[i + 1]?.type === 'text' && blocks[i + 2]?.type === 'img');
        if (isCharacterSectionTitle(txt, tier, nextIsImg)) {
          flushChar();
          cur = txt;
          inTalents = false;
          rawLines.length = 0;
          continue;
        }
        if (cur) {
          if (up === 'THIÊN PHÚ') { inTalents = true; continue; }
          if (inTalents) rawLines.push(txt);
        }
      }
      flushChar();
    }
    _partnerIndexCache = out;
    populatePartnerNameSuggestions(out);
    return out;
  }

  function populatePartnerNameSuggestions(list) {
    const dl = document.getElementById('partnerNameSuggestions');
    if (!dl) return;
    dl.innerHTML = list.map(c => `<option value="${esc(c.name)}"></option>`).join('');
  }

  function normalizePartnerName(name) {
    const up = String(name || '').trim().toUpperCase();
    if (!up) return '';
    const map = window.PARTNER_GAME_TO_WIKI || {};
    return map[up] || up;
  }

  /**
   * Lấy danh sách đồng hành kích hoạt Thiên phú 1..4 đã lưu cho nhân vật.
   * Ưu tiên dữ liệu đã sửa trên Supabase/localStorage, fallback về `window.DEFAULT_PARTNER_BONDS`.
   */
  function getCharTalentBonds(tier, charName) {
    const t = String(tier || 'S').toUpperCase();
    const rawUp = String(charName || '').trim().toUpperCase();
    const normUp = normalizePartnerName(rawUp);
    const keys = [`bonds:${t}:${rawUp}`];
    if (normUp && normUp !== rawUp) keys.push(`bonds:${t}:${normUp}`);
    for (const k of keys) {
      const entry = state.partnerCosts[k];
      if (Array.isArray(entry?.tiers) && entry.tiers.length) return entry.tiers;
    }
    const defs = window.DEFAULT_PARTNER_BONDS || {};
    for (const k of keys) {
      const entry = defs[k];
      if (Array.isArray(entry?.tiers) && entry.tiers.length) return entry.tiers;
    }
    return [];
  }

  /**
   * Gợi ý đồng hành đi kèm dựa trên ĐỘ TRÙNG đồng hành kích hoạt Thiên phú + độ dễ kích hoạt:
   * 1. Nếu đã gắn danh sách đồng hành kích Thiên phú:
   *    - Ưu tiên người trực tiếp kích Thiên phú cho nhân vật đang xem,
   *    - Kích 2 chiều (nhân vật đang xem cũng kích cho người kia),
   *    - Hoặc dùng chung nhiều đồng hành kích hoạt nhất (trùng lặp cao -> tiết kiệm slot đội hình!).
   * 2. Nếu chưa nhập dữ liệu kích Thiên phú: gợi ý theo cùng phe/dòng + dễ kích hoạt nhất.
   */
  function getSynergySuggestions(tier, charName, limit = 5) {
    const all = getAllPartnerTalentsIndex();
    const selfRawUp = String(charName || '').trim().toUpperCase();
    const selfUp = normalizePartnerName(selfRawUp);
    const self = all.find(c => c.tier === tier && c.name.toUpperCase() === selfRawUp);

    // Build set of normalized partner names that activate self's talents
    const selfBonds = getCharTalentBonds(tier, charName);
    const selfNeeded = new Set();
    for (const b of selfBonds) {
      for (const req of (b.partners || [])) {
        const n = normalizePartnerName(req);
        if (n) selfNeeded.add(n);
      }
    }

    const candidates = all.filter(c => !(c.tier === tier && c.name.toUpperCase() === selfRawUp));
    if (selfNeeded.size > 0) {
      // Score by real bond overlap across all configured companions!
      const scored = candidates.map(c => {
        const cRawUp = c.name.toUpperCase();
        const cUp = normalizePartnerName(cRawUp);
        const reasons = [];
        let score = 0;

        // 1. Direct activator for self
        if (selfNeeded.has(cUp) || selfNeeded.has(cRawUp)) {
          score += 10;
          reasons.push(`Kích Thiên phú cho ${charName}`);
        }
        // 2. Mutual activation (self activates c's talent)
        const cBonds = getCharTalentBonds(c.tier, c.name);
        const cNeeded = new Set();
        for (const b of cBonds) {
          for (const req of (b.partners || [])) {
            const n = normalizePartnerName(req);
            if (n) cNeeded.add(n);
          }
        }
        if (cNeeded.has(selfUp) || cNeeded.has(selfRawUp)) {
          score += 8;
          reasons.push(`${charName} kích lại Thiên phú`);
        }
        // 3. Shared required companions overlap
        const sharedReqs = [...selfNeeded].filter(x => cNeeded.has(x));
        if (sharedReqs.length > 0) {
          score += sharedReqs.length * 4;
          reasons.push(`Trùng ${sharedReqs.length} đồng hành kích (${sharedReqs.slice(0, 2).join(', ')})`);
        }
        // 4. Ease of activation bonus
        score += c.ease.score * 0.8;
        return { ...c, reasons, score, fromBonds: true };
      }).filter(c => c.reasons.length > 0);

      if (scored.length > 0) {
        return scored.sort((a, b) => b.score - a.score || b.ease.score - a.ease.score).slice(0, limit);
      }
    }

    // Fallback when bond data hasn't been entered yet: match by same faction/lineage + ease of activation
    const selfFactions = new Set((self?.factions || []).map(f => f.id));
    return candidates
      .map(c => {
        const sharedF = c.factions.filter(f => selfFactions.has(f.id));
        const score = sharedF.length * 3 + c.ease.score * 1.3;
        return {
          ...c,
          fromBonds: false,
          reasons: sharedF.map(f => `Cùng nhóm ${f.label}`),
          score
        };
      })
      .filter(c => c.reasons.length > 0)
      .sort((a, b) => b.score - a.score || b.ease.score - a.ease.score)
      .slice(0, limit);
  }

  function getCharTalentsFromWiki(tier, charName) {
    const slug = Object.entries(SLUG_TO_TIER).find(([, t]) => t === tier)?.[0];
    const page = slug ? PAGES.find(p => p.slug === slug) : null;
    if (!page || !Array.isArray(page.blocks)) return [];
    const upTarget = String(charName || '').trim().toUpperCase();
    const blocks = page.blocks;
    let inChar = false;
    let inTalents = false;
    const rawLines = [];
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (b.type !== 'text' && b.type !== 'heading') continue;
      const t = String(b.text || '').trim();
      const up = t.toUpperCase();
      if (!inChar) {
        if (up === upTarget) inChar = true;
        continue;
      }
      const nextIsImg = blocks[i + 1]?.type === 'img' || (blocks[i + 1]?.type === 'text' && blocks[i + 2]?.type === 'img');
      if (isCharacterSectionTitle(t, tier, nextIsImg) && up !== upTarget) break;
      if (up === 'THIÊN PHÚ') { inTalents = true; continue; }
      if (inTalents) rawLines.push(t);
    }
    // Group numbered entries (1., 2., 3., 4.)
    const map = new Map();
    let curNum = null;
    for (const line of rawLines) {
      const m = line.match(/^([1-4])\s*\.\s*(.+)$/);
      if (m) {
        curNum = Number(m[1]);
        map.set(curNum, [m[2].trim()]);
      } else if (curNum != null) {
        map.get(curNum).push(line);
      }
    }
    return [...map.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([num, arr]) => ({ num, text: arr.join(' · ') }));
  }

  function renderPartnerModal() {
    const pm = state.partnerModal;
    document.getElementById('partnerTierBadge').textContent = `Hạng ${pm.tier}`;
    document.getElementById('partnerModalTitle').textContent = pm.charName
      ? `${pm.charName} · Giá nâng cấp`
      : `Bảng giá chung Hạng ${pm.tier}`;

    const body = document.getElementById('partnerModalBody');
    const eff = getEffectivePartnerCost(pm.tier, pm.charName);
    const tiers = eff.data?.tiers || [];
    const isSpecial = eff.source === 'special';

    const tabsHtml = `
      <div class="summary-tabs" id="pmTabs">
        <button type="button" class="tab ${pm.tab === 'view' ? 'active' : ''}" data-pmtab="view">Xem &amp; Tính tài nguyên</button>
        ${!isReadonly && pm.charName ? `<button type="button" class="tab ${pm.tab === 'bonds' ? 'active' : ''}" data-pmtab="bonds">Đồng hành kích TP</button>` : ''}
        ${!isReadonly ? `<button type="button" class="tab ${pm.tab === 'edit' ? 'active' : ''}" data-pmtab="edit">Sửa bảng giá</button>` : ''}
      </div>`;

    if (pm.tab === 'view') {
      const rule = getPartnerRuleProfile(pm.tier, pm.charName);
      const sourceBadge = isSpecial
        ? `<span class="badge badge-video">⭐ Đồng hành đặc biệt — dùng bảng giá riêng</span>`
        : eff.source === 'group'
          ? `<span class="badge badge-video">${esc(rule.label)}</span>`
          : `<span class="badge badge-note">Dùng chung ${esc(rule.label)}</span>`;

      const reqHtml = `
        <div class="pc-calc-box">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px">
            <strong>Nguyên liệu bắt buộc để nâng cấp:</strong>
            <span class="badge badge-edited">${esc(rule.label)}</span>
          </div>
          <div class="pc-totals-grid">
            ${rule.materials.map(m => `<span class="reward-chip cat-material"><span class="reward-dot"></span><span class="reward-name">${esc(m)}</span></span>`).join('')}
          </div>
          ${rule.note ? `<span class="field-hint">${esc(rule.note)}</span>` : ''}
        </div>`;

      const renderTalentBondsSection = () => {
        if (!pm.charName) return '';
        const bonds = getCharTalentBonds(pm.tier, pm.charName);
        if (!bonds.length) return '';
        return `
          <div class="pc-calc-box">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px">
              <strong>📜 Điều kiện kích hoạt Thiên phú 1–4 (Sách nhẫn giả)</strong>
              ${!isReadonly ? `<button type="button" class="link-btn pm-edit-bonds-btn">Sửa điều kiện TP</button>` : ''}
            </div>
            <div class="pc-tier-editor">
              ${bonds.map(b => {
                const reqs = Array.isArray(b.partnerReqs) && b.partnerReqs.length
                  ? b.partnerReqs
                  : (b.partners || []).map(p => ({ name: p, req: '' }));
                const hk = b.huyetKe ? computeKekkeiCost(b.huyetKe, 0) : null;
                return `
                  <div class="pc-tier-card">
                    <div class="pc-tier-head">
                      <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px">
                        <strong>✨ TP ${esc(b.num)}${b.name ? `: ${esc(b.name)}` : ''}</strong>
                        ${b.huyetKe ? `<span class="badge badge-milestone">Huyết kế ≥ ${esc(b.huyetKe)}</span>` : ''}
                        ${hk && hk.reqCharLv ? `<span class="badge badge-edited">Cần Lv ≥ ${hk.reqCharLv}</span>` : ''}
                        ${b.active && !reqs.length && !b.huyetKe ? `<span class="badge badge-guided">Đang kích hoạt (game ẩn điều kiện)</span>` : ''}
                      </div>
                    </div>
                    ${hk ? `<div class="field-hint">Huyết kế 0 → ${esc(b.huyetKe)}: cần <b>${fmtNum(hk.biThuat)}</b> Bí thuật · <b>${fmtNum(hk.exp)}</b> EXP</div>` : ''}
                    ${Array.isArray(b.effects) && b.effects.length ? `<div class="field-hint">${esc(b.effects.join(' · '))}</div>` : ''}
                    ${reqs.length ? `
                      <div class="pc-totals-grid">
                        ${reqs.map(r => `<span class="reward-chip cat-material"><span class="reward-name">${esc(r.name)}</span>${r.req ? `<span class="reward-qty">${esc(r.req)}</span>` : ''}</span>`).join('')}
                      </div>` : ''}
                  </div>`;
              }).join('')}
            </div>
          </div>`;
      };

      const renderSynergySection = () => {
        if (!pm.charName) return '';
        getAllPartnerTalentsIndex();
        const sugg = getSynergySuggestions(pm.tier, pm.charName, 5);
        const selfBonds = getCharTalentBonds(pm.tier, pm.charName);
        return `
          <div class="pc-calc-box">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px">
              <strong>🤝 Gợi ý đồng hành đi kèm (Độ trùng kích Thiên phú &amp; Dễ kích)</strong>
              ${!isReadonly ? `<button type="button" class="link-btn" id="pmEditBondsBtn">+ Gắn đồng hành kích TP</button>` : ''}
            </div>
            ${!selfBonds.length ? `<span class="field-hint">Chưa gắn danh sách đồng hành kích Thiên phú cho ${esc(pm.charName)} — đang gợi ý tạm theo cùng phe/dòng &amp; độ dễ kích. Bấm <b>+ Gắn đồng hành kích TP</b> để nhập chuẩn xác!</span>` : ''}
            ${sugg.length ? `
              <div class="pc-tier-editor">
                ${sugg.map(s => `
                  <div class="pc-tier-card">
                    <div class="pc-tier-head">
                      <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px">
                        <strong>${esc(s.name)}</strong>
                        <span class="badge badge-edited">Hạng ${esc(s.tier)}</span>
                        <span class="badge ${s.ease.cls}">${esc(s.ease.label)}</span>
                      </div>
                      <button type="button" class="btn btn-sm btn-ghost pm-open-other" data-otier="${esc(s.tier)}" data-oname="${esc(s.name)}">Xem giá &amp; TP →</button>
                    </div>
                    <div class="pc-totals-grid">
                      ${s.reasons.map(r => `<span class="reward-chip cat-material"><span class="reward-name">${esc(r)}</span></span>`).join('')}
                    </div>
                  </div>`).join('')}
              </div>` : '<span class="field-hint">Chưa có gợi ý trùng khớp — hãy gắn đồng hành kích Thiên phú để hệ thống tính độ trùng.</span>'}
          </div>`;
      };

      if (!tiers.length) {
        body.innerHTML = `
          ${tabsHtml}
          <div>${sourceBadge}</div>
          ${reqHtml}
          ${renderTalentBondsSection()}
          <div class="fb-empty">
            <p style="margin:0 0 10px">Chưa nhập bảng giá số lượng từng bậc cho <strong>${esc(isSpecial ? pm.charName : rule.label)}</strong>.</p>
            ${!isReadonly ? `<button type="button" class="btn btn-primary" id="pmGoEditBtn">+ Nhập bảng giá ngay</button>` : ''}
          </div>
          ${renderSynergySection()}`;
        body.querySelector('#pmGoEditBtn')?.addEventListener('click', () => {
          state.partnerModal.tab = 'edit';
          renderPartnerModal();
        });
        body.querySelectorAll('.pm-open-other').forEach(btn => {
          btn.addEventListener('click', () => openPartnerModal(btn.dataset.otier, btn.dataset.oname, 'view'));
        });
        body.querySelectorAll('#pmEditBondsBtn, .pm-edit-bonds-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.partnerModal.tab = 'bonds';
            renderPartnerModal();
          });
        });
      } else {
        const fromLv = Math.min(Math.max(0, pm.calcFrom), tiers.length - 1);
        const toLv = Math.min(Math.max(fromLv + 1, pm.calcTo), tiers.length);
        const totals = computeRangeTotals(tiers, fromLv, toLv);
        let maxReqLevel = 0;
        for (let i = fromLv; i < toLv; i++) {
          const lv = Number(tiers[i]?.reqLevel) || 0;
          if (lv > maxReqLevel) maxReqLevel = lv;
        }
        const fromOpts = Array.from({ length: tiers.length }, (_, i) =>
          `<option value="${i}" ${i === fromLv ? 'selected' : ''}>${i === 0 ? 'Bậc 0 (Chưa nâng)' : esc(tiers[i - 1]?.label || `Bậc ${i}`)}</option>`
        ).join('');
        const toOpts = tiers.map((t, i) =>
          i + 1 > fromLv ? `<option value="${i + 1}" ${i + 1 === toLv ? 'selected' : ''}>${esc(t.label || `Bậc ${i + 1}`)}</option>` : ''
        ).join('');

        body.innerHTML = `
          ${tabsHtml}
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
            ${sourceBadge}
            ${eff.data?.updatedBy ? `<span class="field-hint">Cập nhật: <b>${esc(eff.data.updatedBy)}</b></span>` : ''}
          </div>
          ${reqHtml}
          <div class="pc-calc-box">
            <div class="pc-calc-controls">
              <strong>Tính tổng cần:</strong>
              <label>Từ <select id="pmFromSel">${fromOpts}</select></label>
              <label>Đến <select id="pmToSel">${toOpts}</select></label>
              ${maxReqLevel > 0 ? `<span class="badge badge-milestone">Yêu cầu cấp: ≥ ${maxReqLevel}</span>` : ''}
            </div>
            <div class="pc-totals-grid">
              ${totals.length
                ? totals.map(t => `<span class="reward-chip cat-currency"><span class="reward-dot"></span><span class="reward-name">${esc(t.name)}</span><span class="reward-qty">× ${fmtNum(t.qty)}</span></span>`).join('')
                : '<span class="field-hint">Không có nguyên liệu trong khoảng bậc này.</span>'}
            </div>
          </div>
          <div class="summary-table-wrap">
            <table class="summary-table">
              <thead>
                <tr>
                  <th>Bậc</th>
                  <th>Cấp độ</th>
                  <th>Thiên phú</th>
                  <th>Nguyên liệu cần</th>
                  <th>Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                ${tiers.map((t, idx) => `
                  <tr>
                    <td><strong>${esc(t.label || `Bậc ${idx + 1}`)}</strong></td>
                    <td style="font-family:var(--font-mono);white-space:nowrap">${t.reqLevel ? `Lv.${esc(t.reqLevel)}` : '—'}</td>
                    <td style="white-space:nowrap">${t.unlockTalent ? `<span class="badge badge-guided">TP ${esc(t.unlockTalent)}</span>` : '—'}</td>
                    <td>
                      <div class="rewards-grid">
                        ${(t.items || []).map(it => `<span class="reward-chip cat-material"><span class="reward-name">${esc(it.name)}</span><span class="reward-qty">× ${fmtNum(it.qty)}</span></span>`).join('') || '<span class="field-hint">—</span>'}
                      </div>
                    </td>
                    <td style="color:var(--text-3)">${esc(t.note || '')}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
          ${(() => {
            const wikiTalents = pm.charName ? getCharTalentsFromWiki(pm.tier, pm.charName) : [];
            const talentUnlocks = tiers
              .map((t, idx) => ({ num: Number(t.unlockTalent) || 0, tierIdx: idx + 1, label: t.label || `Bậc ${idx + 1}`, reqLevel: Number(t.reqLevel) || 0 }))
              .filter(x => x.num > 0);
            if (!talentUnlocks.length && !wikiTalents.length) return '';

            const allNums = new Set([...wikiTalents.map(w => w.num), ...talentUnlocks.map(u => u.num)]);
            const rows = [...allNums].sort((a, b) => a - b).map(num => {
              const desc = wikiTalents.find(w => w.num === num)?.text || '';
              const unlock = talentUnlocks.find(u => u.num === num);
              if (!unlock) {
                return `
                  <div class="pc-tier-card">
                    <div class="pc-tier-head">
                      <strong>✨ Thiên phú ${num}</strong>
                      <span class="field-hint">Chưa gắn bậc kích hoạt trong bảng giá</span>
                    </div>
                    ${desc ? `<div class="field-hint">${esc(desc)}</div>` : ''}
                  </div>`;
              }
              let maxLv = unlock.reqLevel;
              for (let i = fromLv; i < unlock.tierIdx; i++) {
                const lv = Number(tiers[i]?.reqLevel) || 0;
                if (lv > maxLv) maxLv = lv;
              }
              const needTotals = unlock.tierIdx > fromLv ? computeRangeTotals(tiers, fromLv, unlock.tierIdx) : [];
              return `
                <div class="pc-tier-card">
                  <div class="pc-tier-head">
                    <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px">
                      <strong>✨ Thiên phú ${num}</strong>
                      <span class="badge badge-edited">Mở ở ${esc(unlock.label)}</span>
                      ${maxLv > 0 ? `<span class="badge badge-milestone">Cần cấp ≥ ${maxLv}</span>` : ''}
                    </div>
                    <button type="button" class="btn btn-sm btn-ghost pm-jump-tier" data-jumptier="${unlock.tierIdx}">Tính lên mốc này</button>
                  </div>
                  ${desc ? `<div style="font-size:12.5px;color:var(--text-2)">${esc(desc)}</div>` : ''}
                  <div class="pc-totals-grid">
                    ${unlock.tierIdx <= fromLv
                      ? `<span class="badge badge-guided">Đã đủ bậc từ ${esc(fromLv === 0 ? 'Bậc 0' : tiers[fromLv - 1]?.label || `Bậc ${fromLv}`)}</span>`
                      : (needTotals.length
                          ? needTotals.map(nt => `<span class="reward-chip cat-currency"><span class="reward-name">${esc(nt.name)}</span><span class="reward-qty">× ${fmtNum(nt.qty)}</span></span>`).join('')
                          : '<span class="field-hint">Chưa điền số lượng nguyên liệu cho các bậc trước đó.</span>')}
                  </div>
                </div>`;
            }).join('');

            return `
              <div class="pc-calc-box">
                <strong>✨ Chi phí &amp; Cấp độ kích hoạt Thiên phú (tính từ ${esc(fromLv === 0 ? 'Bậc 0' : tiers[fromLv - 1]?.label || `Bậc ${fromLv}`)})</strong>
                <div class="pc-tier-editor">${rows}</div>
              </div>`;
          })()}
          ${renderTalentBondsSection()}
          ${renderSynergySection()}`;

        body.querySelectorAll('.pm-jump-tier').forEach(btn => {
          btn.addEventListener('click', () => {
            const target = Number(btn.dataset.jumptier) || 1;
            if (state.partnerModal.calcFrom >= target) state.partnerModal.calcFrom = 0;
            state.partnerModal.calcTo = target;
            renderPartnerModal();
          });
        });
        body.querySelectorAll('.pm-open-other').forEach(btn => {
          btn.addEventListener('click', () => openPartnerModal(btn.dataset.otier, btn.dataset.oname, 'view'));
        });
        body.querySelectorAll('#pmEditBondsBtn, .pm-edit-bonds-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            state.partnerModal.tab = 'bonds';
            renderPartnerModal();
          });
        });

        body.querySelector('#pmFromSel')?.addEventListener('change', e => {
          state.partnerModal.calcFrom = Number(e.target.value) || 0;
          if (state.partnerModal.calcTo <= state.partnerModal.calcFrom) state.partnerModal.calcTo = state.partnerModal.calcFrom + 1;
          renderPartnerModal();
        });
        body.querySelector('#pmToSel')?.addEventListener('change', e => {
          state.partnerModal.calcTo = Number(e.target.value) || 1;
          renderPartnerModal();
        });
      }
    } else if (pm.tab === 'bonds' && pm.charName) {
      getAllPartnerTalentsIndex();
      const wikiTalents = getCharTalentsFromWiki(pm.tier, pm.charName);
      const existingBonds = getCharTalentBonds(pm.tier, pm.charName);
      const nums = wikiTalents.length ? wikiTalents.map(w => w.num) : [1, 2, 3, 4];

      body.innerHTML = `
        ${tabsHtml}
        <div class="pc-calc-box">
          <strong>Gắn đồng hành kích hoạt Thiên phú cho ${esc(pm.charName)}</strong>
          <span class="field-hint">Nhập tên các đồng hành cần có để kích hoạt từng Thiên phú (cách nhau bằng dấu phẩy, có gợi ý tên). Hệ thống sẽ tự động tính độ trùng khi gợi ý đồng hành đi kèm!</span>
        </div>
        <div class="pc-tier-editor" id="pmBondEditor">
          ${nums.map(n => {
            const desc = wikiTalents.find(w => w.num === n)?.text || '';
            const cur = existingBonds.find(b => Number(b.num) === n)?.partners || [];
            return `
              <div class="pc-tier-card">
                <strong>✨ Thiên phú ${n}</strong>
                ${desc ? `<div class="field-hint">${esc(desc)}</div>` : ''}
                <input type="text" class="pc-bond-inp" data-bnum="${n}" list="partnerNameSuggestions" value="${esc(cur.join(', '))}" placeholder="VD: KAKASHI, SASUKE ẤN CHÚ, NARUTO TIÊN NHÂN" style="width:100%;background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:7px 9px;font-size:13px" />
              </div>`;
          }).join('')}
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;padding-top:6px">
          <button type="button" class="btn btn-primary" id="pmSaveBondsBtn">Lưu đồng hành kích Thiên phú</button>
        </div>`;

      body.querySelector('#pmSaveBondsBtn').addEventListener('click', async () => {
        const collected = [];
        body.querySelectorAll('.pc-bond-inp').forEach(inp => {
          const num = Number(inp.dataset.bnum);
          const partners = inp.value.split(',').map(s => s.trim()).filter(Boolean);
          if (partners.length) collected.push({ num, partners });
        });
        const bKey = `bonds:${pm.tier}:${pm.charName.trim().toUpperCase()}`;
        const author = (localStorage.getItem('ninja_quest_author_v1') || '').trim() || 'Ẩn danh';
        const payload = {
          costKey: bKey,
          kind: 'bonds',
          tier: pm.tier,
          characterName: pm.charName,
          tiers: collected,
          updatedBy: author
        };
        const btn = body.querySelector('#pmSaveBondsBtn');
        btn.disabled = true;
        btn.textContent = 'Đang lưu...';
        try {
          if (state.partnerRemoteReady && Sync) {
            state.partnerCosts[bKey] = await Sync.savePartnerCost(bKey, payload);
            showToast('Đã lưu & đồng bộ đồng hành kích Thiên phú!');
          } else {
            state.partnerCosts[bKey] = { ...payload, updatedAt: new Date().toISOString() };
            saveLocalPartnerCosts();
            showToast('Đã lưu đồng hành kích Thiên phú (cục bộ)!');
          }
          state.partnerModal.tab = 'view';
          renderPartnerModal();
        } catch (err) {
          showToast(`Lỗi lưu: ${err?.message || ''}`);
          btn.disabled = false;
          btn.textContent = 'Lưu đồng hành kích Thiên phú';
        }
      });
    } else {
      // Edit tab
      const setupWarn = (Sync && Sync.isConfigured() && !state.partnerRemoteReady)
        ? `<div class="sync-info-card local"><h3>Chưa tạo bảng <code>partner_upgrade_costs</code> trên Supabase</h3><p>Tạm lưu trên trình duyệt này. Để đồng bộ cho cả team, chạy file <code>supabase-partners.sql</code> trong Supabase SQL Editor rồi tải lại trang.</p></div>`
        : '';

      const rule = getPartnerRuleProfile(pm.tier, pm.charName);
      const editMode = pm.charName ? pm.editMode : 'tier';
      const defaultTierKey = (rule.profileKey && rule.profileKey.startsWith('tier:')) ? rule.profileKey : tierCostKey(pm.tier);
      const targetKey = editMode === 'char' ? charCostKey(pm.tier, pm.charName) : defaultTierKey;
      const existing = state.partnerCosts[targetKey];
      const defaultItems = rule.materials.map(m => ({ name: m, qty: '' }));
      const editTiers = existing?.tiers?.length
        ? JSON.parse(JSON.stringify(existing.tiers))
        : [{ label: 'Bậc 1', note: '', items: defaultItems }];

      body.innerHTML = `
        ${tabsHtml}
        ${setupWarn}
        ${pm.charName ? `
          <div class="pc-calc-box">
            <div class="pc-calc-controls">
              <label style="display:flex;align-items:center;gap:6px;cursor:pointer">
                <input type="radio" name="pmScope" value="tier" ${editMode === 'tier' ? 'checked' : ''} />
                <span>Sửa <strong>Bảng giá chung Hạng ${esc(pm.tier)}</strong> (áp dụng mọi đồng hành thường)</span>
              </label>
              <label style="display:flex;align-items:center;gap:6px;cursor:pointer">
                <input type="radio" name="pmScope" value="char" ${editMode === 'char' ? 'checked' : ''} />
                <span>Sửa <strong>Giá riêng cho ${esc(pm.charName)}</strong> (đồng hành đặc biệt)</span>
              </label>
            </div>
            ${editMode === 'char' ? `
              <div class="btn-row">
                <button type="button" class="btn btn-sm btn-ghost" id="pmCopyFromTierBtn">Sao chép từ giá chung Hạng ${esc(pm.tier)}</button>
                ${hasSpecialCost(pm.tier, pm.charName) ? `<button type="button" class="btn btn-sm btn-danger-ghost" id="pmDeleteSpecialBtn">Xóa giá riêng (dùng giá chung)</button>` : ''}
              </div>` : ''}
          </div>` : ''}

        <div class="pc-tier-editor" id="pmTierEditor"></div>

        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-top:6px">
          <div class="btn-row">
            <button type="button" class="btn btn-ghost" id="pmAddTierBtn">+ Thêm bậc</button>
            <button type="button" class="btn btn-ghost" id="pmQuickGenBtn" title="Tạo nhanh Bậc 1–10 điền sẵn đúng nguyên liệu bắt buộc">+ Mẫu 10 bậc</button>
          </div>
          <button type="button" class="btn btn-primary" id="pmSaveBtn">Lưu bảng giá</button>
        </div>`;

      const editorEl = body.querySelector('#pmTierEditor');
      const renderTierCard = (tData, idx) => {
        const card = document.createElement('div');
        card.className = 'pc-tier-card';
        card.innerHTML = `
          <div class="pc-tier-head">
            <div style="display:flex;gap:7px;flex:1;min-width:220px;flex-wrap:wrap">
              <input type="text" class="pc-t-label" value="${esc(tData.label || `Bậc ${idx + 1}`)}" placeholder="Tên bậc" style="width:95px;font-weight:700" />
              <input type="number" class="pc-t-level" value="${tData.reqLevel ? esc(tData.reqLevel) : ''}" placeholder="Cấp (VD: 30)" min="1" step="1" style="width:115px;font-family:var(--font-mono)" />
              <select class="pc-t-talent" title="Mở khóa Thiên phú ở bậc này" style="height:32px;background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:0 7px;font-size:12.5px">
                <option value="">Không mở TP</option>
                ${[1, 2, 3, 4].map(n => `<option value="${n}" ${Number(tData.unlockTalent) === n ? 'selected' : ''}>Mở Thiên phú ${n}</option>`).join('')}
              </select>
              <input type="text" class="pc-t-note" value="${esc(tData.note || '')}" placeholder="Ghi chú (tùy chọn)" style="flex:1;min-width:110px" />
            </div>
            <div class="btn-row">
              <button type="button" class="btn btn-sm btn-ghost pc-add-mat">+ Nguyên liệu</button>
              <button type="button" class="btn btn-sm btn-danger-ghost pc-del-tier">Xóa bậc</button>
            </div>
          </div>
          <div class="pc-mat-list" style="display:flex;flex-direction:column;gap:6px"></div>`;

        const matList = card.querySelector('.pc-mat-list');
        const addMatRow = (name = '', qty = '') => {
          const r = document.createElement('div');
          r.className = 'pc-mat-row';
          r.innerHTML = `
            <input type="text" class="pc-m-name" list="partnerMatSuggestions" placeholder="Tên nguyên liệu (Bạc, Cuộn SS...)" value="${esc(name)}" />
            <input type="number" class="pc-m-qty" placeholder="Số lượng" value="${qty !== '' ? esc(qty) : ''}" min="0" step="1" />
            <button type="button" class="btn btn-sm btn-danger-ghost pc-del-mat">×</button>`;
          r.querySelector('.pc-del-mat').addEventListener('click', () => r.remove());
          matList.appendChild(r);
        };
        (tData.items || []).forEach(it => addMatRow(it.name, it.qty));
        if (!(tData.items || []).length) addMatRow('Bạc', '');
        card.querySelector('.pc-add-mat').addEventListener('click', () => addMatRow('', ''));
        card.querySelector('.pc-del-tier').addEventListener('click', () => card.remove());
        editorEl.appendChild(card);
      };
      editTiers.forEach((t, i) => renderTierCard(t, i));

      body.querySelectorAll('input[name="pmScope"]').forEach(radio => {
        radio.addEventListener('change', e => {
          state.partnerModal.editMode = e.target.value;
          renderPartnerModal();
        });
      });

      body.querySelector('#pmAddTierBtn').addEventListener('click', () => {
        const nextNum = editorEl.querySelectorAll('.pc-tier-card').length + 1;
        renderTierCard({ label: `Bậc ${nextNum}`, note: '', items: rule.materials.map(m => ({ name: m, qty: '' })) }, nextNum - 1);
      });

      body.querySelector('#pmQuickGenBtn')?.addEventListener('click', () => {
        editorEl.innerHTML = '';
        for (let lv = 1; lv <= 10; lv++) {
          renderTierCard({ label: `Bậc ${lv}`, note: '', items: rule.materials.map(m => ({ name: m, qty: '' })) }, lv - 1);
        }
        showToast('Đã tạo mẫu 10 bậc với đúng nguyên liệu bắt buộc — bạn chỉ cần điền số lượng!');
      });

      body.querySelector('#pmCopyFromTierBtn')?.addEventListener('click', () => {
        const shared = state.partnerCosts[tierCostKey(pm.tier)];
        if (!shared || !shared.tiers?.length) {
          showToast(`Hạng ${pm.tier} chưa có bảng giá chung để sao chép.`);
          return;
        }
        editorEl.innerHTML = '';
        shared.tiers.forEach((t, i) => renderTierCard(t, i));
        showToast(`Đã sao chép từ giá chung Hạng ${pm.tier}!`);
      });

      body.querySelector('#pmDeleteSpecialBtn')?.addEventListener('click', async () => {
        if (!confirm(`Xóa giá riêng của ${pm.charName} để quay về dùng giá chung Hạng ${pm.tier}?`)) return;
        const cKey = charCostKey(pm.tier, pm.charName);
        try {
          if (state.partnerRemoteReady && Sync) await Sync.deletePartnerCost(cKey);
          delete state.partnerCosts[cKey];
          if (!state.partnerRemoteReady) saveLocalPartnerCosts();
          state.partnerModal.tab = 'view';
          renderArticle();
          renderPartnerModal();
          showToast(`Đã xóa giá riêng của ${pm.charName}`);
        } catch (err) {
          showToast(`Lỗi xóa: ${err?.message || ''}`);
        }
      });

      body.querySelector('#pmSaveBtn').addEventListener('click', async () => {
        const collected = [];
        editorEl.querySelectorAll('.pc-tier-card').forEach((card, idx) => {
          const label = card.querySelector('.pc-t-label').value.trim() || `Bậc ${idx + 1}`;
          const reqLevel = Number(card.querySelector('.pc-t-level').value) || 0;
          const unlockTalent = Number(card.querySelector('.pc-t-talent').value) || 0;
          const note = card.querySelector('.pc-t-note').value.trim();
          const items = [];
          card.querySelectorAll('.pc-mat-row').forEach(r => {
            const name = r.querySelector('.pc-m-name').value.trim();
            const qty = Number(r.querySelector('.pc-m-qty').value) || 0;
            if (name && qty > 0) items.push({ name, qty });
          });
          collected.push({ label, reqLevel, unlockTalent, note, items });
        });
        const author = (localStorage.getItem('ninja_quest_author_v1') || '').trim() || 'Ẩn danh';
        const payload = {
          costKey: targetKey,
          kind: editMode,
          tier: pm.tier,
          characterName: editMode === 'char' ? pm.charName : '',
          tiers: collected,
          updatedBy: author
        };
        const btn = body.querySelector('#pmSaveBtn');
        btn.disabled = true;
        btn.textContent = 'Đang lưu...';
        try {
          if (state.partnerRemoteReady && Sync) {
            state.partnerCosts[targetKey] = await Sync.savePartnerCost(targetKey, payload);
            showToast('Đã lưu & đồng bộ bảng giá cho cả team!');
          } else {
            state.partnerCosts[targetKey] = { ...payload, updatedAt: new Date().toISOString() };
            saveLocalPartnerCosts();
            showToast('Đã lưu bảng giá cục bộ!');
          }
          state.partnerModal.tab = 'view';
          state.partnerModal.calcTo = collected.length;
          renderArticle();
          renderPartnerModal();
        } catch (err) {
          showToast(`Lỗi lưu bảng giá: ${err?.message || ''}`);
          btn.disabled = false;
          btn.textContent = 'Lưu bảng giá';
        }
      });
    }

    body.querySelector('#pmTabs')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-pmtab]');
      if (!btn) return;
      state.partnerModal.tab = btn.dataset.pmtab;
      renderPartnerModal();
    });
  }

  // ==================== LIGHTBOX ====================
  function openLightbox(index) {
    if (!state.lbImages.length) return;
    state.lbIndex = (index + state.lbImages.length) % state.lbImages.length;
    const item = state.lbImages[state.lbIndex];
    document.getElementById('lbImg').src = item.src;
    document.getElementById('lbCap').textContent = `${item.alt} (${state.lbIndex + 1}/${state.lbImages.length})`;
    document.getElementById('lightbox').hidden = false;
  }

  function stepLightbox(delta) {
    if (document.getElementById('lightbox').hidden) return;
    openLightbox(state.lbIndex + delta);
  }

  function selectPage(id) {
    state.activeId = id;
    state.mediaTab = 'all';
    state.showAllImgs = false;
    state.charFilter = { q: '', group: 'all', traits: new Set() };
    const p = PAGES.find(x => x.id === id);
    if (p) {
      state.openCats.add(p.category);
      if (p.slug !== 'trang-chủ') {
        try {
          let recent = JSON.parse(localStorage.getItem('naruto_wiki_recent_v1') || '[]');
          if (!Array.isArray(recent)) recent = [];
          recent = [id, ...recent.filter(x => x !== id)].slice(0, 6);
          localStorage.setItem('naruto_wiki_recent_v1', JSON.stringify(recent));
        } catch {}
      }
    }
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}#page-${encodeURIComponent(id)}`);
    renderSidebar();
    renderArticle();
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('show');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(LS_THEME_KEY, theme);
    document.getElementById('themeIconSun').hidden = theme === 'light';
    document.getElementById('themeIconMoon').hidden = theme === 'dark';
  }

  // ==================== INIT ====================
  const savedTheme = localStorage.getItem(LS_THEME_KEY);
  setTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark');

  if (isReadonly) {
    ['navWiki', 'navQuests', 'navVideos', 'sideQuestsLink', 'sideVideosLink'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = `${el.getAttribute('href')}?readonly=1`;
    });
  }

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    setTheme((document.documentElement.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark');
  });

  const searchInput = document.getElementById('wikiSearchInput');
  const searchClear = document.getElementById('wikiSearchClear');
  searchInput.addEventListener('input', () => {
    state.search = searchInput.value;
    searchClear.hidden = !state.search.trim();
    renderSidebar();
  });
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    state.search = '';
    searchClear.hidden = true;
    renderSidebar();
  });

  document.getElementById('wikiToggleAllCatsBtn').addEventListener('click', () => {
    state.allCatsOpen = !state.allCatsOpen;
    if (state.allCatsOpen) CATS.forEach(c => state.openCats.add(c.id));
    else {
      state.openCats.clear();
      const cur = PAGES.find(p => p.id === state.activeId);
      if (cur) state.openCats.add(cur.category);
    }
    renderSidebar();
  });

  document.getElementById('wikiNavTree').addEventListener('click', e => {
    const catBtn = e.target.closest('[data-cattoggle]');
    if (catBtn) {
      const cid = catBtn.dataset.cattoggle;
      if (state.openCats.has(cid)) state.openCats.delete(cid);
      else state.openCats.add(cid);
      renderSidebar();
      return;
    }
    const pageBtn = e.target.closest('[data-pid]');
    if (pageBtn) selectPage(pageBtn.dataset.pid);
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.add('show');
  });
  document.getElementById('sidebarBackdrop').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('show');
  });

  document.getElementById('lbClose').addEventListener('click', () => { document.getElementById('lightbox').hidden = true; });
  document.getElementById('lbPrev').addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lbNext').addEventListener('click', () => stepLightbox(1));
  const lbEl = document.getElementById('lightbox');
  let touchStartX = 0;
  lbEl.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches?.[0]?.clientX || 0;
  }, { passive: true });
  lbEl.addEventListener('touchend', e => {
    const dx = (e.changedTouches?.[0]?.clientX || 0) - touchStartX;
    if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });
  lbEl.addEventListener('click', e => {
    if (e.target.id === 'lightbox') document.getElementById('lightbox').hidden = true;
  });
  document.querySelectorAll('[data-close-partner]').forEach(btn => {
    btn.addEventListener('click', closePartnerModal);
  });
  document.getElementById('partnerModal').addEventListener('click', e => {
    if (e.target.id === 'partnerModal') closePartnerModal();
  });

  document.addEventListener('keydown', e => {
    const tag = (e.target?.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
      return;
    }
    if (!typing && e.key === '/') {
      e.preventDefault();
      searchInput.focus();
      return;
    }
    if (e.key === 'Escape') {
      document.getElementById('lightbox').hidden = true;
      closePartnerModal();
    }
    else if (e.key === 'ArrowLeft') stepLightbox(-1);
    else if (e.key === 'ArrowRight') stepLightbox(1);
  });

  function applyHashRoute() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw) return;
    const parts = raw.split('&');
    const pagePart = parts.find(p => p.startsWith('page-'));
    if (pagePart) {
      const pid = decodeURIComponent(pagePart.slice(5));
      const found = PAGES.find(x => x.id === pid);
      if (found) {
        state.activeId = found.id;
        state.openCats.add(found.category);
      }
    }
    const duoPart = parts.find(p => p.startsWith('duo='));
    if (duoPart) {
      try {
        const decoded = decodeURIComponent(duoPart.slice(4));
        const [rawA, rawB] = decoded.split('|');
        const parseSlot = (str, fallback) => {
          if (!str) return fallback;
          const [tier, name, fromLv, toLv, curKk, tpsStr] = str.split(':');
          return {
            tier: tier || fallback.tier,
            name: name || fallback.name,
            fromLv: Number(fromLv) || 0,
            toLv: Number(toLv) || 1,
            curKk: Number(curKk) || 0,
            tps: new Set((tpsStr || '1.2.3.4').split('.').map(Number).filter(n => n >= 1 && n <= 4))
          };
        };
        state.duoBuilder.a = parseSlot(rawA, state.duoBuilder.a);
        state.duoBuilder.b = parseSlot(rawB, state.duoBuilder.b);
      } catch {}
    }
  }

  window.addEventListener('hashchange', () => {
    applyHashRoute();
    renderSidebar();
    renderArticle();
  });

  const fab = document.getElementById('wikiScrollTopBtn');
  window.addEventListener('scroll', () => { fab.hidden = window.scrollY < 450; }, { passive: true });
  fab.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  loadLocalPartnerCosts();
  applyHashRoute();
  renderSidebar();
  renderArticle();
  initPartnerCostsSync();
})();
