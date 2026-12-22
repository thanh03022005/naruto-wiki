/**
 * Module đồng bộ dữ liệu chung (Supabase Postgres + Realtime + Storage Upload MP4).
 * Nếu config.js chưa điền SUPABASE_URL / SUPABASE_ANON_KEY thì tự chạy chế độ cục bộ (localStorage).
 */
(() => {
  'use strict';

  const cfg = window.APP_CONFIG || {};
  const SUPABASE_URL = String(cfg.SUPABASE_URL || '').trim().replace(/\/+$/, '');
  const SUPABASE_KEY = String(cfg.SUPABASE_ANON_KEY || '').trim();
  const BUCKET = String(cfg.STORAGE_BUCKET || 'quest-videos').trim();
  const MAX_MB = Number(cfg.MAX_VIDEO_MB) > 0 ? Number(cfg.MAX_VIDEO_MB) : 50;

  let client = null;
  let channel = null;
  let fbChannel = null;
  let ovChannel = null;
  let pcChannel = null;

  function isConfigured() {
    return !!(SUPABASE_URL && SUPABASE_KEY && /^https?:\/\//i.test(SUPABASE_URL));
  }

  function hasSdk() {
    return !!(window.supabase && typeof window.supabase.createClient === 'function');
  }

  function init() {
    if (!isConfigured() || !hasSdk()) return false;
    if (!client) {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: false }
      });
    }
    return true;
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
    if (!init()) return null;
    const { data, error } = await client
      .from('quest_guides')
      .select('quest_id, steps, note, videos, updated_by, version, updated_at');
    if (error) throw error;
    const map = {};
    for (const row of (data || [])) {
      const n = normalizeRow(row);
      if (n && (n.steps.trim() || n.note || n.videos.length)) {
        map[row.quest_id] = n;
      }
    }
    return map;
  }

  /**
   * Lưu 1 hướng dẫn kèm kiểm tra xung đột phiên bản (optimistic concurrency).
   * Nếu force = false và có người khác vừa lưu bản mới hơn, trả về { conflict: true, latest }.
   */
  async function saveGuide(questId, entry, expectedVersion = 0, force = false) {
    if (!init()) throw new Error('Chưa kết nối Supabase');

    // Kiểm tra bản hiện tại trên server để tránh ghi đè nhầm bài của người khác
    const { data: current, error: curErr } = await client
      .from('quest_guides')
      .select('quest_id, steps, note, videos, updated_by, version, updated_at')
      .eq('quest_id', questId)
      .maybeSingle();
    if (curErr) throw curErr;

    const serverVersion = current ? (Number(current.version) || 1) : 0;
    if (!force && serverVersion > expectedVersion) {
      return { conflict: true, latest: normalizeRow(current) };
    }

    const nextVersion = serverVersion + 1;
    const nowIso = new Date().toISOString();
    const record = {
      quest_id: questId,
      steps: entry.steps || '',
      note: entry.note || '',
      videos: Array.isArray(entry.videos) ? entry.videos : [],
      updated_by: (entry.updatedBy || 'Ẩn danh').trim() || 'Ẩn danh',
      version: nextVersion,
      updated_at: nowIso
    };

    const { data: saved, error: saveErr } = await client
      .from('quest_guides')
      .upsert(record, { onConflict: 'quest_id' })
      .select('quest_id, steps, note, videos, updated_by, version, updated_at')
      .single();
    if (saveErr) throw saveErr;

    // Lưu lịch sử phiên bản (không chặn lưu chính nếu lỗi nhỏ)
    client.from('quest_guide_history').insert({
      quest_id: questId,
      steps: record.steps,
      note: record.note,
      videos: record.videos,
      updated_by: record.updated_by,
      version: nextVersion,
      created_at: nowIso
    }).then(() => {}, () => {});

    return { conflict: false, entry: normalizeRow(saved) };
  }

  async function deleteGuide(questId, deletedBy = 'Ẩn danh') {
    if (!init()) throw new Error('Chưa kết nối Supabase');

    // Lưu bản cũ vào lịch sử trước khi xóa để có thể khôi phục nếu xóa nhầm
    const { data: current } = await client
      .from('quest_guides')
      .select('steps, note, videos, version')
      .eq('quest_id', questId)
      .maybeSingle();

    if (current) {
      await client.from('quest_guide_history').insert({
        quest_id: questId,
        steps: current.steps || '',
        note: current.note || '',
        videos: current.videos || [],
        updated_by: `${deletedBy} (trước khi xóa)`,
        version: Number(current.version) || 1
      });
    }

    const { error } = await client.from('quest_guides').delete().eq('quest_id', questId);
    if (error) throw error;
    return true;
  }

  async function fetchHistory(questId) {
    if (!init()) return [];
    const { data, error } = await client
      .from('quest_guide_history')
      .select('id, quest_id, steps, note, videos, updated_by, version, created_at')
      .eq('quest_id', questId)
      .order('created_at', { ascending: false })
      .limit(20);
    if (error) throw error;
    return data || [];
  }

  function sanitizeFileName(name) {
    return String(name || 'video.mp4')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .replace(/[^a-zA-Z0-9._-]+/g, '-')
      .replace(/-+/g, '-')
      .toLowerCase();
  }

  /**
   * Upload trực tiếp file MP4/WebM/OGG/MOV lên Supabase Storage có thanh tiến trình thực.
   */
  function uploadVideoFile(file, questId, onProgress) {
    return new Promise((resolve, reject) => {
      if (!isConfigured()) {
        reject(new Error('Chưa kết nối Supabase Storage. Hãy cấu hình config.js (xem DEPLOY.md) hoặc dán link YouTube/Drive.'));
        return;
      }
      if (!file) {
        reject(new Error('Không tìm thấy file video.'));
        return;
      }
      const allowedExt = /\.(mp4|webm|ogg|mov)$/i;
      if (!allowedExt.test(file.name) && !(file.type && file.type.startsWith('video/'))) {
        reject(new Error('Chỉ hỗ trợ file video .mp4, .webm, .ogg hoặc .mov'));
        return;
      }
      const maxBytes = MAX_MB * 1024 * 1024;
      if (file.size > maxBytes) {
        reject(new Error(`File quá lớn (${(file.size / 1048576).toFixed(1)} MB). Giới hạn hiện tại là ${MAX_MB} MB — hãy nén nhỏ hơn hoặc upload YouTube/Drive rồi dán link.`));
        return;
      }

      const safeQid = sanitizeFileName(questId || 'quest');
      const safeName = sanitizeFileName(file.name);
      const path = `${safeQid}/${Date.now()}-${safeName}`;
      const uploadUrl = `${SUPABASE_URL}/storage/v1/object/${encodeURIComponent(BUCKET)}/${path}`;
      const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/${encodeURIComponent(BUCKET)}/${path}`;

      const xhr = new XMLHttpRequest();
      xhr.open('POST', uploadUrl, true);
      xhr.setRequestHeader('apikey', SUPABASE_KEY);
      if (!SUPABASE_KEY.startsWith('sb_publishable_')) {
        xhr.setRequestHeader('Authorization', `Bearer ${SUPABASE_KEY}`);
      }
      xhr.setRequestHeader('Content-Type', file.type || 'video/mp4');
      xhr.setRequestHeader('x-upsert', 'true');

      xhr.upload.onprogress = e => {
        if (e.lengthComputable && typeof onProgress === 'function') {
          onProgress(Math.round((e.loaded / e.total) * 100));
        }
      };

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          if (typeof onProgress === 'function') onProgress(100);
          resolve({ url: publicUrl, path, fileName: file.name });
        } else {
          let detail = '';
          try {
            const parsed = JSON.parse(xhr.responseText);
            detail = parsed.message || parsed.error || '';
          } catch { /* ignore */ }
          reject(new Error(`Upload thất bại (${xhr.status})${detail ? ': ' + detail : ''}`));
        }
      };

      xhr.onerror = () => reject(new Error('Lỗi mạng khi upload video.'));
      xhr.send(file);
    });
  }

  function subscribeRealtime(onEvent) {
    if (!init()) return;
    if (channel) {
      client.removeChannel(channel);
      channel = null;
    }
    channel = client
      .channel('quest-guides-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'quest_guides' },
        payload => {
          if (typeof onEvent !== 'function') return;
          if (payload.eventType === 'DELETE') {
            onEvent({ type: 'DELETE', questId: payload.old?.quest_id });
          } else {
            const row = payload.new;
            onEvent({
              type: payload.eventType,
              questId: row.quest_id,
              entry: normalizeRow(row)
            });
          }
        }
      )
      .subscribe();
  }

  // ==================== FEEDBACK API ====================
  async function fetchFeedback() {
    if (!init()) return null;
    const { data, error } = await client
      .from('quest_feedback')
      .select('id, quest_id, category, message, sender, status, reply, created_at, updated_at')
      .order('created_at', { ascending: false })
      .limit(200);
    if (error) throw error;
    return data || [];
  }

  async function submitFeedback({ questId, category, message, sender }) {
    if (!init()) throw new Error('Chưa kết nối Supabase');
    const record = {
      quest_id: questId || null,
      category: category || 'tip',
      message: String(message || '').trim(),
      sender: String(sender || 'Ẩn danh').trim() || 'Ẩn danh',
      status: 'open',
      reply: '',
      updated_at: new Date().toISOString()
    };
    const { data, error } = await client
      .from('quest_feedback')
      .insert(record)
      .select('id, quest_id, category, message, sender, status, reply, created_at, updated_at')
      .single();
    if (error) throw error;
    return data;
  }

  async function updateFeedback(id, patch) {
    if (!init()) throw new Error('Chưa kết nối Supabase');
    const update = { updated_at: new Date().toISOString() };
    if (typeof patch.status === 'string') update.status = patch.status;
    if (typeof patch.reply === 'string') update.reply = patch.reply.trim();
    const { data, error } = await client
      .from('quest_feedback')
      .update(update)
      .eq('id', id)
      .select('id, quest_id, category, message, sender, status, reply, created_at, updated_at')
      .single();
    if (error) throw error;
    return data;
  }

  async function deleteFeedback(id) {
    if (!init()) throw new Error('Chưa kết nối Supabase');
    const { error } = await client.from('quest_feedback').delete().eq('id', id);
    if (error) throw error;
    return true;
  }

  function subscribeFeedbackRealtime(onEvent) {
    if (!init()) return;
    if (fbChannel) {
      client.removeChannel(fbChannel);
      fbChannel = null;
    }
    fbChannel = client
      .channel('quest-feedback-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'quest_feedback' },
        payload => {
          if (typeof onEvent !== 'function') return;
          onEvent({
            type: payload.eventType,
            row: payload.new,
            old: payload.old
          });
        }
      )
      .subscribe();
  }

  // ==================== QUEST OVERRIDES (TITLE & REWARDS) ====================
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
    if (!init()) return null;
    const { data, error } = await client
      .from('quest_overrides')
      .select('quest_id, title, description, counter, edited, rewards, rewards_note, updated_by, updated_at');
    if (error) throw error;
    const map = {};
    for (const row of (data || [])) {
      const n = normalizeOverride(row);
      if (n) map[row.quest_id] = n;
    }
    return map;
  }

  async function saveOverride(questId, ov) {
    if (!init()) throw new Error('Chưa kết nối Supabase');
    const record = {
      quest_id: questId,
      title: typeof ov.title === 'string' ? ov.title.trim() : null,
      description: typeof ov.desc === 'string' ? ov.desc.trim() : null,
      counter: typeof ov.counter === 'string' ? ov.counter.trim() : null,
      edited: typeof ov.edited === 'boolean' ? ov.edited : true,
      rewards: Array.isArray(ov.rewards) ? ov.rewards : [],
      rewards_note: typeof ov.rewardsNote === 'string' ? ov.rewardsNote.trim() : '',
      updated_by: String(ov.updatedBy || 'Ẩn danh').trim() || 'Ẩn danh',
      updated_at: new Date().toISOString()
    };
    const { data, error } = await client
      .from('quest_overrides')
      .upsert(record, { onConflict: 'quest_id' })
      .select('quest_id, title, description, counter, edited, rewards, rewards_note, updated_by, updated_at')
      .single();
    if (error) throw error;
    return normalizeOverride(data);
  }

  async function deleteOverride(questId) {
    if (!init()) throw new Error('Chưa kết nối Supabase');
    const { error } = await client.from('quest_overrides').delete().eq('quest_id', questId);
    if (error) throw error;
    return true;
  }

  function subscribeOverridesRealtime(onEvent) {
    if (!init()) return;
    if (ovChannel) {
      client.removeChannel(ovChannel);
      ovChannel = null;
    }
    ovChannel = client
      .channel('quest-overrides-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'quest_overrides' },
        payload => {
          if (typeof onEvent !== 'function') return;
          if (payload.eventType === 'DELETE') {
            onEvent({ type: 'DELETE', questId: payload.old?.quest_id });
          } else {
            onEvent({
              type: payload.eventType,
              questId: payload.new?.quest_id,
              entry: normalizeOverride(payload.new)
            });
          }
        }
      )
      .subscribe();
  }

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
    if (!init()) return null;
    const { data, error } = await client
      .from('partner_upgrade_costs')
      .select('cost_key, kind, tier, character_name, tiers, updated_by, updated_at');
    if (error) throw error;
    const map = {};
    for (const row of (data || [])) {
      const n = normalizePartnerCost(row);
      if (n) map[row.cost_key] = n;
    }
    return map;
  }

  async function savePartnerCost(costKey, payload) {
    if (!init()) throw new Error('Chưa kết nối Supabase');
    const record = {
      cost_key: costKey,
      kind: payload.kind || 'tier',
      tier: payload.tier || 'S',
      character_name: payload.characterName || '',
      tiers: Array.isArray(payload.tiers) ? payload.tiers : [],
      updated_by: String(payload.updatedBy || 'Ẩn danh').trim() || 'Ẩn danh',
      updated_at: new Date().toISOString()
    };
    const { data, error } = await client
      .from('partner_upgrade_costs')
      .upsert(record, { onConflict: 'cost_key' })
      .select('cost_key, kind, tier, character_name, tiers, updated_by, updated_at')
      .single();
    if (error) throw error;
    return normalizePartnerCost(data);
  }

  async function deletePartnerCost(costKey) {
    if (!init()) throw new Error('Chưa kết nối Supabase');
    const { error } = await client.from('partner_upgrade_costs').delete().eq('cost_key', costKey);
    if (error) throw error;
    return true;
  }

  function subscribePartnerCostsRealtime(onEvent) {
    if (!init()) return;
    if (pcChannel) {
      client.removeChannel(pcChannel);
      pcChannel = null;
    }
    pcChannel = client
      .channel('partner-costs-live')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'partner_upgrade_costs' },
        payload => {
          if (typeof onEvent !== 'function') return;
          if (payload.eventType === 'DELETE') {
            onEvent({ type: 'DELETE', costKey: payload.old?.cost_key });
          } else {
            onEvent({
              type: payload.eventType,
              costKey: payload.new?.cost_key,
              entry: normalizePartnerCost(payload.new)
            });
          }
        }
      )
      .subscribe();
  }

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
