-- Create skills table
CREATE TABLE IF NOT EXISTS skills (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  source_url TEXT NOT NULL,
  repo_url TEXT,
  author TEXT,
  license TEXT,
  stars INTEGER DEFAULT 0,
  last_updated_at TEXT,
  language_declared TEXT,
  is_korean INTEGER DEFAULT 0,
  quality_score REAL DEFAULT 0,
  content_hash TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_skills_is_korean ON skills(is_korean);
CREATE INDEX IF NOT EXISTS idx_skills_quality_score ON skills(quality_score DESC);
CREATE INDEX IF NOT EXISTS idx_skills_stars ON skills(stars DESC);
CREATE INDEX IF NOT EXISTS idx_skills_last_updated ON skills(last_updated_at DESC);
