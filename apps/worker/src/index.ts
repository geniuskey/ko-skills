import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import type { Env } from './types';
import skills from './routes/skills';
import bookmarks from './routes/bookmarks';
import notes from './routes/notes';
import search from './routes/search';
import sync from './routes/sync';
import translate from './routes/translate';
import admin from './routes/admin';
import { handleScheduled } from './scheduled/ingest';

const app = new Hono<{ Bindings: Env }>();

// Middleware
app.use('*', logger());
app.use(
  '*',
  cors({
    origin: ['http://localhost:3000', 'https://ko-skills.pages.dev'],
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
  })
);

// Health check
app.get('/health', (c) => c.json({ status: 'ok', timestamp: new Date().toISOString() }));

// API routes
app.route('/api/skills', skills);
app.route('/api/bookmarks', bookmarks);
app.route('/api/notes', notes);
app.route('/api/search', search);
app.route('/api/sync', sync);
app.route('/api/translate', translate);
app.route('/api/admin', admin);

// 404 handler
app.notFound((c) =>
  c.json({ error: { code: 'NOT_FOUND', message: 'Endpoint not found' } }, 404)
);

// Error handler
app.onError((err, c) => {
  console.error('Unhandled error:', err);
  return c.json(
    {
      error: {
        code: 'INTERNAL_ERROR',
        message: c.env.ENVIRONMENT === 'development' ? err.message : 'Internal server error',
      },
    },
    500
  );
});

export default {
  fetch: app.fetch,
  scheduled: handleScheduled,
};
