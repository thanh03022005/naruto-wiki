// Cloudflare Pages Function: Lưu & đọc câu hỏi Chatbot bằng Cloudflare D1 (binding: DB)
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8'
};

async function ensureTable(db) {
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS chatbot_questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      match_type TEXT NOT NULL DEFAULT 'unanswered',
      bot_answer TEXT DEFAULT '',
      page_path TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'open',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`
  ).run();
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet({ request, env }) {
  if (!env.DB) {
    return new Response(JSON.stringify({ error: 'D1 binding "DB" chưa được cấu hình' }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
  try {
    await ensureTable(env.DB);
    const url = new URL(request.url);
    const showAll = url.searchParams.get('all') === '1';
    const limit = Math.min(200, Math.max(1, Number(url.searchParams.get('limit')) || 100));
    const stmt = showAll
      ? env.DB.prepare('SELECT * FROM chatbot_questions ORDER BY id DESC LIMIT ?').bind(limit)
      : env.DB.prepare("SELECT * FROM chatbot_questions WHERE status = 'open' ORDER BY id ASC LIMIT ?").bind(limit);
    const { results } = await stmt.all();
    return new Response(JSON.stringify(results || []), { status: 200, headers: CORS_HEADERS });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err?.message || err) }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) {
    return new Response(JSON.stringify({ error: 'D1 binding "DB" chưa được cấu hình' }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
  try {
    await ensureTable(env.DB);
    const body = await request.json().catch(() => ({}));
    const question = String(body.question || '').trim().slice(0, 240);
    if (question.length < 3) {
      return new Response(JSON.stringify({ ok: false, reason: 'too_short' }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }
    const matchType = String(body.match_type || 'unanswered').slice(0, 40);
    const botAnswer = String(body.bot_answer || '').slice(0, 400);
    const pagePath = String(body.page_path || '').slice(0, 120);

    await env.DB.prepare(
      'INSERT INTO chatbot_questions (question, match_type, bot_answer, page_path, status) VALUES (?, ?, ?, ?, ?)'
    ).bind(question, matchType, botAnswer, pagePath, 'open').run();

    return new Response(JSON.stringify({ ok: true }), { status: 201, headers: CORS_HEADERS });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err?.message || err) }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
}

export async function onRequestPatch({ request, env }) {
  if (!env.DB) {
    return new Response(JSON.stringify({ error: 'D1 binding "DB" chưa được cấu hình' }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
  try {
    await ensureTable(env.DB);
    const body = await request.json().catch(() => ({}));
    const ids = Array.isArray(body.ids) ? body.ids.map(Number).filter(n => Number.isInteger(n) && n > 0) : [];
    if (!ids.length) {
      return new Response(JSON.stringify({ ok: true, updated: 0 }), { status: 200, headers: CORS_HEADERS });
    }
    const placeholders = ids.map(() => '?').join(',');
    await env.DB.prepare(
      `UPDATE chatbot_questions SET status = 'sent' WHERE id IN (${placeholders})`
    ).bind(...ids).run();
    return new Response(JSON.stringify({ ok: true, updated: ids.length }), { status: 200, headers: CORS_HEADERS });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err?.message || err) }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
}
