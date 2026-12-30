// Cloudflare Pages Function: Đồng bộ toàn bộ dữ liệu Wiki & Nhiệm vụ qua Cloudflare D1 (binding: DB)
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8'
};

let tablesReady = false;
async function ensureTables(db) {
  if (tablesReady) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS quest_guides (
      quest_id TEXT PRIMARY KEY,
      steps TEXT DEFAULT '',
      note TEXT DEFAULT '',
      videos TEXT DEFAULT '[]',
      updated_by TEXT DEFAULT 'Ẩn danh',
      version INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS quest_guide_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quest_id TEXT NOT NULL,
      steps TEXT DEFAULT '',
      note TEXT DEFAULT '',
      videos TEXT DEFAULT '[]',
      updated_by TEXT DEFAULT 'Ẩn danh',
      version INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS quest_feedback (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quest_id TEXT,
      category TEXT DEFAULT 'tip',
      message TEXT NOT NULL,
      sender TEXT DEFAULT 'Ẩn danh',
      status TEXT DEFAULT 'open',
      reply TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS quest_overrides (
      quest_id TEXT PRIMARY KEY,
      title TEXT,
      description TEXT,
      counter TEXT,
      edited INTEGER DEFAULT 1,
      rewards TEXT DEFAULT '[]',
      rewards_note TEXT DEFAULT '',
      updated_by TEXT DEFAULT 'Ẩn danh',
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS partner_upgrade_costs (
      cost_key TEXT PRIMARY KEY,
      kind TEXT DEFAULT 'tier',
      tier TEXT DEFAULT 'S',
      character_name TEXT DEFAULT '',
      tiers TEXT DEFAULT '[]',
      updated_by TEXT DEFAULT 'Ẩn danh',
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`)
  ]);
  tablesReady = true;
}

function jsonResp(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: CORS_HEADERS });
}

function parseJsonCol(val, fallback) {
  if (typeof val !== 'string') return val ?? fallback;
  try { return JSON.parse(val); } catch { return fallback; }
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return jsonResp({ error: 'D1 binding "DB" chưa được cấu hình' }, 500);
  try {
    await ensureTables(env.DB);
    const url = new URL(request.url);
    const op = url.searchParams.get('op');

    if (op === 'guides') {
      const { results } = await env.DB.prepare('SELECT * FROM quest_guides').all();
      return jsonResp((results || []).map(r => ({ ...r, videos: parseJsonCol(r.videos, []) })));
    }
    if (op === 'history') {
      const qid = url.searchParams.get('quest_id') || '';
      const { results } = await env.DB.prepare(
        'SELECT * FROM quest_guide_history WHERE quest_id = ? ORDER BY id DESC LIMIT 20'
      ).bind(qid).all();
      return jsonResp((results || []).map(r => ({ ...r, videos: parseJsonCol(r.videos, []) })));
    }
    if (op === 'feedback') {
      const { results } = await env.DB.prepare(
        'SELECT * FROM quest_feedback ORDER BY id DESC LIMIT 200'
      ).all();
      return jsonResp(results || []);
    }
    if (op === 'overrides') {
      const { results } = await env.DB.prepare('SELECT * FROM quest_overrides').all();
      return jsonResp((results || []).map(r => ({
        ...r,
        edited: Boolean(r.edited),
        rewards: parseJsonCol(r.rewards, [])
      })));
    }
    if (op === 'partner_costs') {
      const { results } = await env.DB.prepare('SELECT * FROM partner_upgrade_costs').all();
      return jsonResp((results || []).map(r => ({ ...r, tiers: parseJsonCol(r.tiers, []) })));
    }
    return jsonResp({ error: 'Unknown op' }, 400);
  } catch (err) {
    return jsonResp({ error: String(err?.message || err) }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return jsonResp({ error: 'D1 binding "DB" chưa được cấu hình' }, 500);
  try {
    await ensureTables(env.DB);
    const url = new URL(request.url);
    const op = url.searchParams.get('op');
    const body = await request.json().catch(() => ({}));
    const nowIso = new Date().toISOString();

    if (op === 'save_guide') {
      const questId = String(body.quest_id || '');
      const expectedVersion = Number(body.expected_version) || 0;
      const force = Boolean(body.force);
      const current = await env.DB.prepare('SELECT * FROM quest_guides WHERE quest_id = ?').bind(questId).first();
      const serverVersion = current ? (Number(current.version) || 1) : 0;
      if (!force && serverVersion > expectedVersion) {
        return jsonResp({ conflict: true, latest: { ...current, videos: parseJsonCol(current.videos, []) } });
      }
      const nextVersion = serverVersion + 1;
      const steps = String(body.steps || '');
      const note = String(body.note || '');
      const videosJson = JSON.stringify(Array.isArray(body.videos) ? body.videos : []);
      const updatedBy = String(body.updated_by || 'Ẩn danh').trim() || 'Ẩn danh';

      await env.DB.prepare(
        `INSERT INTO quest_guides (quest_id, steps, note, videos, updated_by, version, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(quest_id) DO UPDATE SET
           steps=excluded.steps, note=excluded.note, videos=excluded.videos,
           updated_by=excluded.updated_by, version=excluded.version, updated_at=excluded.updated_at`
      ).bind(questId, steps, note, videosJson, updatedBy, nextVersion, nowIso).run();

      await env.DB.prepare(
        `INSERT INTO quest_guide_history (quest_id, steps, note, videos, updated_by, version, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      ).bind(questId, steps, note, videosJson, updatedBy, nextVersion, nowIso).run();

      const saved = await env.DB.prepare('SELECT * FROM quest_guides WHERE quest_id = ?').bind(questId).first();
      return jsonResp({ conflict: false, entry: { ...saved, videos: parseJsonCol(saved?.videos, []) } });
    }

    if (op === 'submit_feedback') {
      const questId = body.quest_id ? String(body.quest_id) : null;
      const category = String(body.category || 'tip');
      const message = String(body.message || '').trim();
      const sender = String(body.sender || 'Ẩn danh').trim() || 'Ẩn danh';
      const info = await env.DB.prepare(
        `INSERT INTO quest_feedback (quest_id, category, message, sender, status, reply, created_at, updated_at)
         VALUES (?, ?, ?, ?, 'open', '', ?, ?)`
      ).bind(questId, category, message, sender, nowIso, nowIso).run();
      const row = await env.DB.prepare('SELECT * FROM quest_feedback WHERE id = ?')
        .bind(info.meta?.last_row_id).first();
      return jsonResp(row, 201);
    }

    if (op === 'save_override') {
      const questId = String(body.quest_id || '');
      const title = typeof body.title === 'string' ? body.title.trim() : null;
      const desc = typeof body.description === 'string' ? body.description.trim() : null;
      const counter = typeof body.counter === 'string' ? body.counter.trim() : null;
      const edited = body.edited === false ? 0 : 1;
      const rewardsJson = JSON.stringify(Array.isArray(body.rewards) ? body.rewards : []);
      const rewardsNote = typeof body.rewards_note === 'string' ? body.rewards_note.trim() : '';
      const updatedBy = String(body.updated_by || 'Ẩn danh').trim() || 'Ẩn danh';

      await env.DB.prepare(
        `INSERT INTO quest_overrides (quest_id, title, description, counter, edited, rewards, rewards_note, updated_by, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(quest_id) DO UPDATE SET
           title=excluded.title, description=excluded.description, counter=excluded.counter,
           edited=excluded.edited, rewards=excluded.rewards, rewards_note=excluded.rewards_note,
           updated_by=excluded.updated_by, updated_at=excluded.updated_at`
      ).bind(questId, title, desc, counter, edited, rewardsJson, rewardsNote, updatedBy, nowIso).run();

      const row = await env.DB.prepare('SELECT * FROM quest_overrides WHERE quest_id = ?').bind(questId).first();
      return jsonResp({ ...row, edited: Boolean(row?.edited), rewards: parseJsonCol(row?.rewards, []) });
    }

    if (op === 'save_partner_cost') {
      const costKey = String(body.cost_key || '');
      const kind = String(body.kind || 'tier');
      const tier = String(body.tier || 'S');
      const charName = String(body.character_name || '');
      const tiersJson = JSON.stringify(Array.isArray(body.tiers) ? body.tiers : []);
      const updatedBy = String(body.updated_by || 'Ẩn danh').trim() || 'Ẩn danh';

      await env.DB.prepare(
        `INSERT INTO partner_upgrade_costs (cost_key, kind, tier, character_name, tiers, updated_by, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(cost_key) DO UPDATE SET
           kind=excluded.kind, tier=excluded.tier, character_name=excluded.character_name,
           tiers=excluded.tiers, updated_by=excluded.updated_by, updated_at=excluded.updated_at`
      ).bind(costKey, kind, tier, charName, tiersJson, updatedBy, nowIso).run();

      const row = await env.DB.prepare('SELECT * FROM partner_upgrade_costs WHERE cost_key = ?').bind(costKey).first();
      return jsonResp({ ...row, tiers: parseJsonCol(row?.tiers, []) });
    }

    return jsonResp({ error: 'Unknown op' }, 400);
  } catch (err) {
    return jsonResp({ error: String(err?.message || err) }, 500);
  }
}

export async function onRequestPatch({ request, env }) {
  if (!env.DB) return jsonResp({ error: 'D1 binding "DB" chưa được cấu hình' }, 500);
  try {
    await ensureTables(env.DB);
    const url = new URL(request.url);
    const op = url.searchParams.get('op');
    const body = await request.json().catch(() => ({}));
    if (op === 'update_feedback') {
      const id = Number(body.id);
      const nowIso = new Date().toISOString();
      const cur = await env.DB.prepare('SELECT * FROM quest_feedback WHERE id = ?').bind(id).first();
      if (!cur) return jsonResp({ error: 'Not found' }, 404);
      const status = typeof body.status === 'string' ? body.status : cur.status;
      const reply = typeof body.reply === 'string' ? body.reply.trim() : cur.reply;
      await env.DB.prepare('UPDATE quest_feedback SET status = ?, reply = ?, updated_at = ? WHERE id = ?')
        .bind(status, reply, nowIso, id).run();
      const updated = await env.DB.prepare('SELECT * FROM quest_feedback WHERE id = ?').bind(id).first();
      return jsonResp(updated);
    }
    return jsonResp({ error: 'Unknown op' }, 400);
  } catch (err) {
    return jsonResp({ error: String(err?.message || err) }, 500);
  }
}

export async function onRequestDelete({ request, env }) {
  if (!env.DB) return jsonResp({ error: 'D1 binding "DB" chưa được cấu hình' }, 500);
  try {
    await ensureTables(env.DB);
    const url = new URL(request.url);
    const op = url.searchParams.get('op');
    const body = await request.json().catch(() => ({}));
    const nowIso = new Date().toISOString();

    if (op === 'delete_guide') {
      const questId = String(body.quest_id || '');
      const deletedBy = String(body.deleted_by || 'Ẩn danh');
      const cur = await env.DB.prepare('SELECT * FROM quest_guides WHERE quest_id = ?').bind(questId).first();
      if (cur) {
        await env.DB.prepare(
          `INSERT INTO quest_guide_history (quest_id, steps, note, videos, updated_by, version, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        ).bind(questId, cur.steps || '', cur.note || '', cur.videos || '[]', `${deletedBy} (trước khi xóa)`, Number(cur.version) || 1, nowIso).run();
      }
      await env.DB.prepare('DELETE FROM quest_guides WHERE quest_id = ?').bind(questId).run();
      return jsonResp({ ok: true });
    }
    if (op === 'delete_feedback') {
      await env.DB.prepare('DELETE FROM quest_feedback WHERE id = ?').bind(Number(body.id)).run();
      return jsonResp({ ok: true });
    }
    if (op === 'delete_override') {
      await env.DB.prepare('DELETE FROM quest_overrides WHERE quest_id = ?').bind(String(body.quest_id || '')).run();
      return jsonResp({ ok: true });
    }
    if (op === 'delete_partner_cost') {
      await env.DB.prepare('DELETE FROM partner_upgrade_costs WHERE cost_key = ?').bind(String(body.cost_key || '')).run();
      return jsonResp({ ok: true });
    }
    return jsonResp({ error: 'Unknown op' }, 400);
  } catch (err) {
    return jsonResp({ error: String(err?.message || err) }, 500);
  }
}
