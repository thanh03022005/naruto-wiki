/**
 * Module đồng bộ dữ liệu chung qua Cloudflare D1 SQLite (/api/sync).
 * Khi chạy trực tiếp từ file:// (không có Pages Function), tự fallback về chế độ cục bộ (localStorage).
 */
(() => {
  'use strict';

  const cfg = window.APP_CONFIG || {};
  const MAX_MB = Number(cfg.MAX_VIDEO_MB) || 50;
  const BUCKET = cfg.STORAGE_BUCKET || 'quest-videos';
  const API_URL = '/api/sync';

  function isConfigured() {
    return typeof window !== 'undefined' && /^https?:$/i.test(window.location?.protocol || '');
  }

  function hasSdk() {
    return typeof fetch === 'function';
  }

  async function apiFetch(op, opts = {}) {
    if (!isConfigured()) throw new Error('Đang chạy cục bộ (file://)');
    const res = await fetch(`${API_URL}?op=${encodeURIComponent(op)}`, {
      method: opts.method || 'GET',
      headers: { 'Content-Type': 'application/json' },
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(data?.error || `Lỗi D1 API (${res.status})`);
    }
    return data;
  }

  function normalizeRow(row) {
    if (!row) return null;
    return {
      steps: typeof row.steps === 'string' ? row.steps : '',
      note: typeof row.note === 'string' ? row.note.trim() : '',
      videos: Array.isArray(row.videos)
        ? row.videos
            .filter(v => v && typeof v.url === 'string' && v.url.trim())
            .map(v => ({ title: String(v.title || '').trim(), url: v.url.trim() }))
        : [],
      updatedBy: typeof row.updated_by === 'string' && row.updated_by.trim() ? row.updated_by.trim() : 'Ẩn danh',
      version: Number(row.version) || 1,
      updatedAt: row.updated_at || null
    };
  }

  async function fetchAllGuides() {
    if (!isConfigured()) return null;
    const data = await apiFetch('guides');
    const map = {};
    for (const row of (data || [])) {
      const n = normalizeRow(row);
      if (n && (n.steps.trim() || n.note || n.videos.length)) {
        map[row.quest_id] = n;
      }
    }
    return map;
  }

  async function saveGuide(questId, entry, expectedVersion = 0, force = false) {
    const res = await apiFetch('save_guide', {
      method: 'POST',
      body: {
        quest_id: questId,
        steps: entry.steps || '',
        note: entry.note || '',
        videos: Array.isArray(entry.videos) ? entry.videos : [],
        updated_by: (entry.updatedBy || 'Ẩn danh').trim() || 'Ẩn danh',
        expected_version: expectedVersion,
        force
      }
    });
    if (res.conflict) {
      return { conflict: true, latest: normalizeRow(res.latest) };
    }
    return { conflict: false, entry: normalizeRow(res.entry) };
  }

  async function deleteGuide(questId, deletedBy = 'Ẩn danh') {
    await apiFetch('delete_guide', {
      method: 'DELETE',
      body: { quest_id: questId, deleted_by: deletedBy }
    });
    return true;
  }

  async function fetchHistory(questId) {
    if (!isConfigured()) return [];
    const res = await fetch(`${API_URL}?op=history&quest_id=${encodeURIComponent(questId)}`);
    if (!res.ok) return [];
    return (await res.json().catch(() => [])) || [];
  }

  function uploadVideoFile() {
    return Promise.reject(new Error('Upload MP4 trực tiếp đã tắt khi chuyển sang D1 — vui lòng dán link YouTube / Streamable / Google Drive.'));
  }

  function subscribeRealtime() {}

  // ==================== FEEDBACK API ====================
  async function fetchFeedback() {
    if (!isConfigured()) return null;
    return (await apiFetch('feedback')) || [];
  }

  async function submitFeedback({ questId, category, message, sender }) {
    return await apiFetch('submit_feedback', {
      method: 'POST',
      body: {
        quest_id: questId || null,
        category: category || 'tip',
        message: String(message || '').trim(),
        sender: String(sender || 'Ẩn danh').trim() || 'Ẩn danh'
      }
    });
  }

  async function updateFeedback(id, patch) {
    return await apiFetch('update_feedback', {
      method: 'PATCH',
      body: { id, ...patch }
    });
  }

  async function deleteFeedback(id) {
    await apiFetch('delete_feedback', { method: 'DELETE', body: { id } });
    return true;
  }

  function subscribeFeedbackRealtime() {}

  // ==================== QUEST OVERRIDES ====================
  function normalizeOverride(row) {
    if (!row) return null;
    return {
      title: typeof row.title === 'string' ? row.title : null,
      desc: typeof row.description === 'string' ? row.description : null,
      counter: typeof row.counter === 'string' ? row.counter : null,
      edited: typeof row.edited === 'boolean' ? row.edited : null,
      rewards: Array.isArray(row.rewards)
        ? row.rewards.map(r => ({
            name: String(r?.name || '').trim(),
            id: Number(r?.id) || 0,
            qty: Number(r?.qty) || 0
          })).filter(r => r.name)
        : null,
      rewardsNote: typeof row.rewards_note === 'string' ? row.rewards_note : null,
      updatedBy: typeof row.updated_by === 'string' && row.updated_by.trim() ? row.updated_by.trim() : 'Ẩn danh',
      updatedAt: row.updated_at || null
    };
  }

  async function fetchOverrides() {
    if (!isConfigured()) return null;
    const data = await apiFetch('overrides');
    const map = {};
    for (const row of (data || [])) {
      const n = normalizeOverride(row);
      if (n) map[row.quest_id] = n;
    }
    return map;
  }

  async function saveOverride(questId, ov) {
    const saved = await apiFetch('save_override', {
      method: 'POST',
      body: {
        quest_id: questId,
        title: typeof ov.title === 'string' ? ov.title.trim() : null,
        description: typeof ov.desc === 'string' ? ov.desc.trim() : null,
        counter: typeof ov.counter === 'string' ? ov.counter.trim() : null,
        edited: typeof ov.edited === 'boolean' ? ov.edited : true,
        rewards: Array.isArray(ov.rewards) ? ov.rewards : [],
        rewards_note: typeof ov.rewardsNote === 'string' ? ov.rewardsNote.trim() : '',
        updated_by: String(ov.updatedBy || 'Ẩn danh').trim() || 'Ẩn danh'
      }
    });
    return normalizeOverride(saved);
  }

  async function deleteOverride(questId) {
    await apiFetch('delete_override', { method: 'DELETE', body: { quest_id: questId } });
    return true;
  }

  function subscribeOverridesRealtime() {}

  // ==================== PARTNER UPGRADE COSTS ====================
  function normalizePartnerCost(row) {
    if (!row) return null;
    return {
      costKey: row.cost_key,
      kind: row.kind || 'tier',
      tier: row.tier || 'S',
      characterName: row.character_name || '',
      tiers: Array.isArray(row.tiers) ? row.tiers : [],
      updatedBy: typeof row.updated_by === 'string' && row.updated_by.trim() ? row.updated_by.trim() : 'Ẩn danh',
      updatedAt: row.updated_at || null
    };
  }

  async function fetchPartnerCosts() {
    if (!isConfigured()) return null;
    const data = await apiFetch('partner_costs');
    const map = {};
    for (const row of (data || [])) {
      const n = normalizePartnerCost(row);
      if (n) map[row.cost_key] = n;
    }
    return map;
  }

  async function savePartnerCost(costKey, payload) {
    const saved = await apiFetch('save_partner_cost', {
      method: 'POST',
      body: {
        cost_key: costKey,
        kind: payload.kind || 'tier',
        tier: payload.tier || 'S',
        character_name: payload.characterName || '',
        tiers: Array.isArray(payload.tiers) ? payload.tiers : [],
        updated_by: String(payload.updatedBy || 'Ẩn danh').trim() || 'Ẩn danh'
      }
    });
    return normalizePartnerCost(saved);
  }

  async function deletePartnerCost(costKey) {
    await apiFetch('delete_partner_cost', { method: 'DELETE', body: { cost_key: costKey } });
    return true;
  }

  function subscribePartnerCostsRealtime() {}

  window.GuideSync = {
    isConfigured,
    hasSdk,
    maxVideoMb: MAX_MB,
    bucket: BUCKET,
    fetchAllGuides,
    saveGuide,
    deleteGuide,
    fetchHistory,
    uploadVideoFile,
    subscribeRealtime,
    fetchFeedback,
    submitFeedback,
    updateFeedback,
    deleteFeedback,
    subscribeFeedbackRealtime,
    fetchOverrides,
    saveOverride,
    deleteOverride,
    subscribeOverridesRealtime,
    fetchPartnerCosts,
    savePartnerCost,
    deletePartnerCost,
    subscribePartnerCostsRealtime
  };
})();
