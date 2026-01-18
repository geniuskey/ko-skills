import { Hono } from 'hono';
import { z } from 'zod';
import type { Env } from '../types';

const notes = new Hono<{ Bindings: Env }>();

const NoteBodySchema = z.object({
  note: z.string().min(1).max(10000),
});

// GET /api/notes/:skillId - Get notes for a skill
notes.get('/:skillId', async (c) => {
  const skillId = c.req.param('skillId');

  const { results } = await c.env.DB.prepare(
    'SELECT id, skill_id, note, created_at, updated_at FROM notes WHERE skill_id = ? ORDER BY created_at DESC'
  )
    .bind(skillId)
    .all();

  return c.json({ data: results ?? [] });
});

// POST /api/notes/:skillId - Create or update note
notes.post('/:skillId', async (c) => {
  const skillId = c.req.param('skillId');

  // Check if skill exists
  const skill = await c.env.DB.prepare('SELECT id FROM skills WHERE id = ?').bind(skillId).first();

  if (!skill) {
    return c.json({ error: { code: 'NOT_FOUND', message: 'Skill not found' } }, 404);
  }

  const body = await c.req.json();
  const parsed = NoteBodySchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: { code: 'INVALID_BODY', message: parsed.error.message } }, 400);
  }

  const { note } = parsed.data;

  // Insert new note
  const result = await c.env.DB.prepare(
    `INSERT INTO notes (skill_id, note, created_at, updated_at) VALUES (?, ?, datetime('now'), datetime('now'))`
  )
    .bind(skillId, note)
    .run();

  const newNote = await c.env.DB.prepare(
    'SELECT id, skill_id, note, created_at, updated_at FROM notes WHERE id = ?'
  )
    .bind(result.meta.last_row_id)
    .first();

  return c.json({ data: newNote }, 201);
});

// PUT /api/notes/:noteId - Update note
notes.put('/:noteId', async (c) => {
  const noteId = c.req.param('noteId');

  const body = await c.req.json();
  const parsed = NoteBodySchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: { code: 'INVALID_BODY', message: parsed.error.message } }, 400);
  }

  const { note } = parsed.data;

  const result = await c.env.DB.prepare(
    `UPDATE notes SET note = ?, updated_at = datetime('now') WHERE id = ?`
  )
    .bind(note, noteId)
    .run();

  if (result.meta.changes === 0) {
    return c.json({ error: { code: 'NOT_FOUND', message: 'Note not found' } }, 404);
  }

  const updated = await c.env.DB.prepare(
    'SELECT id, skill_id, note, created_at, updated_at FROM notes WHERE id = ?'
  )
    .bind(noteId)
    .first();

  return c.json({ data: updated });
});

// DELETE /api/notes/:noteId - Delete note
notes.delete('/:noteId', async (c) => {
  const noteId = c.req.param('noteId');

  const result = await c.env.DB.prepare('DELETE FROM notes WHERE id = ?').bind(noteId).run();

  if (result.meta.changes === 0) {
    return c.json({ error: { code: 'NOT_FOUND', message: 'Note not found' } }, 404);
  }

  return c.json({ success: true });
});

export default notes;
