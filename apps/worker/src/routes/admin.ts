import { Hono } from 'hono';
import { z } from 'zod';
import type { Env } from '../types';
import { invalidateCache } from '../services/cache';

const admin = new Hono<{ Bindings: Env }>();

const SkillInputSchema = z.object({
  id: z.string().min(1).regex(/^[a-z0-9-]+$/, 'ID must be lowercase alphanumeric with hyphens'),
  title: z.string().min(1),
  title_ko: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  description_ko: z.string().nullable().optional(),
  content: z.string().nullable().optional(),
  content_ko: z.string().nullable().optional(),
  source_url: z.string().url(),
  repo_url: z.string().url().nullable().optional(),
  author: z.string().nullable().optional(),
  license: z.string().nullable().optional(),
  stars: z.number().int().min(0).optional(),
});

const StarsUpdateSchema = z.object({
  stars: z.number().int().min(0),
});

// Middleware: Check admin password
admin.use('*', async (c, next) => {
  const adminPassword = c.env.ADMIN_PASSWORD;

  // Skip auth if no password is set (development)
  if (!adminPassword) {
    return next();
  }

  const authHeader = c.req.header('X-Admin-Password');
  if (authHeader !== adminPassword) {
    return c.json({ error: { code: 'UNAUTHORIZED', message: 'Invalid admin password' } }, 401);
  }

  return next();
});

// POST /api/admin/skills - Create or update a skill
admin.post('/skills', async (c) => {
  const body = await c.req.json();

  const parsed = SkillInputSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: { code: 'VALIDATION_ERROR', message: parsed.error.errors[0].message } },
      400
    );
  }

  const skill = parsed.data;

  try {
    // Check if skill exists
    const existing = await c.env.DB.prepare('SELECT id FROM skills WHERE id = ?')
      .bind(skill.id)
      .first();

    if (existing) {
      // Update existing skill
      await c.env.DB.prepare(
        `UPDATE skills SET
          title = ?,
          title_ko = ?,
          description = ?,
          description_ko = ?,
          content = ?,
          content_ko = ?,
          source_url = ?,
          repo_url = ?,
          author = ?,
          license = ?,
          is_korean = ?,
          updated_at = datetime('now')
        WHERE id = ?`
      )
        .bind(
          skill.title,
          skill.title_ko || null,
          skill.description || null,
          skill.description_ko || null,
          skill.content || null,
          skill.content_ko || null,
          skill.source_url,
          skill.repo_url || null,
          skill.author || null,
          skill.license || null,
          skill.title_ko || skill.content_ko ? 1 : 0,
          skill.id
        )
        .run();

      await invalidateCache(c.env, 'skills:*');

      return c.json({ success: true, message: 'Skill updated', id: skill.id });
    } else {
      // Insert new skill
      await c.env.DB.prepare(
        `INSERT INTO skills (
          id, title, title_ko, description, description_ko,
          content, content_ko, source_url, repo_url, author, license,
          stars, is_korean, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, datetime('now'), datetime('now'))`
      )
        .bind(
          skill.id,
          skill.title,
          skill.title_ko || null,
          skill.description || null,
          skill.description_ko || null,
          skill.content || null,
          skill.content_ko || null,
          skill.source_url,
          skill.repo_url || null,
          skill.author || null,
          skill.license || null,
          skill.title_ko || skill.content_ko ? 1 : 0
        )
        .run();

      await invalidateCache(c.env, 'skills:*');

      return c.json({ success: true, message: 'Skill created', id: skill.id }, 201);
    }
  } catch (error) {
    console.error('Admin skill create/update error:', error);
    return c.json(
      { error: { code: 'DB_ERROR', message: 'Failed to save skill' } },
      500
    );
  }
});

// DELETE /api/admin/skills/:id - Delete a skill
admin.delete('/skills/:id', async (c) => {
  const id = c.req.param('id');

  try {
    // Delete related data first
    await c.env.DB.prepare('DELETE FROM skill_tags WHERE skill_id = ?').bind(id).run();
    await c.env.DB.prepare('DELETE FROM bookmarks WHERE skill_id = ?').bind(id).run();
    await c.env.DB.prepare('DELETE FROM notes WHERE skill_id = ?').bind(id).run();

    // Delete the skill
    const result = await c.env.DB.prepare('DELETE FROM skills WHERE id = ?').bind(id).run();

    if (result.meta.changes === 0) {
      return c.json({ error: { code: 'NOT_FOUND', message: 'Skill not found' } }, 404);
    }

    await invalidateCache(c.env, 'skills:*');

    return c.json({ success: true, message: 'Skill deleted' });
  } catch (error) {
    console.error('Admin skill delete error:', error);
    return c.json(
      { error: { code: 'DB_ERROR', message: 'Failed to delete skill' } },
      500
    );
  }
});

// GET /api/admin/skills - List all skills (for admin)
admin.get('/skills', async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT id, title, title_ko, source_url, is_korean, created_at, updated_at
     FROM skills ORDER BY updated_at DESC`
  ).all();

  return c.json({ data: results || [] });
});

// PATCH /api/admin/skills/:id/stars - Update skill stars
admin.patch('/skills/:id/stars', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();

  const parsed = StarsUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: { code: 'VALIDATION_ERROR', message: parsed.error.errors[0].message } },
      400
    );
  }

  try {
    const result = await c.env.DB.prepare(
      'UPDATE skills SET stars = ?, updated_at = datetime(\'now\') WHERE id = ?'
    )
      .bind(parsed.data.stars, id)
      .run();

    if (result.meta.changes === 0) {
      return c.json({ error: { code: 'NOT_FOUND', message: 'Skill not found' } }, 404);
    }

    await invalidateCache(c.env, 'skills:*');

    return c.json({ success: true, message: 'Stars updated', id, stars: parsed.data.stars });
  } catch (error) {
    console.error('Admin stars update error:', error);
    return c.json(
      { error: { code: 'DB_ERROR', message: 'Failed to update stars' } },
      500
    );
  }
});

// PATCH /api/admin/skills/batch-stars - Batch update stars by repo
admin.patch('/skills/batch-stars', async (c) => {
  const body = await c.req.json();

  const BatchStarsSchema = z.object({
    updates: z.array(z.object({
      repo_url: z.string(),
      stars: z.number().int().min(0),
    })),
  });

  const parsed = BatchStarsSchema.safeParse(body);
  if (!parsed.success) {
    return c.json(
      { error: { code: 'VALIDATION_ERROR', message: parsed.error.errors[0].message } },
      400
    );
  }

  try {
    let updated = 0;
    for (const update of parsed.data.updates) {
      const result = await c.env.DB.prepare(
        'UPDATE skills SET stars = ?, updated_at = datetime(\'now\') WHERE repo_url = ?'
      )
        .bind(update.stars, update.repo_url)
        .run();
      updated += result.meta.changes || 0;
    }

    await invalidateCache(c.env, 'skills:*');

    return c.json({ success: true, message: `Updated ${updated} skills` });
  } catch (error) {
    console.error('Admin batch stars update error:', error);
    return c.json(
      { error: { code: 'DB_ERROR', message: 'Failed to update stars' } },
      500
    );
  }
});

export default admin;
