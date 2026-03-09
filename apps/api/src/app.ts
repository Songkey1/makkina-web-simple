import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { prettyJSON } from 'hono/pretty-json';
import { env } from './env.js';
import { brainstormRouter } from './routes/brainstorm.js';
import { healthRouter } from './routes/health.js';
import { projectsRouter } from './routes/projects.js';

export function createApp() {
  const app = new Hono();

  app.use('*', logger());
  app.use('*', prettyJSON());
  app.use(
    '/api/*',
    cors({
      origin: env.NODE_ENV === 'production' ? ['https://servicegod.io'] : ['http://localhost:3000'],
      allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization'],
      credentials: true,
    }),
  );

  app.route('/health', healthRouter);
  app.route('/api/projects', projectsRouter);
  app.route('/api/projects', brainstormRouter);

  app.notFound((c) => c.json({ error: 'Not found' }, 404));

  app.onError((err, c) => {
    console.error('Unhandled error:', err);
    return c.json({ error: 'Internal server error' }, 500);
  });

  return app;
}
