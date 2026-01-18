-- Create bookmarks table
CREATE TABLE IF NOT EXISTS bookmarks (
  skill_id TEXT PRIMARY KEY,
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);
