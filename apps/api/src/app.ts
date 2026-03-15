import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { prettyJSON } from 'hono/pretty-json';
import { auth } from './auth.js';
import { env } from './env.js';
import { agentsRouter } from './routes/agents.js';
import { brainstormRouter } from './routes/brainstorm.js';
import { brandingRouter } from './routes/branding.js';
import { exportRouter } from './routes/export.js';
import { feedbackRouter } from './routes/feedback.js';
import { healthRouter } from './routes/health.js';
import { llmProxyRouter } from './routes/llm-proxy.js';
import { marketingRouter } from './routes/marketing.js';
import { planningRouter } from './routes/planning.js';
import { pricingRouter } from './routes/pricing.js';
import { projectsRouter } from './routes/projects.js';
import { specRouter } from './routes/spec.js';

export function createApp() {
  const app = new Hono();

  app.use('*', logger());
  app.use('*', prettyJSON());
  app.use(
    '/api/*',
    cors({
      origin: [env.WEB_URL],
      allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization'],
      credentials: true,
    }),
  );

  app.on(['POST', 'GET'], '/api/auth/**', (c) => auth.handler(c.req.raw));

  app.route('/health', healthRouter);
  app.route('/api/projects', agentsRouter);
  app.route('/api/projects', brandingRouter);
  app.route('/api/projects', projectsRouter);
  app.route('/api/projects', brainstormRouter);
  app.route('/api/projects', exportRouter);
  app.route('/api/projects', marketingRouter);
  app.route('/api/projects', planningRouter);
  app.route('/api/projects', pricingRouter);
  app.route('/api/projects', specRouter);
  app.route('/api/feedback', feedbackRouter);
  app.route('/api/llm', llmProxyRouter);

  app.notFound((c) => c.json({ error: 'Not found' }, 404));

  app.onError((err, c) => {
    console.error('Unhandled error:', err);
    return c.json({ error: 'Internal server error' }, 500);
  });

  return app;
}
