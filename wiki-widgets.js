// Live Event Countdown Bar + Daily Checklist (auto-reset 04:00 VN) + D1 Community Meta Poll
(() => {
  'use strict';

  const VN_OFFSET_MS = 7 * 3600 * 1000;
  const NOTIFY_KEY = 'naruto_wiki_event_notify_v1';
  const DAILY_KEY = 'naruto_wiki_daily_tasks_v1';
  const VOTER_KEY = 'naruto_wiki_voter_id_v1';

  const EVENTS = [
    { id: 'hoangmac', name: '🏜️ Hoang Mạc Lục Đạo', windows: [[10, 0, 10, 30], [13, 0, 13, 30], [16, 0, 16, 30], [22, 0, 22, 30]] },
    { id: 'uchiha', name: '🔥 Uchiha Phản Tộc', windows: [[12, 0, 12, 30], [18, 30, 19, 0]] },
    { id: 'thuyen', name: '⛵ Thuyền Kho Báu x3', windows: [[15, 0, 16, 0], [21, 0, 22, 0]] },
    { id: 'akat', name: '☁️ Boss Akatsuki', windows: [[12, 0, 12, 30], [15, 0, 15, 30], [18, 0, 18, 30], [20, 0, 20, 30], [21, 0, 21, 30], [23, 0, 23, 30]] },
    { id: 'nhangioi', name: '⚔️ Nhẫn Giới x8', windows: [[0, 4, 2, 4], [15, 4, 17, 4], [20, 4, 22, 4]] }
  ];

  const DAILY_TASKS = [
    { id: 'hm', label: '4 ca Hoang Mạc Lục Đạo (10h/13h/16h/22h)', tag: 'Ramen + Kỹ năng' },
    { id: 'akat', label: 'Boss Akatsuki (điểm danh / tối đa dame)', tag: 'Điểm biến thân' },
    { id: 'uchiha', label: 'Uchiha Phản Tộc (12:00 / 18:30)', tag: 'Mảnh Susanoo' },
    { id: 'cuu', label: '3 lần Cừu Béo (100 hoặc 50 liên trảm)', tag: 'QCM + EXP' },
    { id: 'thap', label: 'Tháp Thất Lạc (reset free 1 lượt)', tag: 'LTQ + Đan' },
    { id: 'tram99', label: '99 Trảm & Đấu Trường hàng ngày', tag: 'EXP + Danh vọng' },
    { id: 'nongtrai', label: 'Nông trại & Điểm danh / Boss Bang', tag: 'Lễ Kim + DV' },
    { id: 'chiendich', label: 'Chiến dịch & 5 quả Đu đủ EXP (nếu cần)', tag: 'EXP + Trang bị' }
  ];

  function getVnNow() {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utc + VN_OFFSET_MS);
  }

  function getGameDayKey() {
    const vn = getVnNow();
    const shifted = new Date(vn.getTime() - 4 * 3600 * 1000);
    return `${shifted.getFullYear()}-${String(shifted.getMonth() + 1).padStart(2, '0')}-${String(shifted.getDate()).padStart(2, '0')}`;
  }

  function loadDailyDone() {
    try {
      const raw = JSON.parse(localStorage.getItem(DAILY_KEY) || '{}');
      if (raw.day === getGameDayKey() && Array.isArray(raw.done)) return new Set(raw.done);
    } catch {}
    return new Set();
  }

  function saveDailyDone(set) {
    try {
      localStorage.setItem(DAILY_KEY, JSON.stringify({ day: getGameDayKey(), done: [...set] }));
    } catch {}
  }

  function fmtCountdown(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return h > 0
      ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function computeEventState() {
    const vn = getVnNow();
    const curSec = vn.getHours() * 3600 + vn.getMinutes() * 60 + vn.getSeconds();
    const active = [];
    let nextEv = null;
    let minWait = Infinity;

    for (const ev of EVENTS) {
      for (const [sh, sm, eh, em] of ev.windows) {
        const sSec = sh * 3600 + sm * 60;
        const eSec = eh * 3600 + em * 60;
        if (curSec >= sSec && curSec < eSec) {
          active.push({ ...ev, remSec: eSec - curSec });
        } else {
          const wait = sSec > curSec ? (sSec - curSec) : (86400 - curSec + sSec);
          if (wait < minWait) {
            minWait = wait;
            nextEv = { ...ev, waitSec: wait, startStr: `${String(sh).padStart(2, '0')}:${String(sm).padStart(2, '0')}` };
          }
        }
      }
    }
    return { active, nextEv };
  }

  let notifiedKey = '';
  function maybeNotify(nextEv) {
    if (!nextEv || nextEv.waitSec > 300 || nextEv.waitSec < 240) return;
    if (localStorage.getItem(NOTIFY_KEY) !== '1') return;
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const key = `${getGameDayKey()}-${nextEv.id}-${nextEv.startStr}`;
    if (notifiedKey === key) return;
    notifiedKey = key;
    try {
      new Notification(`⏰ Sắp mở ${nextEv.name} (${nextEv.startStr})`, {
        body: `Còn khoảng ${Math.ceil(nextEv.waitSec / 60)} phút nữa! Chuẩn bị vào game nhé.`
      });
    } catch {}
  }

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function mountTopBar() {
    const header = document.querySelector('header.topbar');
    if (!header || document.getElementById('liveEventBar')) return;

    const bar = document.createElement('div');
    bar.id = 'liveEventBar';
    bar.className = 'live-event-bar';
    bar.innerHTML = `
      <div class="live-event-inner">
        <div class="live-event-status" id="liveEventStatus">Đang tải lịch giờ vàng...</div>
        <div class="live-event-actions">
          <button type="button" class="live-ev-btn" id="liveNotifyBtn" title="Bật nhắc nhở trước 5 phút">🔔 Nhắc 5p</button>
          <button type="button" class="live-ev-btn is-checklist" id="openDailyBtn">📋 Việc hôm nay (<span id="dailyCountLbl">0/${DAILY_TASKS.length}</span>)</button>
        </div>
      </div>`;
    header.insertAdjacentElement('afterend', bar);

    const modal = document.createElement('div');
    modal.id = 'dailyChecklistModal';
    modal.className = 'modal-backdrop';
    modal.hidden = true;
    modal.innerHTML = `
      <div class="modal-card" style="max-width:560px">
        <div class="modal-head">
          <div>
            <h3>📋 Checklist Hoạt Động Hàng Ngày</h3>
            <p class="field-hint" style="margin:2px 0 0">Tự động reset lúc 04:00 sáng (giờ VN) · Lưu trên trình duyệt</p>
          </div>
          <button type="button" class="icon-btn" id="closeDailyBtn" aria-label="Đóng">&times;</button>
        </div>
        <div class="modal-body" id="dailyChecklistBody" style="padding:14px 18px"></div>
      </div>`;
    document.body.appendChild(modal);

    const refreshDailyUi = () => {
      const done = loadDailyDone();
      const lbl = document.getElementById('dailyCountLbl');
      if (lbl) lbl.textContent = `${done.size}/${DAILY_TASKS.length}`;
      const body = document.getElementById('dailyChecklistBody');
      if (!body || modal.hidden) return;
      body.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:8px">
          ${DAILY_TASKS.map(t => {
            const chk = done.has(t.id);
            return `
              <label class="daily-task-row ${chk ? 'is-done' : ''}">
                <input type="checkbox" class="daily-cb" data-tid="${esc(t.id)}" ${chk ? 'checked' : ''} />
                <span class="daily-task-txt">${esc(t.label)}</span>
                <span class="badge badge-note">${esc(t.tag)}</span>
              </label>`;
          }).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
          <span class="field-hint">Hoàn thành: <strong>${done.size}/${DAILY_TASKS.length}</strong></span>
          <button type="button" class="btn btn-sm btn-ghost" id="resetDailyBtn">Đặt lại hôm nay</button>
        </div>`;
      body.querySelectorAll('.daily-cb').forEach(cb => cb.addEventListener('change', () => {
        const cur = loadDailyDone();
        if (cb.checked) cur.add(cb.dataset.tid);
        else cur.delete(cb.dataset.tid);
        saveDailyDone(cur);
        refreshDailyUi();
      }));
      body.querySelector('#resetDailyBtn')?.addEventListener('click', () => {
        saveDailyDone(new Set());
        refreshDailyUi();
      });
    };

    document.getElementById('openDailyBtn')?.addEventListener('click', () => {
      modal.hidden = false;
      refreshDailyUi();
    });
    document.getElementById('closeDailyBtn')?.addEventListener('click', () => { modal.hidden = true; });
    modal.addEventListener('click', e => { if (e.target === modal) modal.hidden = true; });

    const updateNotifyBtn = () => {
      const btn = document.getElementById('liveNotifyBtn');
      if (!btn) return;
      const on = localStorage.getItem(NOTIFY_KEY) === '1' && ('Notification' in window) && Notification.permission === 'granted';
      btn.classList.toggle('is-on', on);
      btn.textContent = on ? '🔔 Đang bật nhắc 5p' : '🔔 Nhắc 5p';
    };
    document.getElementById('liveNotifyBtn')?.addEventListener('click', async () => {
      if (!('Notification' in window)) return;
      if (localStorage.getItem(NOTIFY_KEY) === '1') {
        localStorage.setItem(NOTIFY_KEY, '0');
        updateNotifyBtn();
        return;
      }
      const perm = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
      if (perm === 'granted') localStorage.setItem(NOTIFY_KEY, '1');
      updateNotifyBtn();
    });
    updateNotifyBtn();
    refreshDailyUi();

    const tick = () => {
      const { active, nextEv } = computeEventState();
      const el = document.getElementById('liveEventStatus');
      if (!el) return;
      if (active.length) {
        el.innerHTML = active.map(a => `<span class="live-pill is-active">🟢 ${esc(a.name)} (còn ${fmtCountdown(a.remSec)})</span>`).join(' ')
          + (nextEv ? ` <span class="live-next-hint">· Kế tiếp: ${esc(nextEv.name)} sau ${fmtCountdown(nextEv.waitSec)}</span>` : '');
      } else if (nextEv) {
        el.innerHTML = `<span class="live-pill">⏳ Sắp mở: <strong>${esc(nextEv.name)}</strong> lúc ${esc(nextEv.startStr)} (còn <strong>${fmtCountdown(nextEv.waitSec)}</strong>)</span>`;
      }
      maybeNotify(nextEv);
    };
    tick();
    setInterval(tick, 1000);
  }

  // ==================== COMMUNITY META POLL (D1) ====================
  const POLL_CANDIDATES = {
    early: ['Hanzo (S)', 'Gaara Kazekage', 'Bà Chiyo', 'Hidan (SS)', 'Deidara (SS)', 'Zetsu (SS)', 'Minato D4'],
    mid: ['Minato D4', 'Obito Cuồng Nộ', 'Hebi Sasuke', 'Naruto Cửu Vĩ (SS)', 'Mizukage Mei', 'Tsuchikage Onoki', 'Uchiha Obito (SSP)'],
    late: ['Jin9 (Cửu Vĩ)', 'Kabuto Tiên Nhân', 'Ōtsutsuki Madara', 'Jin8 (Bát Vĩ)', 'Jin10 (Thập Vĩ)', 'Jin4 (Tứ Vĩ)', 'Jin7 (Thất Vĩ)', 'Uchiha Madara']
  };

  function getVoterId() {
    let id = localStorage.getItem(VOTER_KEY);
    if (!id) {
      id = 'v_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      try { localStorage.setItem(VOTER_KEY, id); } catch {}
    }
    return id;
  }

  async function mountMetaPoll(container) {
    if (!container) return;
    let activeStage = 'late';
    let pollData = { counts: { early: [], mid: [], late: [] }, myVotes: { early: '', mid: '', late: '' } };

    const draw = () => {
      const list = POLL_CANDIDATES[activeStage] || [];
      const rows = pollData.counts?.[activeStage] || [];
      const voteMap = new Map(rows.map(r => [r.partner, r.votes]));
      const total = rows.reduce((s, r) => s + r.votes, 0) || 0;
      const myPick = pollData.myVotes?.[activeStage] || '';

      container.innerHTML = `
        <section class="wiki-sec-card" style="margin-top:14px">
          <div class="wiki-sec-card-head">
            <h3><span class="wiki-sec-num">🗳️</span><span>Bình Chọn Meta Đồng Hành Cộng Đồng (D1 Realtime)</span></h3>
          </div>
          <div class="wiki-sec-body">
            <div class="summary-tabs" style="margin-bottom:10px">
              <button type="button" class="tab ${activeStage === 'early' ? 'active' : ''}" data-pstage="early">Early (Lv.1–70)</button>
              <button type="button" class="tab ${activeStage === 'mid' ? 'active' : ''}" data-pstage="mid">Mid (Lv.71–99)</button>
              <button type="button" class="tab ${activeStage === 'late' ? 'active' : ''}" data-pstage="late">End-game (100+)</button>
            </div>
            <div class="meta-poll-list">
              ${list.map(name => {
                const v = voteMap.get(name) || 0;
                const pct = total ? Math.round((v / total) * 100) : 0;
                const isMine = myPick === name;
                return `
                  <button type="button" class="meta-poll-row ${isMine ? 'is-mine' : ''}" data-votep="${esc(name)}">
                    <div class="meta-poll-fill" style="width:${pct}%"></div>
                    <span class="meta-poll-name">${isMine ? '✓ ' : ''}${esc(name)}</span>
                    <span class="meta-poll-stat">${v} phiếu (${pct}%)</span>
                  </button>`;
              }).join('')}
            </div>
            <div class="field-hint" style="margin-top:8px">Bấm vào tên đồng hành để bình chọn (${total} lượt bình chọn ở mốc này).</div>
          </div>
        </section>`;

      container.querySelectorAll('[data-pstage]').forEach(btn => btn.addEventListener('click', () => {
        activeStage = btn.dataset.pstage;
        draw();
      }));
      container.querySelectorAll('[data-votep]').forEach(btn => btn.addEventListener('click', async () => {
        const partner = btn.dataset.votep;
        try {
          const res = await fetch('/api/meta-poll', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ stage: activeStage, partner, voter_id: getVoterId() })
          });
          if (res.ok) {
            pollData = await res.json();
            draw();
          }
        } catch {}
      }));
    };

    draw();
    try {
      const res = await fetch(`/api/meta-poll?voter_id=${encodeURIComponent(getVoterId())}`);
      if (res.ok) {
        pollData = await res.json();
        draw();
      }
    } catch {}
  }

  window.WIKI_WIDGETS = { mountTopBar, mountMetaPoll };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountTopBar);
  } else {
    mountTopBar();
  }
})();
