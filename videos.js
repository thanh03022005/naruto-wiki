(() => {
  'use strict';

  const LS_GUIDES_KEY = 'ninja_quest_guides_v1';
  const LS_OVERRIDES_KEY = 'ninja_quest_overrides_v1';
  const LS_THEME_KEY = 'ninja_quest_theme_v1';

  const GROUPS = window.QUEST_GROUPS || [];
  const QUESTS = window.QUESTS || [];
  const BASE_QUESTS = QUESTS.map(q => ({ ...q }));
  const BASE_GUIDES = window.QUEST_GUIDES || {};
  const Sync = window.GuideSync || null;

  const params = new URLSearchParams(window.location.search);
  const isReadonly = params.get('readonly') === '1';
  const homeSuffix = isReadonly ? '?readonly=1' : '';

  const state = {
    guides: {},
    overrides: {},
    phase: 'all',
    provider: 'all',
    search: '',
    view: 'grid', // 'grid' | 'table'
    syncMode: 'local'
  };

  // ==================== HELPERS ====================
  function escHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(raw) {
    const url = String(raw || '').trim();
    if (!url) return '';
    if (/^(https?:\/\/)/i.test(url)) return url;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(url)) return url;
    return '';
  }

  function stripForSearch(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function fmtTimeAgo(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const sec = Math.floor((Date.now() - d.getTime()) / 1000);
    if (sec < 60) return 'vừa xong';
    if (sec < 3600) return `${Math.floor(sec / 60)} phút trước`;
    if (sec < 86400) return `${Math.floor(sec / 3600)} giờ trước`;
    return d.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  }

  function parseVideo(rawUrl) {
    const url = safeUrl(rawUrl);
    if (!url) return { type: 'invalid', provider: 'Không hợp lệ', filterKey: 'other', openUrl: '' };

    const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (ytMatch) {
      return {
        type: 'iframe',
        provider: 'YouTube',
        filterKey: 'YouTube',
        embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
        openUrl: url
      };
    }

    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
      return {
        type: 'iframe',
        provider: 'Vimeo',
        filterKey: 'Vimeo',
        embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
        openUrl: url
      };
    }

    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
    if (driveMatch) {
      return {
        type: 'iframe',
        provider: 'Google Drive',
        filterKey: 'Google Drive',
        embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
        openUrl: url
      };
    }

    if (/\.(mp4|webm|ogg|mov)(\?.*|#.*)?$/i.test(url)) {
      const isCloud = /supabase\.co\/storage/i.test(url);
      return {
        type: 'video',
        provider: isCloud ? 'MP4 Upload' : (/^https?:/i.test(url) ? 'Video trực tiếp' : 'Video nội bộ'),
        filterKey: 'MP4',
        src: url,
        openUrl: url
      };
    }

    let provider = 'Liên kết ngoài';
    if (/tiktok\.com/i.test(url)) provider = 'TikTok';
    else if (/facebook\.com|fb\.watch/i.test(url)) provider = 'Facebook';
    else if (/streamable\.com/i.test(url)) provider = 'Streamable';
    return { type: 'link', provider, filterKey: 'other', openUrl: url };
  }

  function questHref(qId) {
    return `quests.html${homeSuffix}#quest-${encodeURIComponent(qId)}`;
  }

  function getGroupTitle(groupId) {
    return GROUPS.find(g => g.id === groupId)?.shortTitle || groupId;
  }

  function getEffectiveQuest(qId) {
    const idx = BASE_QUESTS.findIndex(q => q.id === qId);
    if (idx < 0) return { id: qId, title: qId, groupId: '', phaseId: 'p1', order: 9999 };
    const base = BASE_QUESTS[idx];
    const ov = state.overrides[qId];
    return {
      id: base.id,
      title: (ov && typeof ov.title === 'string' && ov.title.trim()) ? ov.title.trim() : base.title,
      groupId: base.groupId,
      phaseId: base.phaseId,
      order: idx
    };
  }

  function buildVideoItems() {
    const items = [];
    for (const [qId, guide] of Object.entries(state.guides || {})) {
      const vids = Array.isArray(guide?.videos) ? guide.videos : [];
      if (!vids.length) continue;
      const q = getEffectiveQuest(qId);
      vids.forEach((v, i) => {
        if (!v || !v.url || !String(v.url).trim()) return;
        const parsed = parseVideo(v.url);
        if (parsed.type === 'invalid') return;
        items.push({
          questId: q.id,
          questTitle: q.title,
          groupTitle: getGroupTitle(q.groupId),
          phaseId: q.phaseId,
          order: q.order,
          videoIndex: i + 1,
          title: (v.title && v.title.trim()) ? v.title.trim() : `${q.id}. ${q.title}${vids.length > 1 ? ` (Video ${i + 1})` : ''}`,
          url: v.url.trim(),
          parsed,
          updatedBy: guide.updatedBy || '',
          updatedAt: guide.updatedAt || null
        });
      });
    }
    items.sort((a, b) => a.order - b.order || a.videoIndex - b.videoIndex);
    return items;
  }

  function matchesFilters(item) {
    if (state.phase !== 'all' && item.phaseId !== state.phase) return false;
    if (state.provider !== 'all' && item.parsed.filterKey !== state.provider) return false;
    if (state.search) {
      const hay = stripForSearch([
        item.title, item.questId, item.questTitle, item.groupTitle,
        item.parsed.provider, item.updatedBy, item.url
      ].join(' '));
      return stripForSearch(state.search).split(/\s+/).every(tok => hay.includes(tok));
    }
    return true;
  }

  // ==================== THEME & SYNC ====================
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(LS_THEME_KEY, theme);
    document.getElementById('themeIconSun').hidden = theme === 'light';
    document.getElementById('themeIconMoon').hidden = theme === 'dark';
  }

  function updateSyncPill(mode, text) {
    const pill = document.getElementById('videoSyncPill');
    const lbl = document.getElementById('videoSyncLabel');
    pill.classList.remove('live', 'local', 'error');
    pill.classList.add(mode);
    lbl.textContent = text;
  }

  function loadLocalData() {
    try {
      const rawG = localStorage.getItem(LS_GUIDES_KEY);
      state.guides = rawG ? JSON.parse(rawG) : JSON.parse(JSON.stringify(BASE_GUIDES));
    } catch {
      state.guides = JSON.parse(JSON.stringify(BASE_GUIDES));
    }
    try {
      const rawO = localStorage.getItem(LS_OVERRIDES_KEY);
      state.overrides = rawO ? JSON.parse(rawO) : {};
    } catch {
      state.overrides = {};
    }
  }

  async function initSync() {
    if (!Sync || !Sync.isConfigured() || !Sync.hasSdk()) {
      updateSyncPill('local', 'Cục bộ');
      return;
    }
    updateSyncPill('local', 'Đang tải...');
    try {
      const remoteGuides = await Sync.fetchAllGuides();
      if (remoteGuides) state.guides = remoteGuides;
      try {
        const remoteOv = await Sync.fetchOverrides();
        if (remoteOv) state.overrides = remoteOv;
      } catch { /* optional table */ }
      updateSyncPill('live', 'Trực tiếp');
      render();

      Sync.subscribeRealtime(evt => {
        if (!evt || !evt.questId) return;
        if (evt.type === 'DELETE') delete state.guides[evt.questId];
        else if (evt.entry) state.guides[evt.questId] = evt.entry;
        render();
      });
      Sync.subscribeOverridesRealtime(evt => {
        if (!evt || !evt.questId) return;
        if (evt.type === 'DELETE') delete state.overrides[evt.questId];
        else if (evt.entry) state.overrides[evt.questId] = evt.entry;
        render();
      });
    } catch (err) {
      console.error('Videos page sync error:', err);
      updateSyncPill('error', 'Lỗi đồng bộ');
    }
  }

  // ==================== RENDER ====================
  function render() {
    const allItems = buildVideoItems();
    const filtered = allItems.filter(matchesFilters);

    const questSet = new Set(allItems.map(i => i.questId));
    document.getElementById('vStatTotal').textContent = allItems.length;
    document.getElementById('vStatQuests').textContent = questSet.size;
    document.getElementById('vStatYoutube').textContent = allItems.filter(i => i.parsed.filterKey === 'YouTube').length;
    document.getElementById('vStatMp4').textContent = allItems.filter(i => i.parsed.filterKey === 'MP4').length;

    document.getElementById('vCountAll').textContent = allItems.length;
    document.getElementById('vCountP1').textContent = allItems.filter(i => i.phaseId === 'p1').length;
    document.getElementById('vCountP2').textContent = allItems.filter(i => i.phaseId === 'p2').length;
    const vCountP3El = document.getElementById('vCountP3');
    if (vCountP3El) vCountP3El.textContent = allItems.filter(i => i.phaseId === 'p3').length;

    const container = document.getElementById('videosContainer');
    const emptyEl = document.getElementById('videosEmpty');

    if (!filtered.length) {
      container.innerHTML = '';
      emptyEl.hidden = false;
      if (allItems.length > 0) {
        document.getElementById('videosEmptyTitle').textContent = 'Không tìm thấy video phù hợp';
        document.getElementById('videosEmptyDesc').textContent = 'Thử xóa từ khóa tìm kiếm hoặc chọn lại bộ lọc nguồn / giai đoạn.';
      } else {
        document.getElementById('videosEmptyTitle').textContent = 'Chưa có video hướng dẫn nào';
        document.getElementById('videosEmptyDesc').innerHTML = 'Hãy mở trang Cẩm nang Nhiệm vụ, bấm <b>Thêm HD / Sửa HD</b> trên bất kỳ nhiệm vụ nào để dán link hoặc upload file <code>.mp4</code> — video sẽ tự động xuất hiện ở đây!';
      }
      return;
    }
    emptyEl.hidden = true;

    const loadWatched = () => {
      try { return new Set(JSON.parse(localStorage.getItem('naruto_watched_videos_v1') || '[]')); } catch { return new Set(); }
    };
    const watched = loadWatched();
    const vidKey = (it) => `${it.questId}::${it.parsed?.openUrl || it.title}`;

    if (state.view === 'table') {
      container.innerHTML = `
        <div class="vtable-wrap">
          <table class="summary-table video-table">
            <thead>
              <tr>
                <th>Tiêu đề video</th>
                <th>Nhiệm vụ</th>
                <th>Nguồn</th>
                <th>Người đăng</th>
                <th style="text-align:right">Liên kết</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(item => {
                const wk = vidKey(item);
                const isW = watched.has(wk);
                return `
                <tr style="${isW ? 'opacity:0.7' : ''}">
                  <td><strong>🎬 ${escHtml(item.title)}</strong>${isW ? ' <span class="badge badge-guided">✓ Đã xem</span>' : ''}</td>
                  <td>
                    <a class="quest-code-pill" href="${escHtml(questHref(item.questId))}" style="text-decoration:none">${escHtml(item.questId)}</a>
                    <span style="margin-left:6px;color:var(--text-2)">${escHtml(item.questTitle)}</span>
                  </td>
                  <td><span class="badge badge-video">${escHtml(item.parsed.provider)}</span></td>
                  <td style="color:var(--text-3)">${escHtml(item.updatedBy || '—')}${item.updatedAt ? `<br><small>${escHtml(fmtTimeAgo(item.updatedAt))}</small>` : ''}</td>
                  <td style="text-align:right;white-space:nowrap">
                    <button type="button" class="btn btn-sm btn-ghost v-watch-btn" data-wkey="${escHtml(wk)}">${isW ? '✓ Đã xem' : '○ Đánh dấu xem'}</button>
                    <a class="btn btn-sm btn-ghost" href="${escHtml(questHref(item.questId))}" style="margin-left:4px">Tới NV →</a>
                    <a class="btn btn-sm btn-primary" href="${escHtml(item.parsed.openUrl)}" target="_blank" rel="noopener noreferrer" style="margin-left:4px">Mở ↗</a>
                  </td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>`;
      container.querySelectorAll('.v-watch-btn').forEach(btn => btn.addEventListener('click', () => {
        const s = loadWatched();
        if (s.has(btn.dataset.wkey)) s.delete(btn.dataset.wkey);
        else s.add(btn.dataset.wkey);
        localStorage.setItem('naruto_watched_videos_v1', JSON.stringify([...s]));
        render();
      }));
      return;
    }

    container.innerHTML = `<div class="videos-grid">${filtered.map(item => {
      const wk = vidKey(item);
      const isW = watched.has(wk);
      let mediaHtml = '';
      if (item.parsed.type === 'iframe') {
        mediaHtml = `
          <div class="video-frame">
            <iframe src="${escHtml(item.parsed.embedUrl)}" title="${escHtml(item.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>`;
      } else if (item.parsed.type === 'video') {
        mediaHtml = `
          <div class="video-frame">
            <video controls preload="metadata" src="${escHtml(item.parsed.src)}"></video>
          </div>`;
      } else {
        mediaHtml = `
          <div class="video-link-placeholder">
            <span>🔗 ${escHtml(item.parsed.provider)}</span>
            <a class="btn btn-sm btn-primary" href="${escHtml(item.parsed.openUrl)}" target="_blank" rel="noopener noreferrer">Mở xem video ↗</a>
          </div>`;
      }

      const metaBits = [];
      if (item.updatedBy) metaBits.push(`Đăng bởi <strong>${escHtml(item.updatedBy)}</strong>`);
      if (item.updatedAt) metaBits.push(escHtml(fmtTimeAgo(item.updatedAt)));

      return `
        <article class="vpage-card" style="${isW ? 'opacity:0.78' : ''}">
          ${mediaHtml}
          <div class="vpage-card-body">
            <div class="vpage-badges">
              <a class="quest-code-pill" href="${escHtml(questHref(item.questId))}" style="text-decoration:none">${escHtml(item.questId)}</a>
              <span class="badge badge-video">${escHtml(item.parsed.provider)}</span>
              <button type="button" class="badge ${isW ? 'badge-guided' : 'badge-note'} v-watch-btn" data-wkey="${escHtml(wk)}" style="cursor:pointer;border:none">${isW ? '✓ Đã xem' : '○ Đánh dấu xem'}</button>
              <span class="badge badge-edited">${escHtml(item.groupTitle)}</span>
            </div>
            <h3 class="vpage-title">${escHtml(item.title)}</h3>
            <p class="vpage-quest-sub">Thuộc nhiệm vụ: <strong>${escHtml(item.questId)}. ${escHtml(item.questTitle)}</strong></p>
            ${metaBits.length ? `<div class="vpage-meta">${metaBits.join(' · ')}</div>` : ''}
            <div class="vpage-actions">
              <a class="btn btn-sm btn-ghost" href="${escHtml(questHref(item.questId))}">Tới nhiệm vụ ${escHtml(item.questId)} →</a>
              <a class="btn btn-sm btn-primary" href="${escHtml(item.parsed.openUrl)}" target="_blank" rel="noopener noreferrer">Mở video gốc ↗</a>
            </div>
          </div>
        </article>`;
    }).join('')}</div>`;
    container.querySelectorAll('.v-watch-btn').forEach(btn => btn.addEventListener('click', () => {
      const s = loadWatched();
      if (s.has(btn.dataset.wkey)) s.delete(btn.dataset.wkey);
      else s.add(btn.dataset.wkey);
      localStorage.setItem('naruto_watched_videos_v1', JSON.stringify([...s]));
      render();
    }));
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    // Preserve ?readonly=1 on navigation links
    if (isReadonly) {
      ['brandHomeLink', 'wikiNavLink'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.href = 'index.html?readonly=1';
      });
      ['backToGuideLink', 'emptyBackLink', 'footerHomeLink'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.href = 'quests.html?readonly=1';
      });
    }

    const searchInput = document.getElementById('videoSearchInput');
    const searchClear = document.getElementById('videoSearchClear');
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value.trim();
      searchClear.hidden = !state.search;
      render();
    });
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      state.search = '';
      searchClear.hidden = true;
      render();
    });

    document.getElementById('vPhaseTabs').addEventListener('click', e => {
      const btn = e.target.closest('[data-phase]');
      if (!btn) return;
      state.phase = btn.dataset.phase;
      document.querySelectorAll('#vPhaseTabs .tab').forEach(t => t.classList.toggle('active', t === btn));
      render();
    });

    document.getElementById('vProviderFilters').addEventListener('click', e => {
      const chip = e.target.closest('[data-provider]');
      if (!chip) return;
      state.provider = chip.dataset.provider;
      document.querySelectorAll('#vProviderFilters .chip').forEach(c => c.classList.toggle('active', c === chip));
      render();
    });

    document.querySelectorAll('.seg-btn[data-vview]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.view = btn.dataset.vview;
        document.querySelectorAll('.seg-btn[data-vview]').forEach(b => b.classList.toggle('active', b === btn));
        render();
      });
    });

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      setTheme(cur === 'dark' ? 'light' : 'dark');
    });

    const fab = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', () => { fab.hidden = window.scrollY < 400; }, { passive: true });
    fab.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ==================== INIT ====================
  const savedTheme = localStorage.getItem(LS_THEME_KEY);
  setTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark');
  loadLocalData();
  bindEvents();
  render();
  initSync();
})();
