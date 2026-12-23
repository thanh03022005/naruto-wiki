(() => {
  'use strict';

  const LS_GUIDES_KEY = 'ninja_quest_guides_v1';
  const LS_DONE_KEY = 'ninja_quest_done_v1';
  const LS_THEME_KEY = 'ninja_quest_theme_v1';
  const LS_BANNER_KEY = 'ninja_quest_banner_dismissed_v1';
  const LS_AUTHOR_KEY = 'ninja_quest_author_v1';
  const LS_FEEDBACK_KEY = 'ninja_quest_feedback_v1';
  const LS_OVERRIDES_KEY = 'ninja_quest_overrides_v1';

  const FB_CATEGORIES = {
    tip: '💡 Đề xuất cách làm',
    reward_bug: '🐛 Sai thưởng / mô tả',
    video_bug: '🎬 Video lỗi',
    feature: '✨ Tính năng web',
    other: '📝 Khác'
  };
  const FB_STATUS_LABELS = {
    open: 'Chờ xem',
    in_progress: 'Đang xử lý',
    done: 'Đã xong'
  };

  const PHASES = window.QUEST_PHASES || [];
  const GROUPS = window.QUEST_GROUPS || [];
  const QUESTS = window.QUESTS || [];
  const BASE_QUESTS = QUESTS.map(q => ({
    ...q,
    rewards: (q.rewards || []).map(r => ({ ...r }))
  }));
  const BASE_GUIDES = window.QUEST_GUIDES || {};
  const Sync = window.GuideSync || null;

  const params = new URLSearchParams(window.location.search);
  const urlReadonly = params.get('readonly') === '1';

  const state = {
    phase: 'all',
    filter: 'all',
    reward: 'all',
    search: '',
    view: 'cards',
    collapsed: new Set(),
    allCollapsed: false,
    readonly: urlReadonly,
    editingId: null,
    editingExpectedVersion: 0,
    pendingConflictLatest: null,
    saving: false,
    uploading: false,
    summaryScope: 'all',
    guides: {},
    dirty: false,
    done: new Set(),
    author: '',
    syncMode: 'local', // 'local' | 'connecting' | 'live' | 'error'
    syncError: '',
    feedback: [],
    feedbackRemoteReady: false,
    feedbackTab: 'send',
    feedbackFilter: 'all',
    overrides: {},
    overridesRemoteReady: false,
    editTab: 'guide'
  };

  // ==================== STORAGE ====================
  function loadState() {
    const savedTheme = localStorage.getItem(LS_THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    state.author = (localStorage.getItem(LS_AUTHOR_KEY) || '').trim();

    try {
      const doneArr = JSON.parse(localStorage.getItem(LS_DONE_KEY) || '[]');
      if (Array.isArray(doneArr)) state.done = new Set(doneArr);
    } catch { /* ignore */ }

    state.guides = cloneGuides(BASE_GUIDES);
    try {
      const raw = localStorage.getItem(LS_GUIDES_KEY);
      if (raw) {
        const local = JSON.parse(raw);
        if (local && typeof local === 'object') {
          state.guides = normalizeGuides(local);
          state.dirty = JSON.stringify(sortObj(state.guides)) !== JSON.stringify(sortObj(normalizeGuides(BASE_GUIDES)));
        }
      }
    } catch { /* ignore */ }
  }

  function persistLocalGuides() {
    localStorage.setItem(LS_GUIDES_KEY, JSON.stringify(state.guides));
    if (state.syncMode === 'live') {
      state.dirty = false;
    } else {
      state.dirty = JSON.stringify(sortObj(state.guides)) !== JSON.stringify(sortObj(normalizeGuides(BASE_GUIDES)));
    }
    updateDirtyIndicator();
  }

  function persistDone() {
    localStorage.setItem(LS_DONE_KEY, JSON.stringify([...state.done]));
  }

  function saveAuthor(name) {
    state.author = String(name || '').trim().slice(0, 40);
    if (state.author) localStorage.setItem(LS_AUTHOR_KEY, state.author);
    else localStorage.removeItem(LS_AUTHOR_KEY);
    updateAuthorUi();
  }

  function cloneGuides(obj) {
    return normalizeGuides(JSON.parse(JSON.stringify(obj || {})));
  }

  function normalizeGuides(obj) {
    const out = {};
    for (const [k, v] of Object.entries(obj || {})) {
      if (!v || typeof v !== 'object') continue;
      const steps = typeof v.steps === 'string' ? v.steps : '';
      const note = typeof v.note === 'string' ? v.note.trim() : '';
      const videos = Array.isArray(v.videos)
        ? v.videos
            .filter(item => item && typeof item.url === 'string' && item.url.trim())
            .map(item => ({
              title: typeof item.title === 'string' ? item.title.trim() : '',
              url: item.url.trim()
            }))
        : [];
      if (steps.trim() || note || videos.length) {
        out[k] = {
          steps,
          note,
          videos,
          updatedBy: typeof v.updatedBy === 'string' && v.updatedBy.trim() ? v.updatedBy.trim() : '',
          version: Number(v.version) || 0,
          updatedAt: v.updatedAt || null
        };
      }
    }
    return out;
  }

  function sortObj(obj) {
    const sorted = {};
    for (const k of Object.keys(obj).sort()) {
      sorted[k] = obj[k];
    }
    return sorted;
  }

  // ==================== HELPERS ====================
  const numFmt = new Intl.NumberFormat('vi-VN');
  const fmtNum = n => numFmt.format(Number(n) || 0);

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

  function fmtTimeAgo(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const diffSec = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diffSec < 60) return 'vừa xong';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)} phút trước`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} giờ trước`;
    return d.toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  }

  function getRewardCategory(reward) {
    const name = reward.name.toLowerCase();
    if (name.includes('kinh nghiệm')) return 'exp';
    if (name.includes('thẻ chiêu mộ') || name.includes('thẻ biến hình') || name.includes('khế ước')) return 'hero';
    if (name.includes('bạc') || name.includes('lễ kim') || name.includes('ngọc bảo') || name.includes('danh vọng') || name.includes('điểm ')) return 'currency';
    if (name.includes('kiếm') || name.includes('huy hiệu') || name.includes('ngọc bội') || name.includes('ngọc bài') || name.includes('ngọc vận mệnh')) return 'equip';
    if (name.includes('cuộn') || name.includes('quyển') || name.includes('thẻ ấn')) return 'scroll';
    return 'material';
  }

  function hasGuideContent(qId) {
    const g = state.guides[qId];
    return !!(g && ((g.steps && g.steps.trim()) || g.note || (g.videos && g.videos.length)));
  }

  function hasVideos(qId) {
    const g = state.guides[qId];
    return !!(g && Array.isArray(g.videos) && g.videos.length > 0);
  }

  function stripTextForSearch(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 3000);
  }

  function updateSyncUi() {
    const pill = document.getElementById('syncStatusBtn');
    const lbl = document.getElementById('syncStatusLabel');
    pill.classList.remove('live', 'local', 'error');
    if (state.syncMode === 'live') {
      pill.classList.add('live');
      lbl.textContent = 'Trực tiếp';
      pill.title = 'Đã kết nối Supabase — mọi người sửa thấy ngay!';
    } else if (state.syncMode === 'connecting') {
      pill.classList.add('local');
      lbl.textContent = 'Đang kết nối...';
    } else if (state.syncMode === 'error') {
      pill.classList.add('error');
      lbl.textContent = 'Lỗi đồng bộ';
      pill.title = state.syncError || 'Không kết nối được Supabase';
    } else {
      pill.classList.add('local');
      lbl.textContent = 'Cục bộ';
      pill.title = 'Chưa cấu hình Supabase — bấm để xem hướng dẫn bật chế độ nhiều người sửa';
    }
    const maxMb = Sync ? Sync.maxVideoMb : 50;
    const maxMbEl = document.getElementById('maxVideoMbLabel');
    if (maxMbEl) maxMbEl.textContent = String(maxMb);
  }

  function updateAuthorUi() {
    const lbl = document.getElementById('editorNameLabel');
    lbl.textContent = state.author || 'Đặt tên';
  }

  // ==================== CLOUD SYNC ====================
  async function initCloudSync() {
    if (!Sync || !Sync.isConfigured()) {
      state.syncMode = 'local';
      updateSyncUi();
      return;
    }
    if (!Sync.hasSdk()) {
      state.syncMode = 'error';
      state.syncError = 'Không tải được thư viện Supabase SDK (kiểm tra kết nối mạng).';
      updateSyncUi();
      return;
    }
    state.syncMode = 'connecting';
    updateSyncUi();
    try {
      const remote = await Sync.fetchAllGuides();
      if (remote) {
        state.guides = remote;
        state.syncMode = 'live';
        state.dirty = false;
        updateSyncUi();
        renderQuests();
      }
      Sync.subscribeRealtime(evt => {
        if (!evt || !evt.questId) return;
        if (evt.type === 'DELETE') {
          if (state.guides[evt.questId]) {
            delete state.guides[evt.questId];
            renderQuests();
            showToast(`Nhiệm vụ ${evt.questId} vừa được xóa hướng dẫn.`);
          }
          return;
        }
        if (evt.entry) {
          const prev = state.guides[evt.questId];
          const isSameVersion = prev && prev.version === evt.entry.version;
          state.guides[evt.questId] = evt.entry;
          renderQuests();
          if (!isSameVersion) {
            if (state.editingId === evt.questId && evt.entry.version > state.editingExpectedVersion) {
              showConflictBanner(evt.entry);
            } else {
              showToast(`${evt.entry.updatedBy} vừa cập nhật ${evt.questId}`);
            }
          }
        }
      });
    } catch (err) {
      console.error('Supabase sync error:', err);
      state.syncMode = 'error';
      state.syncError = err?.message || 'Lỗi kết nối cơ sở dữ liệu.';
      updateSyncUi();
      showToast('Chưa kết nối được Supabase — tạm dùng dữ liệu cục bộ.');
    }

    // Load feedback & quest overrides independently so missing optional tables never break guides sync
    initFeedbackSync();
    initOverridesSync();
  }

  function loadLocalOverrides() {
    try {
      const obj = JSON.parse(localStorage.getItem(LS_OVERRIDES_KEY) || '{}');
      state.overrides = (obj && typeof obj === 'object') ? obj : {};
    } catch {
      state.overrides = {};
    }
    applyAllOverrides();
  }

  function saveLocalOverrides() {
    localStorage.setItem(LS_OVERRIDES_KEY, JSON.stringify(state.overrides));
  }

  function applyAllOverrides() {
    for (let i = 0; i < BASE_QUESTS.length; i++) {
      const base = BASE_QUESTS[i];
      const ov = state.overrides[base.id];
      const target = QUESTS[i];
      target.title = (ov && typeof ov.title === 'string' && ov.title.trim()) ? ov.title.trim() : base.title;
      target.desc = (ov && typeof ov.desc === 'string') ? ov.desc : base.desc;
      target.counter = (ov && typeof ov.counter === 'string') ? ov.counter : base.counter;
      target.edited = (ov && typeof ov.edited === 'boolean') ? ov.edited : base.edited;
      target.rewards = (ov && Array.isArray(ov.rewards))
        ? ov.rewards.map(r => ({ name: String(r.name || '').trim(), id: Number(r.id) || 0, qty: Number(r.qty) || 0 })).filter(r => r.name)
        : base.rewards.map(r => ({ ...r }));
      target.rewardsNote = (ov && typeof ov.rewardsNote === 'string') ? ov.rewardsNote : (base.rewardsNote || '');
    }
    populateRewardSuggestions();
    populateFeedbackQuestOptions();
  }

  function getRewardLookupMap() {
    const map = new Map();
    for (const q of QUESTS) {
      for (const r of (q.rewards || [])) {
        if (r.name && !map.has(r.name)) map.set(r.name, r.id);
      }
    }
    return map;
  }

  function populateRewardSuggestions() {
    const dl = document.getElementById('rewardNameSuggestions');
    if (!dl) return;
    const names = [...getRewardLookupMap().keys()].sort((a, b) => a.localeCompare(b, 'vi'));
    dl.innerHTML = names.map(n => `<option value="${escHtml(n)}"></option>`).join('');
  }

  async function initOverridesSync() {
    if (!Sync || !Sync.isConfigured() || !Sync.hasSdk()) {
      return;
    }
    try {
      const remote = await Sync.fetchOverrides();
      state.overrides = remote || {};
      state.overridesRemoteReady = true;
      applyAllOverrides();
      renderQuests();
      Sync.subscribeOverridesRealtime(evt => {
        if (!evt || !evt.questId) return;
        if (evt.type === 'DELETE') {
          delete state.overrides[evt.questId];
        } else if (evt.entry) {
          state.overrides[evt.questId] = evt.entry;
        }
        applyAllOverrides();
        renderQuests();
        if (evt.entry?.updatedBy) {
          showToast(`${evt.entry.updatedBy} vừa cập nhật tên/quà của ${evt.questId}`);
        }
      });
    } catch (err) {
      console.warn('Overrides table not ready yet:', err?.message || err);
      state.overridesRemoteReady = false;
    }
  }

  async function initFeedbackSync() {
    if (!Sync || !Sync.isConfigured() || !Sync.hasSdk()) {
      loadLocalFeedback();
      updateFeedbackBadge();
      return;
    }
    try {
      const rows = await Sync.fetchFeedback();
      state.feedback = Array.isArray(rows) ? rows : [];
      state.feedbackRemoteReady = true;
      updateFeedbackBadge();
      Sync.subscribeFeedbackRealtime(evt => {
        if (!evt) return;
        if (evt.type === 'INSERT' && evt.row) {
          if (!state.feedback.some(f => String(f.id) === String(evt.row.id))) {
            state.feedback.unshift(evt.row);
            showToast(`Có góp ý mới từ ${evt.row.sender || 'Ẩn danh'}!`);
          }
        } else if (evt.type === 'UPDATE' && evt.row) {
          const idx = state.feedback.findIndex(f => String(f.id) === String(evt.row.id));
          if (idx >= 0) state.feedback[idx] = evt.row;
          else state.feedback.unshift(evt.row);
        } else if (evt.type === 'DELETE' && evt.old?.id != null) {
          state.feedback = state.feedback.filter(f => String(f.id) !== String(evt.old.id));
        }
        updateFeedbackBadge();
        if (!document.getElementById('feedbackModal').hidden && state.feedbackTab === 'list') {
          renderFeedbackList();
        }
      });
    } catch (err) {
      console.warn('Feedback table not ready yet:', err?.message || err);
      state.feedbackRemoteReady = false;
      loadLocalFeedback();
      updateFeedbackBadge();
    }
  }

  function loadLocalFeedback() {
    try {
      const arr = JSON.parse(localStorage.getItem(LS_FEEDBACK_KEY) || '[]');
      state.feedback = Array.isArray(arr) ? arr : [];
    } catch {
      state.feedback = [];
    }
  }

  function saveLocalFeedback() {
    localStorage.setItem(LS_FEEDBACK_KEY, JSON.stringify(state.feedback));
  }

  function updateFeedbackBadge() {
    const openCount = state.feedback.filter(f => f.status === 'open').length;
    const badge = document.getElementById('feedbackOpenBadge');
    badge.textContent = String(openCount);
    badge.hidden = openCount === 0;
    document.getElementById('feedbackTotalCount').textContent = String(state.feedback.length);
  }

  function populateFeedbackQuestOptions() {
    const sel = document.getElementById('fbQuest');
    sel.innerHTML = `<option value="">-- Chung toàn trang web --</option>` +
      QUESTS.map(q => `<option value="${escHtml(q.id)}">${escHtml(q.id)}. ${escHtml(q.title)}</option>`).join('');
  }

  function switchFeedbackTab(tab) {
    state.feedbackTab = tab;
    document.querySelectorAll('#feedbackTabs .tab').forEach(t => t.classList.toggle('active', t.dataset.fbtab === tab));
    document.getElementById('feedbackForm').hidden = tab !== 'send';
    document.getElementById('feedbackListPane').hidden = tab !== 'list';
    if (tab === 'list') renderFeedbackList();
  }

  function openFeedbackModal(preselectQuestId = '', tab = 'send') {
    const notice = document.getElementById('feedbackSetupNotice');
    notice.hidden = !(state.syncMode === 'live' && !state.feedbackRemoteReady);
    document.getElementById('fbQuest').value = preselectQuestId || '';
    document.getElementById('fbSender').value = state.author || '';
    switchFeedbackTab(tab);
    document.getElementById('feedbackModal').hidden = false;
    if (tab === 'send') setTimeout(() => document.getElementById('fbMessage').focus(), 40);
  }

  function renderFeedbackList() {
    const container = document.getElementById('feedbackList');
    const items = state.feedback.filter(f => state.feedbackFilter === 'all' || f.status === state.feedbackFilter);
    if (!items.length) {
      container.innerHTML = `<div class="fb-empty">Chưa có góp ý nào trong mục này.</div>`;
      return;
    }
    container.innerHTML = items.map(f => {
      const catLabel = FB_CATEGORIES[f.category] || FB_CATEGORIES.other;
      const st = FB_STATUS_LABELS[f.status] ? f.status : 'open';
      const stLabel = FB_STATUS_LABELS[st];
      const qBadge = f.quest_id
        ? `<button type="button" class="quest-code-pill fb-quest-link" data-fbjump="${escHtml(f.quest_id)}" title="Nhảy tới nhiệm vụ ${escHtml(f.quest_id)}">${escHtml(f.quest_id)}</button>`
        : `<span class="badge badge-edited">Chung</span>`;
      return `
        <div class="fb-card status-${st}" data-fbid="${escHtml(f.id)}">
          <div class="fb-card-head">
            <div class="fb-badges">
              ${qBadge}
              <span class="badge badge-note">${escHtml(catLabel)}</span>
            </div>
            <span class="fb-status ${st}">${escHtml(stLabel)}</span>
          </div>
          <p class="fb-message">${escHtml(f.message)}</p>
          ${f.reply ? `<div class="fb-reply-box"><strong>Phản hồi:</strong> ${escHtml(f.reply)}</div>` : ''}
          <div class="fb-meta">Gửi bởi <strong>${escHtml(f.sender || 'Ẩn danh')}</strong> · ${escHtml(fmtTimeAgo(f.created_at))}</div>
          ${!state.readonly ? `
            <div class="fb-actions">
              <div class="fb-status-btns">
                <button type="button" class="btn btn-sm ${st === 'open' ? 'btn-primary' : 'btn-ghost'}" data-fbstatus="open" data-id="${escHtml(f.id)}">Chờ xem</button>
                <button type="button" class="btn btn-sm ${st === 'in_progress' ? 'btn-primary' : 'btn-ghost'}" data-fbstatus="in_progress" data-id="${escHtml(f.id)}">Đang xử lý</button>
                <button type="button" class="btn btn-sm ${st === 'done' ? 'btn-primary' : 'btn-ghost'}" data-fbstatus="done" data-id="${escHtml(f.id)}">Đã xong</button>
              </div>
              <div class="btn-row">
                <button type="button" class="btn btn-sm btn-ghost" data-fbreply="${escHtml(f.id)}">Phản hồi</button>
                <button type="button" class="btn btn-sm btn-danger-ghost" data-fbdel="${escHtml(f.id)}">Xóa</button>
              </div>
            </div>` : ''}
        </div>`;
    }).join('');
  }

  // ==================== MARKDOWN-LITE RENDERER ====================
  function renderInline(escapedText) {
    let t = escapedText;
    const codes = [];
    t = t.replace(/`([^`]+)`/g, (_, c) => {
      codes.push(`<code>${c}</code>`);
      return `\u0000C${codes.length - 1}\u0000`;
    });
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => {
      const cleaned = safeUrl(url.replace(/&amp;/g, '&'));
      if (!cleaned) return label;
      return `<a href="${escHtml(cleaned)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
    });
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    t = t.replace(/\u0000C(\d+)\u0000/g, (_, idx) => codes[Number(idx)]);
    return t;
  }

  function renderMarkdown(raw) {
    if (!raw || !raw.trim()) return '';
    const lines = raw.replace(/\r\n/g, '\n').split('\n');
    const html = [];
    let listType = null;
    let quoteBuf = [];

    const closeList = () => {
      if (listType) { html.push(`</${listType}>`); listType = null; }
    };
    const closeQuote = () => {
      if (quoteBuf.length) {
        html.push(`<blockquote>${quoteBuf.map(l => renderInline(escHtml(l))).join('<br>')}</blockquote>`);
        quoteBuf = [];
      }
    };

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) { closeList(); closeQuote(); continue; }
      if (/^>\s?/.test(trimmed)) {
        closeList();
        quoteBuf.push(trimmed.replace(/^>\s?/, ''));
        continue;
      } else {
        closeQuote();
      }
      const hMatch = trimmed.match(/^#{1,4}\s+(.+)$/);
      if (hMatch) { closeList(); html.push(`<h4>${renderInline(escHtml(hMatch[1]))}</h4>`); continue; }
      const olMatch = trimmed.match(/^\d+[.)]\s+(.+)$/);
      if (olMatch) {
        if (listType !== 'ol') { closeList(); html.push('<ol>'); listType = 'ol'; }
        html.push(`<li>${renderInline(escHtml(olMatch[1]))}</li>`);
        continue;
      }
      const ulMatch = trimmed.match(/^[-*•]\s+(.+)$/);
      if (ulMatch) {
        if (listType !== 'ul') { closeList(); html.push('<ul>'); listType = 'ul'; }
        html.push(`<li>${renderInline(escHtml(ulMatch[1]))}</li>`);
        continue;
      }
      closeList();
      html.push(`<p>${renderInline(escHtml(trimmed))}</p>`);
    }
    closeList();
    closeQuote();
    return html.join('');
  }

  // ==================== VIDEO EMBED PARSER ====================
  function parseVideo(rawUrl) {
    const url = safeUrl(rawUrl);
    if (!url) return { type: 'invalid', url: rawUrl };

    const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (ytMatch) {
      return {
        type: 'iframe',
        provider: 'YouTube',
        embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
        openUrl: url
      };
    }

    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
      return {
        type: 'iframe',
        provider: 'Vimeo',
        embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
        openUrl: url
      };
    }

    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
    if (driveMatch) {
      return {
        type: 'iframe',
        provider: 'Google Drive',
        embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
        openUrl: url
      };
    }

    if (/\.(mp4|webm|ogg|mov)(\?.*|#.*)?$/i.test(url)) {
      const isCloud = /supabase\.co\/storage/i.test(url);
      return {
        type: 'video',
        provider: isCloud ? 'MP4 Upload' : (/^https?:/i.test(url) ? 'Video trực tiếp' : 'Video nội bộ'),
        src: url,
        openUrl: url
      };
    }

    let provider = 'Liên kết ngoài';
    if (/tiktok\.com/i.test(url)) provider = 'TikTok';
    else if (/facebook\.com|fb\.watch/i.test(url)) provider = 'Facebook';
    else if (/streamable\.com/i.test(url)) provider = 'Streamable';
    return { type: 'link', provider, openUrl: url };
  }

  function renderVideosHtml(videos) {
    if (!videos || !videos.length) return '';
    return `<div class="video-list">${videos.map((v, i) => {
      const parsed = parseVideo(v.url);
      if (parsed.type === 'invalid') return '';
      const label = v.title || `Video hướng dẫn #${i + 1}`;
      if (parsed.type === 'iframe') {
        return `
          <div class="video-card">
            <div class="video-card-head">
              <span class="video-card-title">🎬 ${escHtml(label)} <span class="badge badge-video">${escHtml(parsed.provider)}</span></span>
              <a href="${escHtml(parsed.openUrl)}" target="_blank" rel="noopener noreferrer">Mở tab mới ↗</a>
            </div>
            <div class="video-frame">
              <iframe src="${escHtml(parsed.embedUrl)}" title="${escHtml(label)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
          </div>`;
      }
      if (parsed.type === 'video') {
        return `
          <div class="video-card">
            <div class="video-card-head">
              <span class="video-card-title">🎬 ${escHtml(label)} <span class="badge badge-video">${escHtml(parsed.provider)}</span></span>
              <a href="${escHtml(parsed.openUrl)}" target="_blank" rel="noopener noreferrer">Tải / mở ↗</a>
            </div>
            <div class="video-frame">
              <video controls preload="metadata" src="${escHtml(parsed.src)}"></video>
            </div>
          </div>`;
      }
      return `
        <div class="video-card">
          <div class="video-external">
            <div style="min-width:0">
              <div class="video-card-title">🎬 ${escHtml(label)} <span class="badge badge-video">${escHtml(parsed.provider)}</span></div>
              <div class="video-external-url">${escHtml(parsed.openUrl)}</div>
            </div>
            <a class="btn btn-sm btn-primary" href="${escHtml(parsed.openUrl)}" target="_blank" rel="noopener noreferrer">Xem video ↗</a>
          </div>
        </div>`;
    }).join('')}</div>`;
  }

  // ==================== FILTERING ====================
  function matchesFilters(q) {
    if (state.phase !== 'all' && q.phaseId !== state.phase) return false;
    const guided = hasGuideContent(q.id);
    const video = hasVideos(q.id);
    const done = state.done.has(q.id);
    if (state.filter === 'guided' && !guided) return false;
    if (state.filter === 'empty' && guided) return false;
    if (state.filter === 'video' && !video) return false;
    if (state.filter === 'done' && !done) return false;
    if (state.filter === 'undone' && done) return false;
    if (state.reward && state.reward !== 'all') {
      const hasReward = (q.rewards || []).some(r => r.name === state.reward);
      if (!hasReward) return false;
    }

    if (state.search) {
      const g = state.guides[q.id] || {};
      const hay = stripTextForSearch([
        q.id, q.title, q.desc, q.counter,
        q.rewards.map(r => `${r.name} #${r.id}`).join(' '),
        q.rewardsNote || '',
        g.steps || '', g.note || '', g.updatedBy || ''
      ].join(' '));
      const needle = stripTextForSearch(state.search);
      return needle.split(/\s+/).every(tok => hay.includes(tok));
    }
    return true;
  }

  // ==================== RENDERING ====================
  function updateStatsAndNav() {
    const total = QUESTS.length;
    const guidedCount = QUESTS.filter(q => hasGuideContent(q.id)).length;
    const videoCount = QUESTS.filter(q => hasVideos(q.id)).length;
    const doneCount = QUESTS.filter(q => state.done.has(q.id)).length;
    const guidePct = total ? Math.round((guidedCount / total) * 100) : 0;
    const donePct = total ? Math.round((doneCount / total) * 100) : 0;

    document.getElementById('statTotal').textContent = total;
    document.getElementById('statGuided').textContent = guidedCount;
    document.getElementById('statVideos').textContent = videoCount;
    document.getElementById('guidePercent').textContent = `${guidePct}%`;
    document.getElementById('guideProgressFill').style.width = `${guidePct}%`;
    document.getElementById('doneCount').textContent = `${doneCount}/${total} (${donePct}%)`;
    document.getElementById('doneProgressFill').style.width = `${donePct}%`;
    const resetDoneBtn = document.getElementById('resetDoneBtn');
    if (resetDoneBtn) resetDoneBtn.disabled = doneCount === 0;

    document.getElementById('countAll').textContent = total;
    document.getElementById('countP1').textContent = QUESTS.filter(q => q.phaseId === 'p1').length;
    document.getElementById('countP2').textContent = QUESTS.filter(q => q.phaseId === 'p2').length;
    const countP3El = document.getElementById('countP3');
    if (countP3El) countP3El.textContent = QUESTS.filter(q => q.phaseId === 'p3').length;

    const dismissed = localStorage.getItem(LS_BANNER_KEY) === '1';
    const banner = document.getElementById('introBanner');
    banner.hidden = state.readonly || dismissed || guidedCount > 0;

    const navEl = document.getElementById('groupNav');
    navEl.innerHTML = PHASES.map(phase => {
      const pGroups = GROUPS.filter(g => g.phaseId === phase.id);
      return `
        <div class="nav-phase-title">${escHtml(phase.shortName)}</div>
        ${pGroups.map(g => {
          const gQuests = QUESTS.filter(q => q.groupId === g.id);
          const gGuided = gQuests.filter(q => hasGuideContent(q.id)).length;
          return `
            <button type="button" class="nav-link" data-jump="${escHtml(g.id)}">
              <span>${escHtml(g.shortTitle)}</span>
              <span class="nav-meta" title="${gGuided}/${gQuests.length} nhiệm vụ đã có hướng dẫn">${gGuided}/${gQuests.length}</span>
            </button>`;
        }).join('')}
      `;
    }).join('');

    updateDirtyIndicator();
  }

  function updateDirtyIndicator() {
    document.getElementById('unsavedDot').hidden = !state.dirty || state.syncMode === 'live';
  }

  function renderRewards(q) {
    if (!q.rewards || !q.rewards.length) {
      return `<div class="reward-formula">(${escHtml(q.rewardsNote || 'chưa cập nhật')})</div>`;
    }
    return `<div class="rewards-grid">${q.rewards.map(r => {
      const cat = getRewardCategory(r);
      return `
        <span class="reward-chip cat-${cat}" title="${escHtml(r.name)} (#${r.id})">
          <span class="reward-dot" aria-hidden="true"></span>
          <span class="reward-name">${escHtml(r.name)}</span>
          <span class="reward-id">#${r.id}</span>
          <span class="reward-qty">× ${fmtNum(r.qty)}</span>
        </span>`;
    }).join('')}</div>`;
  }

  function renderCard(q) {
    const g = state.guides[q.id];
    const hasSteps = !!(g && g.steps && g.steps.trim());
    const hasVid = !!(g && g.videos && g.videos.length);
    const hasNote = !!(g && g.note);
    const isDone = state.done.has(q.id);
    const isCollapsed = state.collapsed.has(q.id);

    const badges = [];
    if (q.milestone) badges.push(`<span class="badge badge-milestone">Mốc chương</span>`);
    if (q.edited) badges.push(`<span class="badge badge-edited">đã sửa</span>`);
    if (hasNote) badges.push(`<span class="badge badge-note">${escHtml(g.note)}</span>`);
    if (hasSteps) badges.push(`<span class="badge badge-guided">Có HD</span>`);
    if (hasVid) badges.push(`<span class="badge badge-video">🎬 ${g.videos.length}</span>`);

    let metaHtml = '';
    if (g && (g.updatedBy || g.updatedAt || state.syncMode === 'live')) {
      const bits = [];
      if (g.updatedBy) bits.push(`Cập nhật bởi <strong>${escHtml(g.updatedBy)}</strong>`);
      if (g.updatedAt) bits.push(escHtml(fmtTimeAgo(g.updatedAt)));
      if (g.version) bits.push(`v${g.version}`);
      metaHtml = `
        <div class="guide-meta">
          <span>${bits.join(' · ') || 'Chưa có thông tin cập nhật'}</span>
          ${state.syncMode === 'live' ? `<button type="button" class="link-btn" data-history="${escHtml(q.id)}">Xem lịch sử</button>` : ''}
        </div>`;
    }

    let guideHtml = '';
    if (hasSteps || hasVid) {
      guideHtml = `
        <div class="guide-box">
          <div class="section-label">
            <span>Hướng dẫn cách làm</span>
            ${hasVid ? `<span>${g.videos.length} video</span>` : ''}
          </div>
          ${hasSteps ? `<div class="guide-prose">${renderMarkdown(g.steps)}</div>` : `<p class="quest-desc" style="font-style:italic;color:var(--text-3)">Chưa ghi chữ hướng dẫn — xem video bên dưới.</p>`}
          ${hasVid ? renderVideosHtml(g.videos) : ''}
          ${metaHtml}
        </div>`;
    } else {
      guideHtml = `
        <div class="guide-box is-empty">
          <span>Chưa có hướng dẫn cách làm${state.readonly ? '.' : ' — bấm để viết hoặc upload MP4.'}</span>
          <button type="button" class="btn btn-sm btn-ghost edit-only" data-edit="${escHtml(q.id)}">+ Viết cách làm</button>
        </div>`;
    }

    return `
      <article class="quest-card ${q.milestone ? 'milestone' : ''} ${isDone ? 'is-done' : ''} ${isCollapsed ? 'collapsed' : ''}" id="quest-${escHtml(q.id)}" data-qid="${escHtml(q.id)}">
        <div class="card-head">
          <div class="card-title-group">
            <button type="button" class="done-check" data-done="${escHtml(q.id)}" aria-label="Đánh dấu hoàn thành ${escHtml(q.id)}" title="Đánh dấu đã làm (lưu cá nhân)">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </button>
            <div class="card-title-text">
              <div class="card-title-line">
                <span class="quest-code-pill">${escHtml(q.id)}</span>
                <h4 class="quest-title">${escHtml(q.title)}</h4>
                ${badges.join('')}
              </div>
              <div class="compact-preview">${escHtml(q.desc)}</div>
            </div>
          </div>
          <div class="card-actions">
            <button type="button" class="card-fb-btn" data-fbopen="${escHtml(q.id)}" title="Góp ý / báo lỗi nhiệm vụ ${escHtml(q.id)}" aria-label="Góp ý nhiệm vụ ${escHtml(q.id)}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </button>
            <button type="button" class="card-edit-btn edit-only" data-edit="${escHtml(q.id)}" title="Viết hoặc sửa cách làm &amp; video">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>
              <span>${hasGuideContent(q.id) ? 'Sửa HD' : 'Thêm HD'}</span>
            </button>
            <button type="button" class="card-toggle-btn" data-toggle="${escHtml(q.id)}" aria-label="Thu gọn / mở rộng">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </button>
          </div>
        </div>
        <div class="card-body">
          <p class="quest-desc">${escHtml(q.desc)}</p>
          <div>
            <span class="counter-pill"><strong>Đếm:</strong> <code>${escHtml(q.counter)}</code></span>
          </div>
          <div>
            <div class="section-label">
              <span>Phần thưởng</span>
              <button type="button" class="link-btn edit-only" data-editmeta="${escHtml(q.id)}">Sửa tên &amp; quà</button>
            </div>
            ${renderRewards(q)}
          </div>
          ${guideHtml}
        </div>
      </article>`;
  }

  function renderQuests() {
    const container = document.getElementById('questContainer');
    const emptyEl = document.getElementById('emptyState');
    const filtered = QUESTS.filter(matchesFilters);

    if (!filtered.length) {
      container.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;

    const parts = [];
    for (const phase of PHASES) {
      const pGroups = GROUPS.filter(g => g.phaseId === phase.id);
      const pQuests = filtered.filter(q => q.phaseId === phase.id);
      if (!pQuests.length) continue;

      parts.push(`
        <div class="phase-banner" id="phase-${escHtml(phase.id)}">
          <h2>${escHtml(phase.name)}</h2>
          <p>${escHtml(phase.description)}</p>
        </div>
      `);

      for (const group of pGroups) {
        const gQuests = pQuests.filter(q => q.groupId === group.id);
        if (!gQuests.length) continue;
        const gGuided = gQuests.filter(q => hasGuideContent(q.id)).length;
        const gDone = gQuests.filter(q => state.done.has(q.id)).length;
        parts.push(`
          <section class="group-section" id="group-${escHtml(group.id)}" data-group="${escHtml(group.id)}">
            <div class="group-header">
              <div class="group-header-left">
                <h3>${escHtml(group.title)}</h3>
                <span class="schedule-pill">${escHtml(group.schedule)}</span>
              </div>
              <span class="group-progress">${gQuests.length} nhiệm vụ · ${gGuided} có HD · ${gDone} xong</span>
            </div>
            <div class="quest-grid ${state.view === 'compact' ? 'compact' : ''}">
              ${gQuests.map(renderCard).join('')}
            </div>
          </section>
        `);
      }
    }

    container.innerHTML = parts.join('');
    updateStatsAndNav();
    if (window.__attachGroupObserver) window.__attachGroupObserver();
  }

  // ==================== EDIT MODAL ====================
  function switchEditTab(tab) {
    state.editTab = tab;
    document.querySelectorAll('#editModalTabs .tab').forEach(t => t.classList.toggle('active', t.dataset.edittab === tab));
    document.getElementById('editGuidePane').hidden = tab !== 'guide';
    document.getElementById('editMetaPane').hidden = tab !== 'meta';
    document.getElementById('clearGuideBtn').hidden = (tab !== 'guide') || !hasGuideContent(state.editingId);
    const saveBtn = document.getElementById('saveGuideBtn');
    if (tab === 'meta') {
      saveBtn.textContent = state.overridesRemoteReady ? 'Lưu tên & quà' : 'Lưu tên & quà (cục bộ)';
    } else {
      saveBtn.textContent = state.syncMode === 'live' ? 'Lưu & Đồng bộ' : 'Lưu hướng dẫn';
    }
  }

  function appendRewardRow(name = '', id = '', qty = '') {
    const list = document.getElementById('rewardEditorList');
    const row = document.createElement('div');
    row.className = 'reward-editor-row';
    row.innerHTML = `
      <input type="text" class="rw-name" list="rewardNameSuggestions" placeholder="Tên vật phẩm (VD: Bạc, Lễ Kim...)" value="${escHtml(name)}" />
      <input type="number" class="rw-id" placeholder="Mã #ID" value="${id !== '' && id != null ? escHtml(id) : ''}" min="0" step="1" />
      <input type="number" class="rw-qty" placeholder="Số lượng" value="${qty !== '' && qty != null ? escHtml(qty) : ''}" min="0" step="1" />
      <button type="button" class="btn btn-sm btn-danger-ghost rw-remove" title="Xóa vật phẩm">Xóa</button>
    `;
    const nameInput = row.querySelector('.rw-name');
    const idInput = row.querySelector('.rw-id');
    nameInput.addEventListener('change', () => {
      if (!idInput.value.trim()) {
        const lookup = getRewardLookupMap();
        if (lookup.has(nameInput.value.trim())) {
          idInput.value = String(lookup.get(nameInput.value.trim()));
        }
      }
    });
    row.querySelector('.rw-remove').addEventListener('click', () => row.remove());
    list.appendChild(row);
  }

  function openEditModal(qId, initialTab = 'guide') {
    const q = QUESTS.find(item => item.id === qId);
    if (!q) return;
    state.editingId = qId;
    state.pendingConflictLatest = null;
    const g = state.guides[qId] || { steps: '', note: '', videos: [], version: 0 };
    state.editingExpectedVersion = Number(g.version) || 0;

    document.getElementById('editConflictBanner').hidden = true;
    document.getElementById('uploadErrorMsg').hidden = true;
    document.getElementById('uploadProgressWrap').hidden = true;
    document.getElementById('editModalCode').textContent = q.id;
    document.getElementById('editModalTitle').textContent = q.title;
    document.getElementById('editQuestRef').innerHTML = `<strong>Yêu cầu:</strong> ${escHtml(q.desc)} &nbsp;·&nbsp; <strong>Đếm:</strong> <code>${escHtml(q.counter)}</code>`;
    document.getElementById('editNote').value = g.note || '';
    document.getElementById('editAuthor').value = state.author || '';
    document.getElementById('editSteps').value = g.steps || '';
    updateEditPreview();

    const vidList = document.getElementById('videoEditorList');
    vidList.innerHTML = '';
    (g.videos || []).forEach(v => appendVideoRow(v.title, v.url));

    // Populate Tab 2: Title & Rewards
    document.getElementById('overrideSetupNotice').hidden = !(state.syncMode === 'live' && !state.overridesRemoteReady);
    document.getElementById('metaTitle').value = q.title || '';
    document.getElementById('metaCounter').value = q.counter || '';
    document.getElementById('metaDesc').value = q.desc || '';
    document.getElementById('metaEditedFlag').checked = !!q.edited;
    document.getElementById('metaRewardsNote').value = q.rewardsNote || '';
    const rwList = document.getElementById('rewardEditorList');
    rwList.innerHTML = '';
    (q.rewards || []).forEach(r => appendRewardRow(r.name, r.id, r.qty));
    document.getElementById('resetMetaBtn').hidden = !state.overrides[qId];

    document.getElementById('saveGuideBtn').disabled = false;
    switchEditTab(initialTab);
    document.getElementById('editModal').hidden = false;
    if (initialTab === 'guide') {
      setTimeout(() => document.getElementById('editSteps').focus(), 40);
    } else {
      setTimeout(() => document.getElementById('metaTitle').focus(), 40);
    }
  }

  async function saveQuestMeta() {
    const qId = state.editingId;
    if (!qId || state.saving) return;
    const title = document.getElementById('metaTitle').value.trim();
    if (!title) {
      showToast('Tên nhiệm vụ không được để trống.');
      document.getElementById('metaTitle').focus();
      return;
    }
    const counter = document.getElementById('metaCounter').value.trim();
    const desc = document.getElementById('metaDesc').value.trim();
    const edited = document.getElementById('metaEditedFlag').checked;
    const rewardsNote = document.getElementById('metaRewardsNote').value.trim();
    const rewards = [];
    document.querySelectorAll('#rewardEditorList .reward-editor-row').forEach(row => {
      const name = row.querySelector('.rw-name').value.trim();
      const id = Number(row.querySelector('.rw-id').value) || 0;
      const qty = Number(row.querySelector('.rw-qty').value) || 0;
      if (name) rewards.push({ name, id, qty });
    });

    const authorInput = document.getElementById('editAuthor').value.trim();
    saveAuthor(authorInput);
    const updatedBy = authorInput || 'Ẩn danh';

    const payload = { title, desc, counter, edited, rewards, rewardsNote, updatedBy };
    const saveBtn = document.getElementById('saveGuideBtn');
    const oldText = saveBtn.textContent;
    state.saving = true;
    saveBtn.disabled = true;
    saveBtn.textContent = 'Đang lưu...';
    try {
      if (state.overridesRemoteReady && Sync) {
        const saved = await Sync.saveOverride(qId, payload);
        state.overrides[qId] = saved;
        showToast(`Đã cập nhật & đồng bộ tên/quà của ${qId} cho cả team!`);
      } else {
        state.overrides[qId] = { ...payload, updatedAt: new Date().toISOString() };
        saveLocalOverrides();
        showToast(`Đã lưu tên & quà cục bộ cho ${qId}`);
      }
      applyAllOverrides();
      closeModal('editModal');
      renderQuests();
    } catch (err) {
      showToast(`Lỗi lưu tên & quà: ${err?.message || 'kiểm tra mạng'}`);
    } finally {
      state.saving = false;
      saveBtn.disabled = false;
      saveBtn.textContent = oldText;
    }
  }

  async function resetQuestMeta() {
    const qId = state.editingId;
    if (!qId) return;
    if (!confirm(`Khôi phục tên, mô tả và phần thưởng của ${qId} về dữ liệu gốc?`)) return;
    try {
      if (state.overridesRemoteReady && Sync) {
        await Sync.deleteOverride(qId);
      }
      delete state.overrides[qId];
      if (!state.overridesRemoteReady) saveLocalOverrides();
      applyAllOverrides();
      closeModal('editModal');
      renderQuests();
      showToast(`Đã khôi phục gốc cho ${qId}`);
    } catch (err) {
      showToast(`Lỗi khôi phục: ${err?.message || ''}`);
    }
  }

  function showConflictBanner(latest) {
    state.pendingConflictLatest = latest;
    const banner = document.getElementById('editConflictBanner');
    document.getElementById('editConflictDetail').textContent =
      `Bản v${latest.version} do ${latest.updatedBy || 'ai đó'} lưu (${fmtTimeAgo(latest.updatedAt)}).`;
    banner.hidden = false;
  }

  function appendVideoRow(title = '', url = '') {
    const list = document.getElementById('videoEditorList');
    const row = document.createElement('div');
    row.className = 'video-editor-row';
    row.innerHTML = `
      <input type="text" class="vid-title" placeholder="Tiêu đề (VD: Cách vượt nhanh)" value="${escHtml(title)}" />
      <input type="text" class="vid-url" placeholder="Link YouTube, Drive hoặc URL MP4" value="${escHtml(url)}" />
      <button type="button" class="btn btn-sm btn-danger-ghost vid-remove" title="Xóa video">Xóa</button>
    `;
    row.querySelector('.vid-remove').addEventListener('click', () => row.remove());
    list.appendChild(row);
  }

  function updateEditPreview() {
    const raw = document.getElementById('editSteps').value;
    const prev = document.getElementById('editStepsPreview');
    prev.innerHTML = raw.trim()
      ? renderMarkdown(raw)
      : `<p style="color:var(--text-3);font-style:italic">Nội dung xem trước sẽ hiện ở đây...</p>`;
  }

  async function handleVideoUpload(file) {
    if (!file || state.uploading) return;
    const errEl = document.getElementById('uploadErrorMsg');
    const progWrap = document.getElementById('uploadProgressWrap');
    const progFill = document.getElementById('uploadProgressFill');
    const progText = document.getElementById('uploadProgressText');
    errEl.hidden = true;

    if (!Sync || !Sync.isConfigured()) {
      errEl.textContent = 'Đang ở chế độ cục bộ chưa kết nối Supabase Storage. Để upload MP4 trực tiếp cho cả team, hãy cấu hình config.js theo DEPLOY.md (miễn phí). Hiện tại bạn vẫn có thể dán link YouTube/Drive hoặc đường dẫn videos/tenfile.mp4.';
      errEl.hidden = false;
      return;
    }

    state.uploading = true;
    progWrap.hidden = false;
    progFill.style.width = '0%';
    progText.textContent = '0%';
    document.getElementById('saveGuideBtn').disabled = true;

    try {
      const result = await Sync.uploadVideoFile(file, state.editingId, pct => {
        progFill.style.width = `${pct}%`;
        progText.textContent = `${pct}%`;
      });
      const defaultTitle = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      appendVideoRow(defaultTitle, result.url);
      showToast(`Đã upload "${file.name}" xong! Nhớ bấm Lưu để gắn vào nhiệm vụ.`);
      setTimeout(() => { progWrap.hidden = true; }, 1200);
    } catch (err) {
      errEl.textContent = err?.message || 'Upload video thất bại.';
      errEl.hidden = false;
      progWrap.hidden = true;
    } finally {
      state.uploading = false;
      document.getElementById('saveGuideBtn').disabled = false;
    }
  }

  async function saveEditModal(force = false) {
    if (state.saving || state.uploading) return;
    const qId = state.editingId;
    if (!qId) return;

    const note = document.getElementById('editNote').value.trim();
    const authorInput = document.getElementById('editAuthor').value.trim();
    saveAuthor(authorInput);
    const updatedBy = authorInput || 'Ẩn danh';
    const steps = document.getElementById('editSteps').value;
    const videos = [];
    document.querySelectorAll('#videoEditorList .video-editor-row').forEach(row => {
      const title = row.querySelector('.vid-title').value.trim();
      const url = row.querySelector('.vid-url').value.trim();
      if (url) videos.push({ title, url });
    });

    const hasContent = !!(steps.trim() || note || videos.length);

    // Live Supabase mode
    if (state.syncMode === 'live' && Sync) {
      state.saving = true;
      const saveBtn = document.getElementById('saveGuideBtn');
      const oldText = saveBtn.textContent;
      saveBtn.disabled = true;
      saveBtn.textContent = 'Đang lưu...';
      try {
        if (!hasContent) {
          await Sync.deleteGuide(qId, updatedBy);
          delete state.guides[qId];
          closeModal('editModal');
          renderQuests();
          showToast(`Đã xóa hướng dẫn ${qId} (đã sao lưu lịch sử).`);
        } else {
          const res = await Sync.saveGuide(
            qId,
            { steps, note, videos, updatedBy },
            state.editingExpectedVersion,
            force
          );
          if (res.conflict) {
            showConflictBanner(res.latest);
            showToast('Có bản mới hơn trên máy chủ — hãy chọn cách xử lý.');
          } else {
            state.guides[qId] = res.entry;
            closeModal('editModal');
            renderQuests();
            showToast(`Đã lưu & đồng bộ ${qId} cho cả team!`);
          }
        }
      } catch (err) {
        console.error(err);
        showToast(`Lỗi lưu dữ liệu: ${err?.message || 'kiểm tra mạng'}`);
      } finally {
        state.saving = false;
        saveBtn.disabled = false;
        saveBtn.textContent = oldText;
      }
      return;
    }

    // Local mode fallback
    if (hasContent) {
      const prevVer = state.guides[qId]?.version || 0;
      state.guides[qId] = {
        steps,
        note,
        videos,
        updatedBy,
        version: prevVer + 1,
        updatedAt: new Date().toISOString()
      };
    } else {
      delete state.guides[qId];
    }
    persistLocalGuides();
    closeModal('editModal');
    renderQuests();
    showToast(`Đã lưu cục bộ cho ${qId}`);
  }

  async function clearCurrentGuide() {
    const qId = state.editingId;
    if (!qId) return;
    if (!confirm(`Xóa toàn bộ nội dung hướng dẫn và video của nhiệm vụ ${qId}?`)) return;

    if (state.syncMode === 'live' && Sync) {
      try {
        await Sync.deleteGuide(qId, state.author || 'Ẩn danh');
        delete state.guides[qId];
        closeModal('editModal');
        renderQuests();
        showToast(`Đã xóa hướng dẫn ${qId} (bản cũ vẫn giữ trong Lịch sử).`);
      } catch (err) {
        showToast(`Lỗi xóa: ${err?.message || 'không xác định'}`);
      }
      return;
    }

    delete state.guides[qId];
    persistLocalGuides();
    closeModal('editModal');
    renderQuests();
    showToast(`Đã xóa hướng dẫn ${qId}`);
  }

  function applyMdTool(action) {
    const ta = document.getElementById('editSteps');
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const sel = ta.value.slice(start, end);
    let insert = sel;
    switch (action) {
      case 'bold': insert = `**${sel || 'chữ đậm'}**`; break;
      case 'italic': insert = `*${sel || 'chữ nghiêng'}*`; break;
      case 'code': insert = `\`${sel || 'Tên nút'}\``; break;
      case 'ol': insert = sel ? sel.split('\n').map((l, i) => `${i + 1}. ${l}`).join('\n') : '1. Bước 1\n2. Bước 2'; break;
      case 'ul': insert = sel ? sel.split('\n').map(l => `- ${l}`).join('\n') : '- Ý thứ nhất\n- Ý thứ hai'; break;
      case 'quote': insert = `> ${sel || 'Mẹo: ...'}`; break;
      case 'link': insert = `[${sel || 'tên liên kết'}](https://)`; break;
    }
    ta.setRangeText(insert, start, end, 'end');
    ta.focus();
    updateEditPreview();
  }

  // ==================== HISTORY MODAL ====================
  async function openHistoryModal(qId) {
    const q = QUESTS.find(x => x.id === qId);
    document.getElementById('historyModalCode').textContent = qId;
    document.getElementById('historyModalTitle').textContent = `Lịch sử · ${q ? q.title : qId}`;
    const body = document.getElementById('historyModalBody');
    body.innerHTML = `<p class="quest-desc">Đang tải lịch sử phiên bản...</p>`;
    document.getElementById('historyModal').hidden = false;

    try {
      const items = await Sync.fetchHistory(qId);
      if (!items.length) {
        body.innerHTML = `<p class="quest-desc">Chưa có lịch sử chỉnh sửa nào cho nhiệm vụ này.</p>`;
        return;
      }
      body.innerHTML = `<div class="history-list">${items.map((item, idx) => `
        <div class="history-item">
          <div class="history-item-head">
            <span><strong>v${item.version}</strong> · ${escHtml(item.updated_by || 'Ẩn danh')} · ${escHtml(fmtTimeAgo(item.created_at))}</span>
            ${!state.readonly ? `<button type="button" class="btn btn-sm btn-ghost" data-restore-idx="${idx}">Khôi phục bản này</button>` : ''}
          </div>
          <div class="history-item-body">
            ${item.note ? `<p><span class="badge badge-note">${escHtml(item.note)}</span></p>` : ''}
            <div class="guide-prose">${item.steps ? renderMarkdown(item.steps) : '<em>(Trống chữ)</em>'}</div>
            ${Array.isArray(item.videos) && item.videos.length ? `<p class="field-hint" style="margin-top:6px">🎬 ${item.videos.length} video đính kèm</p>` : ''}
          </div>
        </div>`).join('')}</div>`;

      body.querySelectorAll('[data-restore-idx]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const item = items[Number(btn.dataset.restoreIdx)];
          if (!item || !confirm(`Khôi phục ${qId} về phiên bản v${item.version}?`)) return;
          try {
            const res = await Sync.saveGuide(qId, {
              steps: item.steps || '',
              note: item.note || '',
              videos: Array.isArray(item.videos) ? item.videos : [],
              updatedBy: `${state.author || 'Ẩn danh'} (khôi phục v${item.version})`
            }, 0, true);
            state.guides[qId] = res.entry;
            closeModal('historyModal');
            renderQuests();
            showToast(`Đã khôi phục ${qId} từ v${item.version}`);
          } catch (err) {
            showToast(`Lỗi khôi phục: ${err?.message || ''}`);
          }
        });
      });
    } catch (err) {
      body.innerHTML = `<p class="upload-error">Không tải được lịch sử: ${escHtml(err?.message || '')}</p>`;
    }
  }

  // ==================== SYNC INFO MODAL ====================
  function openSyncModal() {
    const body = document.getElementById('syncModalBody');
    if (state.syncMode === 'live') {
      body.innerHTML = `
        <div class="sync-info-card live">
          <h3>Đã kết nối đồng bộ trực tiếp (Supabase)</h3>
          <p>Mọi người mở link này đều <b>thấy chung dữ liệu</b>, sửa xong là các máy khác tự cập nhật ngay. Upload video <code>.mp4</code> lưu trực tiếp vào bucket <code>${escHtml(Sync.bucket)}</code> (tối đa ${Sync.maxVideoMb} MB/file).</p>
        </div>
        <div class="export-card">
          <h3>Tên hiển thị của bạn</h3>
          <p>Tên này sẽ gắn vào mỗi lần bạn sửa bài để team dễ theo dõi ai làm nhiệm vụ nào.</p>
          <div class="btn-row">
            <input type="text" id="syncAuthorInput" value="${escHtml(state.author)}" placeholder="Nhập tên của bạn..." style="flex:1;min-width:160px;background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:7px 10px" />
            <button type="button" class="btn btn-primary" id="syncSaveAuthorBtn">Lưu tên</button>
          </div>
        </div>
        <div class="export-card">
          <h3>Link chỉ xem (dành cho người chơi)</h3>
          <p>Thêm <code>?readonly=1</code> vào cuối URL để ẩn toàn bộ nút chỉnh sửa.</p>
        </div>`;
      body.querySelector('#syncSaveAuthorBtn').addEventListener('click', () => {
        saveAuthor(body.querySelector('#syncAuthorInput').value);
        showToast(state.author ? `Đã đặt tên hiển thị: ${state.author}` : 'Đã xóa tên hiển thị');
        closeModal('syncModal');
      });
    } else {
      body.innerHTML = `
        <div class="sync-info-card local">
          <h3>${state.syncMode === 'error' ? 'Chưa kết nối được máy chủ Supabase' : 'Đang chạy ở chế độ cục bộ (1 máy)'}</h3>
          <p>${state.syncMode === 'error' ? escHtml(state.syncError) : 'Bạn chưa điền cấu hình Supabase trong file <code>config.js</code>, nên chỉnh sửa hiện chỉ lưu trên trình duyệt này.'}</p>
        </div>
        <div class="sync-info-card">
          <h3>3 bước bật web cho nhiều người cùng sửa &amp; upload MP4 (0đ/tháng)</h3>
          <ol>
            <li>Tạo project miễn phí trên <b>supabase.com</b> → vào <b>SQL Editor</b> → dán toàn bộ file <code>supabase-schema.sql</code> rồi bấm <b>Run</b>.</li>
            <li>Vào <b>Project Settings → API</b> → copy <code>Project URL</code> và <code>anon key</code> dán vào file <code>config.js</code>.</li>
            <li>Kéo thả thư mục <code>ninja-quest-guide</code> lên <b>app.netlify.com/drop</b> hoặc <b>Cloudflare Pages</b> → gửi link cho cả team!</li>
          </ol>
          <p class="field-hint" style="margin-top:8px">Xem chi tiết trong file <code>DEPLOY.md</code> cạnh <code>index.html</code>.</p>
        </div>`;
    }
    document.getElementById('syncModal').hidden = false;
  }

  // ==================== EXPORT / IMPORT ====================
  function buildGuidesJsContent() {
    const clean = {};
    for (const [k, v] of Object.entries(sortObj(state.guides))) {
      clean[k] = { steps: v.steps || '', note: v.note || '', videos: v.videos || [] };
    }
    return `/**\n * FILE NỘI DUNG HƯỚNG DẪN & VIDEO ĐÍNH KÈM\n * Được xuất lúc: ${new Date().toLocaleString('vi-VN')}\n * Tổng số nhiệm vụ có hướng dẫn/video: ${Object.keys(clean).length}\n */\nwindow.QUEST_GUIDES = ${JSON.stringify(clean, null, 2)};\n`;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function openExportModal() {
    const count = Object.keys(state.guides).length;
    const status = document.getElementById('exportStatus');
    if (state.syncMode === 'live') {
      status.className = 'export-status';
      status.innerHTML = `Đang <b>đồng bộ trực tiếp</b> (${count} nhiệm vụ có hướng dẫn/video). Bạn vẫn có thể tải bản sao lưu bên dưới nếu muốn.`;
    } else {
      status.className = `export-status ${state.dirty ? 'dirty' : ''}`;
      status.innerHTML = state.dirty
        ? `Hiện có <b>${count}</b> nhiệm vụ đã viết hướng dẫn/video. <b>Bạn có thay đổi mới chưa xuất ra file <code>guides.js</code>.</b>`
        : `Hiện có <b>${count}</b> nhiệm vụ đã viết hướng dẫn/video. Đang khớp với file <code>guides.js</code> hiện tại.`;
    }
    document.getElementById('exportModal').hidden = false;
  }

  // ==================== REWARD SUMMARY ====================
  function renderSummaryTable(scope) {
    const target = scope === 'all'
      ? QUESTS
      : scope === 'undone'
        ? QUESTS.filter(q => !state.done.has(q.id))
        : QUESTS.filter(q => q.phaseId === scope);
    const map = new Map();
    for (const q of target) {
      for (const r of (q.rewards || [])) {
        const key = `${r.name}::${r.id}`;
        if (!map.has(key)) {
          map.set(key, { name: r.name, id: r.id, count: 0, total: 0, cat: getRewardCategory(r) });
        }
        const entry = map.get(key);
        entry.count += 1;
        entry.total += Number(r.qty) || 0;
      }
    }
    const rows = [...map.values()].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name, 'vi'));
    document.getElementById('summaryTableBody').innerHTML = rows.map(row => `
      <tr>
        <td><span class="reward-dot" style="display:inline-block;margin-right:7px;vertical-align:middle;background:${dotColor(row.cat)}"></span><strong>${escHtml(row.name)}</strong></td>
        <td class="num" style="text-align:left;color:var(--text-3)">#${row.id}</td>
        <td class="num">${row.count}</td>
        <td class="num total-qty">× ${fmtNum(row.total)}</td>
      </tr>`).join('');
  }

  function dotColor(cat) {
    return ({
      currency: '#e6b355',
      exp: '#4ab77d',
      hero: '#e4573b',
      equip: '#58a6ff',
      scroll: '#b88bff',
      material: '#5cc9c0'
    })[cat] || '#999';
  }

  // ==================== MODALS & UI ====================
  function closeModal(id) {
    document.getElementById(id).hidden = true;
    if (id === 'editModal') {
      state.editingId = null;
      state.pendingConflictLatest = null;
    }
  }

  function applyReadonlyUi() {
    document.body.classList.toggle('readonly', state.readonly);
    document.getElementById('modeToggleLabel').textContent = state.readonly ? 'Bật chỉnh sửa' : 'Chế độ xem';
    const vLink = document.getElementById('videosNavLink');
    if (vLink) vLink.href = state.readonly ? 'videos.html?readonly=1' : 'videos.html';
    const wLink = document.getElementById('wikiNavLink');
    if (wLink) wLink.href = state.readonly ? 'index.html?readonly=1' : 'index.html';
  }

  function scrollToHashQuest() {
    const hash = decodeURIComponent(window.location.hash || '');
    const m = hash.match(/^#quest-(.+)$/);
    if (!m) return;
    const el = document.getElementById(`quest-${m[1]}`);
    if (!el) return;
    state.collapsed.delete(m[1]);
    el.classList.remove('collapsed');
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.remove('deep-highlight');
    void el.offsetWidth;
    el.classList.add('deep-highlight');
    setTimeout(() => el.classList.remove('deep-highlight'), 3200);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(LS_THEME_KEY, theme);
    document.getElementById('themeIconSun').hidden = theme === 'light';
    document.getElementById('themeIconMoon').hidden = theme === 'dark';
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.remove('show');
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value.trim();
      searchClear.hidden = !state.search;
      renderQuests();
    });
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      state.search = '';
      searchClear.hidden = true;
      renderQuests();
    });

    document.getElementById('syncStatusBtn').addEventListener('click', openSyncModal);
    document.getElementById('editorNameBtn').addEventListener('click', () => {
      const next = prompt('Nhập tên hiển thị của bạn (hiển thị khi lưu hướng dẫn):', state.author);
      if (next !== null) {
        saveAuthor(next);
        showToast(state.author ? `Đang sửa với tên: ${state.author}` : 'Đã đặt về Ẩn danh');
      }
    });

    document.getElementById('phaseTabs').addEventListener('click', e => {
      const btn = e.target.closest('[data-phase]');
      if (!btn) return;
      state.phase = btn.dataset.phase;
      document.querySelectorAll('#phaseTabs .tab').forEach(t => t.classList.toggle('active', t === btn));
      renderQuests();
    });

    document.getElementById('statusFilters').addEventListener('click', e => {
      const chip = e.target.closest('[data-filter]');
      if (!chip) return;
      state.filter = chip.dataset.filter;
      document.querySelectorAll('#statusFilters .chip').forEach(c => c.classList.toggle('active', c === chip));
      renderQuests();
    });

    document.querySelectorAll('.seg-btn[data-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.view = btn.dataset.view;
        document.querySelectorAll('.seg-btn[data-view]').forEach(b => b.classList.toggle('active', b === btn));
        if (state.view === 'compact') {
          QUESTS.forEach(q => state.collapsed.add(q.id));
          state.allCollapsed = true;
        } else {
          state.collapsed.clear();
          state.allCollapsed = false;
        }
        document.getElementById('toggleExpandBtn').textContent = state.allCollapsed ? 'Mở rộng' : 'Thu gọn';
        renderQuests();
      });
    });

    document.getElementById('toggleExpandBtn').addEventListener('click', () => {
      state.allCollapsed = !state.allCollapsed;
      if (state.allCollapsed) QUESTS.forEach(q => state.collapsed.add(q.id));
      else state.collapsed.clear();
      document.getElementById('toggleExpandBtn').textContent = state.allCollapsed ? 'Mở rộng' : 'Thu gọn';
      renderQuests();
    });

    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
      state.phase = 'all';
      state.filter = 'all';
      state.search = '';
      searchInput.value = '';
      searchClear.hidden = true;
      document.querySelectorAll('#phaseTabs .tab').forEach(t => t.classList.toggle('active', t.dataset.phase === 'all'));
      document.querySelectorAll('#statusFilters .chip').forEach(c => c.classList.toggle('active', c.dataset.filter === 'all'));
      renderQuests();
    });

    document.getElementById('questContainer').addEventListener('click', e => {
      const fbBtn = e.target.closest('[data-fbopen]');
      if (fbBtn) { openFeedbackModal(fbBtn.dataset.fbopen, 'send'); return; }
      const metaBtn = e.target.closest('[data-editmeta]');
      if (metaBtn) { openEditModal(metaBtn.dataset.editmeta, 'meta'); return; }
      const editBtn = e.target.closest('[data-edit]');
      if (editBtn) { openEditModal(editBtn.dataset.edit, 'guide'); return; }
      const histBtn = e.target.closest('[data-history]');
      if (histBtn) { openHistoryModal(histBtn.dataset.history); return; }
      const doneBtn = e.target.closest('[data-done]');
      if (doneBtn) {
        const id = doneBtn.dataset.done;
        if (state.done.has(id)) state.done.delete(id);
        else state.done.add(id);
        persistDone();
        renderQuests();
        return;
      }
      const toggleBtn = e.target.closest('[data-toggle]');
      if (toggleBtn) {
        const id = toggleBtn.dataset.toggle;
        if (state.collapsed.has(id)) state.collapsed.delete(id);
        else state.collapsed.add(id);
        document.getElementById(`quest-${id}`)?.classList.toggle('collapsed');
      }
    });

    document.getElementById('groupNav').addEventListener('click', e => {
      const btn = e.target.closest('[data-jump]');
      if (!btn) return;
      const gId = btn.dataset.jump;
      const group = GROUPS.find(g => g.id === gId);
      if (group && state.phase !== 'all' && state.phase !== group.phaseId) {
        state.phase = 'all';
        document.querySelectorAll('#phaseTabs .tab').forEach(t => t.classList.toggle('active', t.dataset.phase === 'all'));
        renderQuests();
      }
      const el = document.getElementById(`group-${gId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMobileSidebar();
      } else {
        showToast('Nhóm này đang bị ẩn bởi bộ lọc hiện tại.');
      }
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebarBackdrop').classList.add('show');
    });
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      setTheme(current === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('modeToggleBtn').addEventListener('click', () => {
      state.readonly = !state.readonly;
      applyReadonlyUi();
      renderQuests();
      showToast(state.readonly ? 'Đã bật Chế độ xem (ẩn nút sửa)' : 'Đã bật Chế độ chỉnh sửa');
    });

    document.getElementById('dismissBannerBtn').addEventListener('click', () => {
      localStorage.setItem(LS_BANNER_KEY, '1');
      document.getElementById('introBanner').hidden = true;
    });

    // Edit modal
    document.getElementById('editModalTabs').addEventListener('click', e => {
      const btn = e.target.closest('[data-edittab]');
      if (btn) switchEditTab(btn.dataset.edittab);
    });
    document.getElementById('addRewardBtn').addEventListener('click', () => appendRewardRow('', '', ''));
    document.getElementById('resetMetaBtn').addEventListener('click', resetQuestMeta);
    document.getElementById('editSteps').addEventListener('input', updateEditPreview);
    document.getElementById('addVideoBtn').addEventListener('click', () => appendVideoRow('', ''));
    document.getElementById('saveGuideBtn').addEventListener('click', () => {
      if (state.editTab === 'meta') saveQuestMeta();
      else saveEditModal(false);
    });
    document.getElementById('conflictReloadBtn').addEventListener('click', () => {
      if (state.pendingConflictLatest) {
        state.guides[state.editingId] = state.pendingConflictLatest;
        openEditModal(state.editingId);
        showToast('Đã tải bản mới nhất.');
      }
    });
    document.getElementById('conflictOverwriteBtn').addEventListener('click', () => saveEditModal(true));
    document.getElementById('clearGuideBtn').addEventListener('click', clearCurrentGuide);
    document.querySelectorAll('.md-toolbar [data-md]').forEach(btn => {
      btn.addEventListener('click', () => applyMdTool(btn.dataset.md));
    });

    // Upload MP4 (button + drag & drop)
    const uploadInput = document.getElementById('uploadVideoInput');
    uploadInput.addEventListener('change', () => {
      const file = uploadInput.files?.[0];
      if (file) handleVideoUpload(file);
      uploadInput.value = '';
    });
    const dz = document.getElementById('videoDropzone');
    ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, e => {
      e.preventDefault();
      dz.classList.add('dragover');
    }));
    ['dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, e => {
      e.preventDefault();
      dz.classList.remove('dragover');
    }));
    dz.addEventListener('drop', e => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleVideoUpload(file);
    });

    // Export modal
    document.getElementById('exportBtn').addEventListener('click', openExportModal);
    document.getElementById('downloadGuidesJsBtn').addEventListener('click', () => {
      downloadFile('guides.js', buildGuidesJsContent(), 'application/javascript;charset=utf-8');
      showToast('Đã tải file guides.js!');
    });
    document.getElementById('copyGuidesJsBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(buildGuidesJsContent());
        showToast('Đã sao chép nội dung guides.js!');
      } catch {
        showToast('Không thể sao chép tự động — hãy bấm Tải file guides.js.');
      }
    });
    document.getElementById('downloadJsonBtn').addEventListener('click', () => {
      downloadFile('guides-backup.json', JSON.stringify(sortObj(state.guides), null, 2), 'application/json;charset=utf-8');
      showToast('Đã xuất file guides-backup.json');
    });
    document.getElementById('importJsonInput').addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(String(reader.result || '{}'));
          const normalized = normalizeGuides(parsed);
          if (state.syncMode === 'live' && Sync) {
            const ids = Object.keys(normalized);
            if (!confirm(`Đẩy ${ids.length} hướng dẫn từ file JSON lên máy chủ chung Supabase?`)) return;
            for (const qid of ids) {
              const entry = normalized[qid];
              await Sync.saveGuide(qid, {
                steps: entry.steps,
                note: entry.note,
                videos: entry.videos,
                updatedBy: state.author || 'Import JSON'
              }, 0, true);
            }
            state.guides = await Sync.fetchAllGuides();
            renderQuests();
            openExportModal();
            showToast(`Đã đẩy ${ids.length} hướng dẫn lên Supabase!`);
          } else {
            state.guides = normalized;
            persistLocalGuides();
            renderQuests();
            openExportModal();
            showToast(`Đã nhập thành công ${Object.keys(state.guides).length} hướng dẫn!`);
          }
        } catch (err) {
          showToast(`Lỗi nhập JSON: ${err?.message || 'file không hợp lệ'}`);
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
    document.getElementById('resetLocalGuidesBtn').addEventListener('click', () => {
      if (!confirm('Xóa toàn bộ bản nháp lưu trong trình duyệt?')) return;
      localStorage.removeItem(LS_GUIDES_KEY);
      if (state.syncMode !== 'live') {
        state.guides = cloneGuides(BASE_GUIDES);
        state.dirty = false;
      }
      updateDirtyIndicator();
      renderQuests();
      closeModal('exportModal');
      showToast('Đã xóa bản nháp trình duyệt');
    });

    // Summary modal
    document.getElementById('summaryBtn').addEventListener('click', () => {
      renderSummaryTable(state.summaryScope);
      document.getElementById('summaryModal').hidden = false;
    });

    // Feedback modal
    document.getElementById('feedbackBtn').addEventListener('click', () => {
      openFeedbackModal('', 'send');
    });
    document.getElementById('feedbackTabs').addEventListener('click', e => {
      const btn = e.target.closest('[data-fbtab]');
      if (btn) switchFeedbackTab(btn.dataset.fbtab);
    });
    document.getElementById('feedbackStatusFilters').addEventListener('click', e => {
      const chip = e.target.closest('[data-fbfilter]');
      if (!chip) return;
      state.feedbackFilter = chip.dataset.fbfilter;
      document.querySelectorAll('#feedbackStatusFilters .chip').forEach(c => c.classList.toggle('active', c === chip));
      renderFeedbackList();
    });
    document.getElementById('feedbackForm').addEventListener('submit', async e => {
      e.preventDefault();
      const message = document.getElementById('fbMessage').value.trim();
      if (!message) return;
      const category = document.getElementById('fbCategory').value;
      const questId = document.getElementById('fbQuest').value || null;
      const sender = document.getElementById('fbSender').value.trim() || 'Ẩn danh';
      if (sender !== 'Ẩn danh') saveAuthor(sender);

      const submitBtn = document.getElementById('fbSubmitBtn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Đang gửi...';
      try {
        if (state.feedbackRemoteReady && Sync) {
          const row = await Sync.submitFeedback({ questId, category, message, sender });
          if (!state.feedback.some(f => String(f.id) === String(row.id))) {
            state.feedback.unshift(row);
          }
        } else {
          state.feedback.unshift({
            id: `local-${Date.now()}`,
            quest_id: questId,
            category,
            message,
            sender,
            status: 'open',
            reply: '',
            created_at: new Date().toISOString()
          });
          saveLocalFeedback();
        }
        document.getElementById('fbMessage').value = '';
        updateFeedbackBadge();
        switchFeedbackTab('list');
        showToast('Cảm ơn bạn đã gửi góp ý!');
      } catch (err) {
        showToast(`Lỗi gửi góp ý: ${err?.message || 'kiểm tra mạng'}`);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Gửi góp ý';
      }
    });
    document.getElementById('feedbackList').addEventListener('click', async e => {
      const jumpBtn = e.target.closest('[data-fbjump]');
      if (jumpBtn) {
        const qid = jumpBtn.dataset.fbjump;
        closeModal('feedbackModal');
        const el = document.getElementById(`quest-${qid}`);
        if (el) {
          el.classList.remove('collapsed');
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          showToast(`Nhiệm vụ ${qid} đang bị ẩn bởi bộ lọc hiện tại.`);
        }
        return;
      }

      const stBtn = e.target.closest('[data-fbstatus]');
      if (stBtn) {
        const id = stBtn.dataset.id;
        const status = stBtn.dataset.fbstatus;
        try {
          if (state.feedbackRemoteReady && Sync && !String(id).startsWith('local-')) {
            const updated = await Sync.updateFeedback(id, { status });
            const idx = state.feedback.findIndex(f => String(f.id) === String(id));
            if (idx >= 0) state.feedback[idx] = updated;
          } else {
            const item = state.feedback.find(f => String(f.id) === String(id));
            if (item) item.status = status;
            saveLocalFeedback();
          }
          updateFeedbackBadge();
          renderFeedbackList();
        } catch (err) {
          showToast(`Lỗi cập nhật trạng thái: ${err?.message || ''}`);
        }
        return;
      }

      const replyBtn = e.target.closest('[data-fbreply]');
      if (replyBtn) {
        const id = replyBtn.dataset.fbreply;
        const item = state.feedback.find(f => String(f.id) === String(id));
        if (!item) return;
        const nextReply = prompt('Nhập phản hồi / ghi chú xử lý cho góp ý này:', item.reply || '');
        if (nextReply === null) return;
        try {
          if (state.feedbackRemoteReady && Sync && !String(id).startsWith('local-')) {
            const updated = await Sync.updateFeedback(id, { reply: nextReply });
            const idx = state.feedback.findIndex(f => String(f.id) === String(id));
            if (idx >= 0) state.feedback[idx] = updated;
          } else {
            item.reply = nextReply.trim();
            saveLocalFeedback();
          }
          renderFeedbackList();
          showToast('Đã lưu phản hồi.');
        } catch (err) {
          showToast(`Lỗi lưu phản hồi: ${err?.message || ''}`);
        }
        return;
      }

      const delBtn = e.target.closest('[data-fbdel]');
      if (delBtn) {
        const id = delBtn.dataset.fbdel;
        if (!confirm('Xóa góp ý này?')) return;
        try {
          if (state.feedbackRemoteReady && Sync && !String(id).startsWith('local-')) {
            await Sync.deleteFeedback(id);
          }
          state.feedback = state.feedback.filter(f => String(f.id) !== String(id));
          if (!state.feedbackRemoteReady) saveLocalFeedback();
          updateFeedbackBadge();
          renderFeedbackList();
          showToast('Đã xóa góp ý.');
        } catch (err) {
          showToast(`Lỗi xóa góp ý: ${err?.message || ''}`);
        }
      }
    });
    document.getElementById('summaryTabs').addEventListener('click', e => {
      const btn = e.target.closest('[data-sum]');
      if (!btn) return;
      state.summaryScope = btn.dataset.sum;
      document.querySelectorAll('#summaryTabs .tab').forEach(t => t.classList.toggle('active', t === btn));
      renderSummaryTable(state.summaryScope);
    });

    // Close modals
    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', e => {
        if (e.target === overlay) closeModal(overlay.id);
      });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        ['editModal', 'exportModal', 'summaryModal', 'historyModal', 'syncModal', 'feedbackModal'].forEach(closeModal);
        closeMobileSidebar();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInput.focus();
      }
    });

    const fab = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', () => {
      fab.hidden = window.scrollY < 450;
    }, { passive: true });
    fab.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const gid = entry.target.dataset.group;
          document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.jump === gid));
        }
      }
    }, { rootMargin: '-120px 0px -65% 0px' });

    window.__attachGroupObserver = () => {
      observer.disconnect();
      document.querySelectorAll('.group-section').forEach(sec => observer.observe(sec));
    };

    const markVisBtn = document.getElementById('markVisibleDoneBtn');
    if (markVisBtn) {
      markVisBtn.addEventListener('click', () => {
        const ids = [...document.querySelectorAll('[data-qid]')].map(el => el.dataset.qid).filter(Boolean);
        if (!ids.length) return;
        let added = 0;
        for (const id of ids) {
          if (!state.done.has(id)) { state.done.add(id); added++; }
        }
        persistDone();
        renderQuests();
        showToast(added ? `Đã đánh dấu xong ${added} nhiệm vụ!` : 'Các nhiệm vụ đang hiển thị đều đã xong.');
      });
    }

    const resetDoneBtn = document.getElementById('resetDoneBtn');
    if (resetDoneBtn) {
      resetDoneBtn.addEventListener('click', () => {
        if (!state.done.size) return;
        if (!window.confirm(`Xóa toàn bộ ${state.done.size} dấu hoàn thành cá nhân?`)) return;
        state.done.clear();
        persistDone();
        renderQuests();
        showToast('Đã đặt lại checklist cá nhân.');
      });
    }

    const rewardSel = document.getElementById('rewardFilter');
    if (rewardSel) {
      const counts = new Map();
      for (const q of QUESTS) {
        const seen = new Set();
        for (const r of (q.rewards || [])) {
          if (!r?.name || seen.has(r.name)) continue;
          seen.add(r.name);
          counts.set(r.name, (counts.get(r.name) || 0) + 1);
        }
      }
      const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'vi'));
      rewardSel.innerHTML = `<option value="all">🎁 Mọi phần thưởng (${sorted.length})</option>` +
        sorted.map(([name, cnt]) => `<option value="${escHtml(name)}">${escHtml(name)} (${cnt})</option>`).join('');
      rewardSel.addEventListener('change', () => {
        state.reward = rewardSel.value || 'all';
        renderQuests();
      });
    }

    document.addEventListener('keydown', e => {
      const tag = (e.target?.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;
      const searchEl = document.getElementById('searchInput');
      if (!searchEl) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchEl.focus();
        searchEl.select();
      } else if (!typing && e.key === '/') {
        e.preventDefault();
        searchEl.focus();
      }
    });
  }

  // ==================== INIT ====================
  loadState();
  loadLocalOverrides();
  setTheme(document.documentElement.getAttribute('data-theme') || 'dark');
  applyReadonlyUi();
  updateAuthorUi();
  updateSyncUi();
  loadLocalFeedback();
  updateFeedbackBadge();
  bindEvents();
  renderQuests();
  scrollToHashQuest();
  window.addEventListener('hashchange', scrollToHashQuest);
  initCloudSync();
})();
