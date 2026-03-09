import { CreateProductSpecSchema } from '@service-god/core';
import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { productSpecs, projects } from '../db/schema.js';
import { type AuthVariables, requireAuth } from '../middleware/auth.js';

export const specRouter = new Hono<{ Variables: AuthVariables }>();

specRouter.use('*', requireAuth);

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

specRouter.get('/:id/spec', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const [spec] = await db.select().from(productSpecs).where(eq(productSpecs.projectId, projectId));

  if (!spec) {
    return c.json({ error: 'Spec not found' }, 404);
  }

  return c.json(spec);
});

specRouter.post('/:id/spec', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const body = await c.req.json();
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const parsed = CreateProductSpecSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const [spec] = await db
    .insert(productSpecs)
    .values({
      projectId,
      features: parsed.data.features,
      userStories: parsed.data.userStories,
      mvpScope: parsed.data.mvpScope,
      priorityMatrix: parsed.data.priorityMatrix,
      generatedBy: parsed.data.generatedBy,
    })
    .onConflictDoUpdate({
      target: productSpecs.projectId,
      set: {
        features: parsed.data.features,
        userStories: parsed.data.userStories,
        mvpScope: parsed.data.mvpScope,
        priorityMatrix: parsed.data.priorityMatrix,
        generatedBy: parsed.data.generatedBy,
      },
    })
    .returning();

  return c.json(spec);
});
