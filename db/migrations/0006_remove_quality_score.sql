-- Remove quality_score and reset stars for like system
-- stars will now be managed as user likes on ko-skills

-- Create new table without quality_score
CREATE TABLE skills_new (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  title_ko TEXT,
  description TEXT,
  description_ko TEXT,
  content_ko TEXT,
  source_url TEXT NOT NULL,
  repo_url TEXT,
  author TEXT,
  license TEXT,
  stars INTEGER DEFAULT 0,
  last_updated_at TEXT,
  language_declared TEXT,
  is_korean INTEGER DEFAULT 0,
  content_hash TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Copy data (reset stars to 0)
INSERT INTO skills_new (id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, stars, last_updated_at, language_declared, is_korean, content_hash, created_at, updated_at)
SELECT id, title, title_ko, description, description_ko, content_ko, source_url, repo_url, author, license, 0, last_updated_at, language_declared, is_korean, content_hash, created_at, updated_at
FROM skills;

-- Drop old table and rename new one
DROP TABLE skills;
ALTER TABLE skills_new RENAME TO skills;
