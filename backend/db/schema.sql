-- Cloudflare D1 / SQLite Schema for Raga Magazine (ragamagazine.com)

CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  spotify_playlist_url TEXT DEFAULT '',
  active_issue INTEGER DEFAULT 2,
  updated_at TEXT DEFAULT (datetime('now'))
);

INSERT OR IGNORE INTO site_settings (id, spotify_playlist_url, active_issue) VALUES (1, '', 2);

CREATE TABLE IF NOT EXISTS articles (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  label TEXT DEFAULT 'Independent',
  genre TEXT DEFAULT 'Indie / Raga',
  raga_mood TEXT DEFAULT 'Raga Yaman · Dusk',
  bpm INTEGER DEFAULT 108,
  score REAL DEFAULT 8.5,
  essential INTEGER DEFAULT 0,
  excerpt TEXT NOT NULL,
  body_mdx TEXT NOT NULL,
  cover_url TEXT DEFAULT '/images/album-cover-1.svg',
  spotify_url TEXT DEFAULT '',
  author TEXT DEFAULT 'Raga Editorial Desk',
  sources_json TEXT DEFAULT '[]',
  originality_score REAL DEFAULT 100.0,
  llm_provider TEXT DEFAULT 'manual',
  status TEXT DEFAULT 'draft',
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS top10_votes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  issue_number INTEGER NOT NULL,
  track_title TEXT NOT NULL,
  voter_hash TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now')),
  UNIQUE(issue_number, track_title, voter_hash)
);

CREATE TABLE IF NOT EXISTS event_rsvps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_id TEXT NOT NULL,
  attendee_name TEXT DEFAULT 'Listener',
  attendee_email TEXT DEFAULT '',
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS submissions (
  id TEXT PRIMARY KEY,
  artist TEXT NOT NULL,
  title TEXT NOT NULL,
  format TEXT NOT NULL,
  city TEXT DEFAULT '',
  raga TEXT DEFAULT '',
  link TEXT DEFAULT '',
  notes TEXT DEFAULT '',
  status TEXT DEFAULT 'pending',
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS ai_provider_usage (
  provider TEXT PRIMARY KEY,
  calls_today INTEGER DEFAULT 0,
  exhausted_until TEXT,
  last_error TEXT,
  updated_at TEXT DEFAULT (datetime('now'))
);
