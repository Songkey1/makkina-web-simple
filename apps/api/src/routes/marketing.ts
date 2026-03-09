import { CreateMarketingAssetSchema } from '@service-god/core';
import { and, eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { marketingAssets, projects } from '../db/schema.js';
import { type AuthVariables, requireAuth } from '../middleware/auth.js';

export const marketingRouter = new Hono<{ Variables: AuthVariables }>();

marketingRouter.use('*', requireAuth);

async function verifyProjectOwnership(projectId: string, userId: string) {
  const [project] = await db.select().from(projects).where(eq(projects.id, projectId));

  if (!project) {
    return { error: 'Project not found', status: 404 as const };
  }

  if (project.userId !== userId) {
    return { error: 'Forbidden', status: 403 as const };
  }

  return { project };
}

marketingRouter.get('/:id/marketing', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const assets = await db
    .select()
    .from(marketingAssets)
    .where(eq(marketingAssets.projectId, projectId));

  return c.json(assets);
});

marketingRouter.post('/:id/marketing', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const body = await c.req.json();
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const parsed = CreateMarketingAssetSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const [asset] = await db
    .insert(marketingAssets)
    .values({
      projectId,
      type: parsed.data.type,
      content: parsed.data.content,
      tone: parsed.data.tone,
      generatedBy: parsed.data.generatedBy,
      version: parsed.data.version,
    })
    .returning();

  return c.json(asset, 201);
});

marketingRouter.delete('/:id/marketing/:assetId', async (c) => {
  const projectId = c.req.param('id');
  const assetId = c.req.param('assetId');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const [deleted] = await db
    .delete(marketingAssets)
    .where(and(eq(marketingAssets.id, assetId), eq(marketingAssets.projectId, projectId)))
    .returning();

  if (!deleted) {
    return c.json({ error: 'Marketing asset not found' }, 404);
  }

  return c.json({ deleted: true });
});
