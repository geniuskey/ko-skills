import { Hono } from 'hono';
import { SkillsListQuerySchema } from '@ko-skills/shared';
import type { Env } from '../types';
import { getFromCache, setCache, buildCacheKey } from '../services/cache';

const skills = new Hono<{ Bindings: Env }>();

// GET /api/skills - List skills
skills.get('/', async (c) => {
  const query = c.req.query();
  const parsed = SkillsListQuerySchema.safeParse(query);

  if (!parsed.success) {
    return c.json({ error: { code: 'INVALID_PARAMS', message: parsed.error.message } }, 400);
  }

  const { lang, sort, tag, repo, page, limit } = parsed.data;
  const offset = (page - 1) * limit;

  // Check cache
  const cacheKey = buildCacheKey('skills:list', { lang, sort, tag, repo, page, limit });
  const cached = await getFromCache(c.env, cacheKey);
  if (cached) {
    return c.json(cached);
  }

  // Build query
  let whereClause = '1=1';
  const params: (string | number)[] = [];

  if (lang === 'ko') {
    whereClause += ' AND is_korean = 1';
  }

  if (tag) {
    whereClause += ' AND id IN (SELECT skill_id FROM skill_tags WHERE tag = ?)';
    params.push(tag);
  }

  if (repo) {
    whereClause += ' AND repo_url LIKE ?';
    params.push(`%${repo}%`);
  }

  // Sort
  let orderBy: string;
  switch (sort) {
    case 'recent':
      orderBy = 'created_at DESC';
      break;
    case 'stars':
    default:
      orderBy = 'stars DESC, created_at DESC';
  }

  // Count total
  const countQuery = `SELECT COUNT(*) as total FROM skills WHERE ${whereClause}`;
  const countResult = await c.env.DB.prepare(countQuery).bind(...params).first<{ total: number }>();
  const total = countResult?.total ?? 0;

  // Fetch skills
  const selectQuery = `
    SELECT id, title, title_ko, description, description_ko, source_url, repo_url, author, license, stars,
           last_updated_at, language_declared, is_korean, created_at, updated_at
    FROM skills
    WHERE ${whereClause}
    ORDER BY ${orderBy}
    LIMIT ? OFFSET ?
  `;

  const { results } = await c.env.DB.prepare(selectQuery)
    .bind(...params, limit, offset)
    .all();

  const response = {
    data: results?.map((row) => ({
      ...row,
      is_korean: row.is_korean === 1,
    })) ?? [],
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };

  // Cache response
  await setCache(c.env, cacheKey, response, 300);

  return c.json(response);
});

// GET /api/skills/repos - Get unique repositories with skill counts
// NOTE: This route must be defined BEFORE /:id to avoid "repos" being matched as an ID
skills.get('/repos', async (c) => {
  const cacheKey = 'skills:repos';
  const cached = await getFromCache(c.env, cacheKey);
  if (cached) {
    return c.json(cached);
  }

  const { results } = await c.env.DB.prepare(
    `SELECT repo_url, COUNT(*) as skill_count, SUM(stars) as total_stars
     FROM skills
     WHERE repo_url IS NOT NULL AND is_korean = 1
     GROUP BY repo_url
     ORDER BY total_stars DESC`
  ).all();

  const repos = (results ?? []).map((row: Record<string, unknown>) => {
    const repoUrl = row.repo_url as string;
    const match = repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
    return {
      repo_url: repoUrl,
      repo_name: match ? match[1] : repoUrl,
      skill_count: row.skill_count as number,
      total_stars: row.total_stars as number,
    };
  });

  const response = { data: repos };
  await setCache(c.env, cacheKey, response, 300);

  return c.json(response);
});

// GET /api/skills/:id - Get skill details
skills.get('/:id', async (c) => {
  const id = c.req.param('id');

  // Get skill
  const skill = await c.env.DB.prepare(
    `SELECT id, title, title_ko, description, description_ko, content, content_ko, source_url, repo_url, author, license, stars,
            last_updated_at, language_declared, is_korean, content_hash, created_at, updated_at
     FROM skills WHERE id = ?`
  )
    .bind(id)
    .first();

  if (!skill) {
    return c.json({ error: { code: 'NOT_FOUND', message: 'Skill not found' } }, 404);
  }

  // Get tags
  const { results: tagResults } = await c.env.DB.prepare(
    'SELECT tag FROM skill_tags WHERE skill_id = ?'
  )
    .bind(id)
    .all();
  const tags = tagResults?.map((r) => r.tag as string) ?? [];

  // Check bookmark
  const bookmark = await c.env.DB.prepare('SELECT 1 FROM bookmarks WHERE skill_id = ?')
    .bind(id)
    .first();
  const isBookmarked = !!bookmark;

  // Get notes
  const { results: noteResults } = await c.env.DB.prepare(
    'SELECT id, skill_id, note, created_at, updated_at FROM notes WHERE skill_id = ? ORDER BY created_at DESC'
  )
    .bind(id)
    .all();

  return c.json({
    data: {
      ...skill,
      is_korean: skill.is_korean === 1,
      tags,
      isBookmarked,
      notes: noteResults ?? [],
    },
  });
});

// POST /api/skills/:id/like - Like a skill (increment stars)
skills.post('/:id/like', async (c) => {
  const id = c.req.param('id');

  // Check if skill exists
  const skill = await c.env.DB.prepare('SELECT id, stars FROM skills WHERE id = ?')
    .bind(id)
    .first<{ id: string; stars: number }>();

  if (!skill) {
    return c.json({ error: { code: 'NOT_FOUND', message: 'Skill not found' } }, 404);
  }

  // Increment stars
  await c.env.DB.prepare('UPDATE skills SET stars = stars + 1, updated_at = datetime("now") WHERE id = ?')
    .bind(id)
    .run();

  return c.json({ success: true, stars: skill.stars + 1 });
});

// DELETE /api/skills/:id/like - Unlike a skill (decrement stars)
skills.delete('/:id/like', async (c) => {
  const id = c.req.param('id');

  // Check if skill exists
  const skill = await c.env.DB.prepare('SELECT id, stars FROM skills WHERE id = ?')
    .bind(id)
    .first<{ id: string; stars: number }>();

  if (!skill) {
    return c.json({ error: { code: 'NOT_FOUND', message: 'Skill not found' } }, 404);
  }

  // Decrement stars (minimum 0)
  const newStars = Math.max(0, skill.stars - 1);
  await c.env.DB.prepare('UPDATE skills SET stars = ?, updated_at = datetime("now") WHERE id = ?')
    .bind(newStars, id)
    .run();

  return c.json({ success: true, stars: newStars });
});

export default skills;
