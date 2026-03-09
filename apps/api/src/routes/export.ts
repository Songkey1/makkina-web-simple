import { CreateExportDocumentSchema } from '@service-god/core';
import { and, eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { exportDocuments, projects } from '../db/schema.js';
import { type AuthVariables, requireAuth } from '../middleware/auth.js';

export const exportRouter = new Hono<{ Variables: AuthVariables }>();

exportRouter.use('*', requireAuth);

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

exportRouter.post('/:id/export', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const body = await c.req.json();
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const parsed = CreateExportDocumentSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const [document] = await db
    .insert(exportDocuments)
    .values({
      projectId,
      format: parsed.data.format,
      sections: parsed.data.sections,
    })
    .returning();

  return c.json(document, 201);
});

exportRouter.get('/:id/export/:docId', async (c) => {
  const projectId = c.req.param('id');
  const docId = c.req.param('docId');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const [document] = await db
    .select()
    .from(exportDocuments)
    .where(and(eq(exportDocuments.id, docId), eq(exportDocuments.projectId, projectId)));

  if (!document) {
    return c.json({ error: 'Export document not found' }, 404);
  }

  return c.json(document);
});
