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
    if (!counts.has(key)) {
      counts.set(key, {
        text: q,
        count: 0,
        type: r.match_type || 'unanswered',
        answer: String(r.bot_answer || '').replace(/\s+/g, ' ').trim()
      });
    }
    counts.get(key).count++;
    if (!counts.get(key).answer && r.bot_answer) {
      counts.get(key).answer = String(r.bot_answer).replace(/\s+/g, ' ').trim();
    }
  }

  const TAGS = {
    unanswered: '❌ Chưa trả lời được',
    weak_search: '⚠️ Kết quả yếu (không chắc)',
    semantic_guess: '🤔 Bot đoán (không chắc)',
    gem_build_ask: '💎 Hỏi build đá/đồ ĐH',
    partner_build_ask: '⚔️ Hỏi build đồ ĐH',
    search: '📖 Tìm từ Wiki',
    answered: '✅ Đã trả lời'
  };
  const UNCERTAIN = new Set(['unanswered', 'weak_search', 'semantic_guess']);

  const fmtItem = (item, i) => {
    const tag = TAGS[item.type] || '⚠️ Khác';
    const rep = item.count > 1 ? ` **(×${item.count})**` : '';
    const ansSnippet = item.answer
      ? `\n   ↳ *Bot trả lời:* ${item.answer.length > 180 ? item.answer.slice(0, 177) + '…' : item.answer}`
      : '';
    return `${i + 1}. \`${item.text}\`${rep} — *${tag}*${ansSnippet}`;
  };

  const allItems = [...counts.values()];
  const uncertainItems = allItems.filter(x => UNCERTAIN.has(x.type));
  const answeredItems = allItems.filter(x => !UNCERTAIN.has(x.type));

  const sections = [];
  if (uncertainItems.length) {
    sections.push(`🚨 **CẦN LƯU Ý — CHƯA TRẢ LỜI ĐƯỢC / KHÔNG CHẮC CHẮN (${uncertainItems.length})**\n` + uncertainItems.map(fmtItem).join('\n'));
  }
  if (answeredItems.length) {
    sections.push(`✅ **CÁC CÂU ĐÃ TRẢ LỜI TRONG NGÀY (${answeredItems.length})**\n` + answeredItems.map(fmtItem).join('\n'));
  }

  const header = `📩 **TỔNG HỢP TẤT CẢ CÂU HỎI CHATBOT TRONG NGÀY (${rows.length} lượt / ${allItems.length} câu)**\n*(Ưu tiên kiểm tra mục 🚨 ở trên nếu bot trả lời chưa đúng ý nhé!)*\n\n`;
  let chunk = header;
  const payloads = [];
  for (const line of sections.join('\n\n').split('\n')) {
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
