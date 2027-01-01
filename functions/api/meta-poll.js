// Cloudflare Pages Function: Bình chọn Meta Đồng Hành Cộng Đồng trên D1 (binding: DB)
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8'
};

let ready = false;
async function ensureTable(db) {
  if (ready) return;
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS meta_votes (
      stage TEXT NOT NULL,
      voter_id TEXT NOT NULL,
      partner TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (stage, voter_id)
    )`
  ).run();
  ready = true;
}

function jsonResp(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: CORS_HEADERS });
}

async function getPollSummary(db, voterId) {
  const { results } = await db.prepare(
    'SELECT stage, partner, COUNT(*) AS votes FROM meta_votes GROUP BY stage, partner ORDER BY votes DESC'
  ).all();
  const counts = { early: [], mid: [], late: [] };
  for (const r of (results || [])) {
    if (counts[r.stage]) counts[r.stage].push({ partner: r.partner, votes: Number(r.votes) || 0 });
  }
  const myVotes = { early: '', mid: '', late: '' };
  if (voterId) {
    const mine = await db.prepare('SELECT stage, partner FROM meta_votes WHERE voter_id = ?').bind(voterId).all();
    for (const r of (mine.results || [])) {
      if (r.stage in myVotes) myVotes[r.stage] = r.partner;
    }
  }
  return { counts, myVotes };
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) return jsonResp({ error: 'D1 binding "DB" chưa được cấu hình' }, 500);
  try {
    await ensureTable(env.DB);
    const url = new URL(request.url);
    const voterId = String(url.searchParams.get('voter_id') || '').slice(0, 80);
    return jsonResp(await getPollSummary(env.DB, voterId));
  } catch (err) {
    return jsonResp({ error: String(err?.message || err) }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return jsonResp({ error: 'D1 binding "DB" chưa được cấu hình' }, 500);
  try {
    await ensureTable(env.DB);
    const body = await request.json().catch(() => ({}));
    const stage = String(body.stage || '');
    const partner = String(body.partner || '').trim().slice(0, 60);
    const voterId = String(body.voter_id || '').trim().slice(0, 80);
    if (!['early', 'mid', 'late'].includes(stage) || !partner || !voterId) {
      return jsonResp({ error: 'Invalid vote payload' }, 400);
    }
    await env.DB.prepare(
      `INSERT INTO meta_votes (stage, voter_id, partner, updated_at)
       VALUES (?, ?, ?, datetime('now'))
       ON CONFLICT(stage, voter_id) DO UPDATE SET partner=excluded.partner, updated_at=excluded.updated_at`
    ).bind(stage, voterId, partner).run();

    return jsonResp(await getPollSummary(env.DB, voterId));
  } catch (err) {
    return jsonResp({ error: String(err?.message || err) }, 500);
  }
}
