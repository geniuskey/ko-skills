import { Hono } from 'hono';
import { SearchQuerySchema } from '@ko-skills/shared';
import type { Env } from '../types';

const search = new Hono<{ Bindings: Env }>();

// GET /api/search - Search skills
search.get('/', async (c) => {
  const query = c.req.query();
  const parsed = SearchQuerySchema.safeParse(query);

  if (!parsed.success) {
    return c.json({ error: { code: 'INVALID_PARAMS', message: parsed.error.message } }, 400);
  }

  const { q, page, limit } = parsed.data;
  const offset = (page - 1) * limit;

  // Search in title and description using LIKE
  // For better search, consider FTS5 extension
  const searchPattern = `%${q}%`;

  // Count total matches
  const countResult = await c.env.DB.prepare(
    `SELECT COUNT(*) as total FROM skills
     WHERE is_korean = 1 AND (title LIKE ? OR title_ko LIKE ? OR description LIKE ? OR description_ko LIKE ?)`
  )
    .bind(searchPattern, searchPattern, searchPattern, searchPattern)
    .first<{ total: number }>();

  const total = countResult?.total ?? 0;

  // Fetch matching skills
  const { results } = await c.env.DB.prepare(
    `SELECT id, title, title_ko, description, description_ko, source_url, repo_url, author, license, stars,
            last_updated_at, is_korean, created_at, updated_at
     FROM skills
     WHERE is_korean = 1 AND (title LIKE ? OR title_ko LIKE ? OR description LIKE ? OR description_ko LIKE ?)
     ORDER BY stars DESC, created_at DESC
     LIMIT ? OFFSET ?`
  )
    .bind(searchPattern, searchPattern, searchPattern, searchPattern, limit, offset)
    .all();

  return c.json({
    data:
      results?.map((row) => ({
        ...row,
        is_korean: row.is_korean === 1,
      })) ?? [],
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
    query: q,
  });
});

export default search;
