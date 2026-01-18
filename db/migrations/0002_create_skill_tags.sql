-- Create skill_tags table
CREATE TABLE IF NOT EXISTS skill_tags (
  skill_id TEXT NOT NULL,
  tag TEXT NOT NULL,
  PRIMARY KEY (skill_id, tag),
  FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE CASCADE
);

-- Index for tag lookups
CREATE INDEX IF NOT EXISTS idx_skill_tags_tag ON skill_tags(tag);
