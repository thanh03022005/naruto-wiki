// Gửi tổng hợp câu hỏi Chatbot mới (status=open) từ Supabase về Discord Webhook mỗi ngày.
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://hgesbulqhkakmrcxehea.supabase.co';
const SUPABASE_KEY = process.env.SUPABASE_ANON_KEY || 'sb_publishable_NngObWFkMZfq1Fn3PYuMbw_znlm41vG';
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL || '';

async function main() {
  if (!DISCORD_WEBHOOK_URL) {
    console.log('DISCORD_WEBHOOK_URL chưa được cấu hình trong GitHub Secrets — bỏ qua gửi.');
    return;
  }

  const headers = {
    apikey: SUPABASE_KEY,
    Authorization: `Bearer ${SUPABASE_KEY}`,
    'Content-Type': 'application/json'
  };

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/chatbot_questions?status=eq.open&order=created_at.asc&limit=100`,
    { headers }
  );
  if (!res.ok) {
    throw new Error(`Supabase fetch failed (${res.status}): ${await res.text()}`);
  }
  const rows = await res.json();
  if (!Array.isArray(rows) || !rows.length) {
    console.log('Không có câu hỏi mới nào hôm nay.');
    return;
  }

  // Gom các câu hỏi trùng nhau
  const counts = new Map();
  for (const r of rows) {
    const q = String(r.question || '').trim();
    if (!q) continue;
    const key = q.toLowerCase();
    if (!counts.has(key)) counts.set(key, { text: q, count: 0, type: r.match_type || 'unanswered' });
    counts.get(key).count++;
  }

  const TAGS = {
    unanswered: '❌ Chưa trả lời được',
    weak_search: '⚠️ Kết quả yếu',
    semantic_guess: '🤔 Bot đoán',
    gem_build_ask: '💎 Hỏi build đá/đồ ĐH',
    partner_build_ask: '⚔️ Hỏi build đồ ĐH'
  };
  const lines = [...counts.values()].map((item, i) => {
    const tag = TAGS[item.type] || '⚠️ Không chắc chắn';
    const rep = item.count > 1 ? ` **(×${item.count})**` : '';
    return `${i + 1}. \`${item.text}\`${rep} — *${tag}*`;
  });

  const header = `📩 **TỔNG HỢP CÂU HỎI CHATBOT MỚI (${rows.length} lượt / ${counts.size} câu riêng biệt)**\n*(Copy các câu bên dưới sang Antigravity và trả lời ngắn để cập nhật vào Wiki nhé!)*\n\n`;
  let chunk = header;
  const payloads = [];
  for (const line of lines) {
    if ((chunk + line + '\n').length > 1900) {
      payloads.push(chunk);
      chunk = '';
    }
    chunk += line + '\n';
  }
  if (chunk.trim()) payloads.push(chunk);

  for (const content of payloads) {
    const dRes = await fetch(DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'Naruto Wiki Chatbot Digest', content })
    });
    if (!dRes.ok) {
      throw new Error(`Discord webhook failed (${dRes.status}): ${await dRes.text()}`);
    }
  }

  // Đánh dấu đã gửi để ngày mai không lặp lại
  const ids = rows.map(r => r.id).filter(Boolean);
  if (ids.length) {
    const uRes = await fetch(
      `${SUPABASE_URL}/rest/v1/chatbot_questions?id=in.(${ids.join(',')})`,
      {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ status: 'sent' })
      }
    );
    if (!uRes.ok) {
      console.warn(`Không đánh dấu được status=sent (${uRes.status})`);
    }
  }
  console.log(`Đã gửi ${rows.length} câu hỏi về Discord thành công.`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
