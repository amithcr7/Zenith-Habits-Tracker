PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 80),
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT NOT NULL,
  email_verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS profiles (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  avatar_id TEXT NOT NULL DEFAULT 'sun',
  email_notifications INTEGER NOT NULL DEFAULT 0 CHECK(email_notifications IN (0,1)),
  sound_enabled INTEGER NOT NULL DEFAULT 0 CHECK(sound_enabled IN (0,1)),
  sound_id TEXT NOT NULL DEFAULT 'chime' CHECK(sound_id IN ('chime','soft','classic')),
  sound_volume INTEGER NOT NULL DEFAULT 35 CHECK(sound_volume BETWEEN 0 AND 100)
);
CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  title TEXT NOT NULL CHECK(length(title) <= 120),
  message TEXT NOT NULL CHECK(length(message) <= 500),
  read_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS email_tokens (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  purpose TEXT NOT NULL CHECK(purpose IN ('verify')),
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS notifications_user_created ON notifications(user_id, created_at DESC);

-- One JSON document per user holding habits, reflections, focus sessions,
-- notifications, reminder prefs and settings (the shape app.js already uses).
CREATE TABLE IF NOT EXISTS user_data (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  data TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
