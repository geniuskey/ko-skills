import { Hono } from 'hono';
import type { Env } from '../types';

const bookmarks = new Hono<{ Bindings: Env }>();

// GET /api/bookmarks - List bookmarks
bookmarks.get('/', async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT b.skill_id, b.created_at as bookmark_created_at,
            s.id, s.title, s.title_ko, s.description, s.description_ko, s.source_url, s.repo_url, s.author, s.license,
            s.stars, s.last_updated_at, s.is_korean
     FROM bookmarks b
     JOIN skills s ON b.skill_id = s.id
     ORDER BY b.created_at DESC`
  ).all();

  const data =
    results?.map((row) => ({
      skill_id: row.skill_id,
      created_at: row.bookmark_created_at,
      skill: {
        id: row.id,
        title: row.title,
        title_ko: row.title_ko,
        description: row.description,
        description_ko: row.description_ko,
        source_url: row.source_url,
        repo_url: row.repo_url,
        author: row.author,
        license: row.license,
        stars: row.stars,
        last_updated_at: row.last_updated_at,
        is_korean: row.is_korean === 1,
      },
    })) ?? [];

  return c.json({ data });
});

// POST /api/bookmarks/:id - Add bookmark
bookmarks.post('/:id', async (c) => {
  const skillId = c.req.param('id');

  // Check if skill exists
  const skill = await c.env.DB.prepare('SELECT id FROM skills WHERE id = ?').bind(skillId).first();

  if (!skill) {
    return c.json({ error: { code: 'NOT_FOUND', message: 'Skill not found' } }, 404);
  }

  // Insert bookmark (ignore if exists)
  await c.env.DB.prepare(
    `INSERT OR IGNORE INTO bookmarks (skill_id, created_at) VALUES (?, datetime('now'))`
  )
    .bind(skillId)
    .run();

  return c.json({ success: true, skill_id: skillId }, 201);
});

// DELETE /api/bookmarks/:id - Remove bookmark
bookmarks.delete('/:id', async (c) => {
  const skillId = c.req.param('id');

  const result = await c.env.DB.prepare('DELETE FROM bookmarks WHERE skill_id = ?')
    .bind(skillId)
    .run();

  if (result.meta.changes === 0) {
    return c.json({ error: { code: 'NOT_FOUND', message: 'Bookmark not found' } }, 404);
  }

  return c.json({ success: true, skill_id: skillId });
});

export default bookmarks;
