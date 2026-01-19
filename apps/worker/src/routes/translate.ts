import { Hono } from 'hono';
import type { Env } from '../types';
import { translateAllUntranslated, translateSingleSkill } from '../services/translate';
import { invalidateCache } from '../services/cache';

const translate = new Hono<{ Bindings: Env }>();

// POST /api/translate - Translate all untranslated skills
translate.post('/', async (c) => {
  const authHeader = c.req.header('Authorization');
  const adminKey = c.env.ADMIN_API_KEY;

  if (adminKey && authHeader !== `Bearer ${adminKey}`) {
    return c.json({ error: { code: 'UNAUTHORIZED', message: 'Invalid admin key' } }, 401);
  }

  if (!c.env.ANTHROPIC_API_KEY) {
    return c.json(
      { error: { code: 'CONFIG_ERROR', message: 'ANTHROPIC_API_KEY not configured' } },
      500
    );
  }

  try {
    const result = await translateAllUntranslated(c.env);

    // Invalidate caches after translation
    await invalidateCache(c.env, 'skills:*');

    return c.json({
      success: true,
      message: 'Translation completed',
      ...result,
    });
  } catch (error) {
    console.error('Translation error:', error);
    return c.json(
      { error: { code: 'TRANSLATION_FAILED', message: 'Failed to translate skills' } },
      500
    );
  }
});

// POST /api/translate/:id - Translate a single skill
translate.post('/:id', async (c) => {
  const authHeader = c.req.header('Authorization');
  const adminKey = c.env.ADMIN_API_KEY;

  if (adminKey && authHeader !== `Bearer ${adminKey}`) {
    return c.json({ error: { code: 'UNAUTHORIZED', message: 'Invalid admin key' } }, 401);
  }

  if (!c.env.ANTHROPIC_API_KEY) {
    return c.json(
      { error: { code: 'CONFIG_ERROR', message: 'ANTHROPIC_API_KEY not configured' } },
      500
    );
  }

  const skillId = c.req.param('id');

  try {
    const result = await translateSingleSkill(c.env, skillId);

    if (!result.success) {
      return c.json(
        { error: { code: 'TRANSLATION_FAILED', message: result.error } },
        400
      );
    }

    // Invalidate cache for this skill
    await invalidateCache(c.env, `skills:detail:${skillId}`);

    return c.json({
      success: true,
      message: `Skill ${skillId} translated successfully`,
    });
  } catch (error) {
    console.error('Translation error:', error);
    return c.json(
      { error: { code: 'TRANSLATION_FAILED', message: 'Failed to translate skill' } },
      500
    );
  }
});

// GET /api/translate/status - Get translation status
translate.get('/status', async (c) => {
  const { results } = await c.env.DB.prepare(
    `SELECT
      COUNT(*) as total,
      SUM(CASE WHEN content IS NOT NULL AND content != '' THEN 1 ELSE 0 END) as has_english,
      SUM(CASE WHEN content_ko IS NOT NULL AND content_ko != '' THEN 1 ELSE 0 END) as has_korean,
      SUM(CASE WHEN content IS NOT NULL AND content != '' AND (content_ko IS NULL OR content_ko = '') THEN 1 ELSE 0 END) as needs_translation
    FROM skills`
  ).all<{ total: number; has_english: number; has_korean: number; needs_translation: number }>();

  const stats = results?.[0] || { total: 0, has_english: 0, has_korean: 0, needs_translation: 0 };

  return c.json({
    total: stats.total,
    hasEnglish: stats.has_english,
    hasKorean: stats.has_korean,
    needsTranslation: stats.needs_translation,
  });
});

export default translate;
