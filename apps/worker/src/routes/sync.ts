import { Hono } from 'hono';
import type { Env } from '../types';
import { syncSkillMetadata, ingestSkills } from '../services/ingestion';

const sync = new Hono<{ Bindings: Env }>();

// POST /api/sync/metadata - Sync stars and quality_score only (preserves Korean content)
sync.post('/metadata', async (c) => {
  // Simple API key check for admin operations
  const authHeader = c.req.header('Authorization');
  const adminKey = c.env.ADMIN_API_KEY;

  if (adminKey && authHeader !== `Bearer ${adminKey}`) {
    return c.json({ error: { code: 'UNAUTHORIZED', message: 'Invalid admin key' } }, 401);
  }

  try {
    const result = await syncSkillMetadata(c.env);
    return c.json({
      success: true,
      message: 'Metadata sync completed',
      ...result,
    });
  } catch (error) {
    console.error('Metadata sync error:', error);
    return c.json(
      { error: { code: 'SYNC_FAILED', message: 'Failed to sync metadata' } },
      500
    );
  }
});

// POST /api/sync/full - Full ingestion (WARNING: overwrites non-Korean fields)
sync.post('/full', async (c) => {
  const authHeader = c.req.header('Authorization');
  const adminKey = c.env.ADMIN_API_KEY;

  if (adminKey && authHeader !== `Bearer ${adminKey}`) {
    return c.json({ error: { code: 'UNAUTHORIZED', message: 'Invalid admin key' } }, 401);
  }

  try {
    const result = await ingestSkills(c.env);
    return c.json({
      success: true,
      message: 'Full ingestion completed',
      ...result,
    });
  } catch (error) {
    console.error('Full ingestion error:', error);
    return c.json(
      { error: { code: 'INGESTION_FAILED', message: 'Failed to run full ingestion' } },
      500
    );
  }
});

export default sync;
