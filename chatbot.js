(() => {
  'use strict';

  const SS_KEY = 'naruto_wiki_chatbot_v1';
  const OPEN_KEY = 'naruto_wiki_chatbot_open_v1';

  const SUGGESTIONS = [
    'Build đồng hành',
    'Thất Kiếm là gì?',
    'Jin9 build sao?',
    'Huyết kế (KK)',
    'Đá quý nên lắp gì?',
    'Giftcode / Donate'
  ];

  const SYNONYMS = {
    kk: 'huyet ke kenkei',
    dame: 'sat thuong dps',
    dmg: 'sat thuong dps',
    cc: 'choang khong che',
    tk: 'tuyet ky that kiem',
    jin9: 'cuu vi jin9',
    jin1: 'nhat vi gaara jin1',
    jin6: 'luc vi jin6',
    d4: 'minato de tu d4',
    hanzo: 'hanzo boss manda',
    code: 'donate giftcode nap xeng',
    pet: 'linh thu pet',
    shop: 'shop dau truong luc dao',
    duo: 'ghep cap tinh build cap dong hanh'
  };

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
      re: /(giftcode|nhap code|nap xeng|\bcode\b|donate)/,
      text: 'Mình thấy bạn đang hỏi về **Code / Donate**. Bạn mở trang **DONATE (code)** để xem danh sách mã mới nhất và bấm Copy nhanh từng mã nhé.',
      links: [
        { label: '🎁 Mở DONATE (code)', href: wikiHref('p4') }
      ]
    },
    {
      re: /(duo|ghep cap|tuong thich|preset|tinh build)/,
      text: 'Để **tính tài nguyên nâng bậc, Huyết kế & gợi ý Đồng hành 2 hợp Thiên phú**, bạn dùng công cụ **Duo Builder** nhé! Có hỗ trợ lưu preset đội hình và copy link chia sẻ.',
      links: [
        { label: '🛠️ Mở Duo Builder', href: wikiHref('p40b') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') }
      ]
    },
    {
      re: /(that kiem|lvl 100|lv 100|nuibari|hiramekarei|kabutowari|shibuki|kiba|samehada)/,
      text: 'Ở **Lv 100**, mỗi đồng hành có thể dùng 1 trong **7 thanh Thất Kiếm** tùy tình huống (Nuibari one-hit, Hiramekarei dame ổn định, Kabutowari phá bị động, Shibuki đánh trước & né hiệp 1, Kiba chính xác…). Xem chi tiết tại đây:',
      links: [
        { label: '🗡️ SHOP LVL 100 (Thất Kiếm)', href: wikiHref('p32') },
        { label: '⚔️ Build Đồng hành', href: wikiHref('p40') }
      ]
    },
    {
      re: /(build dong hanh|mix do|luc dao|gama|manda|katsuyu|set do)/,
      text: 'Tóm tắt nhanh **Trang bị Lục Đạo** (đeo 1 món là kích hiệu ứng):\n• **Lv 50:** Gama (+15% ST kỹ năng), Manda (rút 2% máu hiện tại — hợp boss), Katsuyu (+15% ST chí mạng).\n• **Lv 90:** Thể 9x (+15% choáng), Nhẫn 9x (+15% ST gây ra), Ảo 9x (hút máu theo liên kích).\n• **Lv 100:** 7 thanh Thất Kiếm.',
      links: [
        { label: '⚔️ Mở Build Đồng hành', href: wikiHref('p40') },
        { label: '🗡️ Thất Kiếm (Lv 100)', href: wikiHref('p32') }
      ]
    },
    {
      re: /(huyet ke|kenkei|\bkk\b|bi thuat)/,
      text: 'Trong **Duo Builder**, bạn nhập **cấp KK hiện tại (0–179)** của từng đồng hành để tự tính số **Bí thuật & EXP** cần thêm, kèm bảng tra cứu chuẩn KK 1 → 179.',
      links: [
        { label: '🛠️ Tính Huyết kế (Duo Builder)', href: wikiHref('p40b') },
        { label: '🧬 Xem trang Kenkei', href: wikiHref('p18') }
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

  function answerQuery(rawQuery) {
    const query = String(rawQuery || '').trim();
    const qNorm = norm(query);
    if (!qNorm) {
      return {
        text: 'Bạn thử gõ câu hỏi nhé, ví dụ: "Jin9 +15 tốn gì?", "KK 50 lên 100", "Thất Kiếm", "đá quý" hoặc mã nhiệm vụ "B6".',
        links: []
      };
    }

    // 0. Live data calculators (Kekkei & Partner Upgrade Cost)
    const kkAns = tryCalcKekkei(qNorm);
    if (kkAns) return kkAns;
    const costAns = tryCalcPartnerCost(query, qNorm);
    if (costAns) return costAns;

    // 1. Check direct FAQ intents
    for (const faq of QUICK_FAQS) {
      if (faq.re.test(qNorm)) {
        return { text: faq.text, links: faq.links };
      }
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
      return {
        text: `Mình tìm được ${results.length} mục liên quan tới "${query}":\n\n${lines.join('\n\n')}`,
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
    return {
      text: `Mình chưa tìm thấy thông tin khớp rõ cho **"${query}"**.\n${hint}`,
      links: fallbackLinks
    };
  }

  function formatBotHtml(text) {
    return esc(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`(.+?)`/g, '<code>$1</code>');
  }

  function loadHistory() {
    try {
      const arr = JSON.parse(sessionStorage.getItem(SS_KEY) || '[]');
      if (Array.isArray(arr) && arr.length) return arr.slice(-30);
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
      sessionStorage.setItem(SS_KEY, JSON.stringify(arr.slice(-30)));
    } catch {}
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
    const inputEl = document.getElementById('nwBotInput');
    let history = loadHistory();

    function renderMsgs() {
      msgsEl.innerHTML = history.map(m => {
        const linksHtml = Array.isArray(m.links) && m.links.length
          ? `<div class="nw-bot-links">${m.links.map(l => `<a class="nw-bot-link" href="${esc(l.href)}">${esc(l.label)}</a>`).join('')}</div>`
          : '';
        return `<div class="nw-bot-msg ${m.role === 'user' ? 'user' : 'bot'}">${m.role === 'user' ? esc(m.text) : formatBotHtml(m.text)}${linksHtml}</div>`;
      }).join('');
      msgsEl.scrollTop = msgsEl.scrollHeight;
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
      history.push({ role: 'bot', text: ans.text, links: ans.links });
      saveHistory(history);
      renderMsgs();
    }

    fab.addEventListener('click', () => setOpen(panel.hidden));
    document.getElementById('nwBotClose').addEventListener('click', () => setOpen(false));
    document.getElementById('nwBotClear').addEventListener('click', () => {
      sessionStorage.removeItem(SS_KEY);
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
