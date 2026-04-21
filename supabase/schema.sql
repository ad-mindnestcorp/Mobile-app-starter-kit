-- Mobile Starter Kit Schema
-- Run this in the Supabase SQL editor

-- ─────────────────────────────────────────────
-- Push Notifications
-- ─────────────────────────────────────────────

-- push_tokens: expo push notification tokens per user
CREATE TABLE IF NOT EXISTS push_tokens (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id    UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  token      TEXT        NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, token)
);

-- ─────────────────────────────────────────────
-- Indexes for performance
-- ─────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_push_tokens_user_id ON push_tokens(user_id);

-- ─────────────────────────────────────────────
-- Row Level Security (RLS)
-- Users can only read/write their own rows.
-- The service-role key used by the backend bypasses RLS automatically.
-- ─────────────────────────────────────────────

ALTER TABLE push_tokens ENABLE ROW LEVEL SECURITY;

-- push_tokens policies
CREATE POLICY "push_tokens: select own"  ON push_tokens FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "push_tokens: insert own"  ON push_tokens FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "push_tokens: delete own"  ON push_tokens FOR DELETE USING (auth.uid() = user_id);

-- ─────────────────────────────────────────────
-- Example: Add your own tables below
-- ─────────────────────────────────────────────
-- CREATE TABLE IF NOT EXISTS items (
--   id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
--   user_id     UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
--   name        TEXT        NOT NULL,
--   description TEXT,
--   created_at  TIMESTAMPTZ DEFAULT NOW(),
--   updated_at  TIMESTAMPTZ DEFAULT NOW()
-- );
--
-- CREATE INDEX IF NOT EXISTS idx_items_user_id ON items(user_id);
--
-- ALTER TABLE items ENABLE ROW LEVEL SECURITY;
--
-- CREATE POLICY "items: select own" ON items FOR SELECT USING (auth.uid() = user_id);
-- CREATE POLICY "items: insert own" ON items FOR INSERT WITH CHECK (auth.uid() = user_id);
-- CREATE POLICY "items: update own" ON items FOR UPDATE USING (auth.uid() = user_id);
-- CREATE POLICY "items: delete own" ON items FOR DELETE USING (auth.uid() = user_id);
