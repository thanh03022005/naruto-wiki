-- Schema Cloudflare D1 cho câu hỏi Chatbot Naruto Wiki
CREATE TABLE IF NOT EXISTS chatbot_questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  question TEXT NOT NULL,
  match_type TEXT NOT NULL DEFAULT 'unanswered',
  bot_answer TEXT DEFAULT '',
  page_path TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_chatbot_questions_status_created
  ON chatbot_questions (status, created_at);
