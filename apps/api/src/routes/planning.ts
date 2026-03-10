import { SavePlanningPagesSchema } from '@service-god/core';
import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { planningPages, projects } from '../db/schema.js';
import { type AuthVariables, requireAuth } from '../middleware/auth.js';

export const planningRouter = new Hono<{ Variables: AuthVariables }>();

planningRouter.use('*', requireAuth);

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

planningRouter.get('/:id/planning', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const pages = await db
    .select()
    .from(planningPages)
    .where(eq(planningPages.projectId, projectId))
    .orderBy(planningPages.order);

  return c.json(pages);
});

planningRouter.post('/:id/planning', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const body = await c.req.json();
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const parsed = SavePlanningPagesSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  await db.delete(planningPages).where(eq(planningPages.projectId, projectId));

  if (parsed.data.pages.length === 0) {
    return c.json([]);
  }

  const inserted = await db
    .insert(planningPages)
    .values(
      parsed.data.pages.map((page) => ({
        projectId,
        name: page.name,
        path: page.path,
        purpose: page.purpose,
        keyComponents: page.keyComponents,
        userFlows: page.userFlows,
        conceptNote: page.conceptNote,
        priority: page.priority,
        pageType: page.pageType,
        order: page.order,
        generatedBy: page.generatedBy,
      })),
    )
    .returning();

  return c.json(inserted);
});

planningRouter.delete('/:id/planning/:pageId', async (c) => {
  const projectId = c.req.param('id');
  const pageId = c.req.param('pageId');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  await db.delete(planningPages).where(eq(planningPages.id, pageId));

  return c.json({ success: true });
});
