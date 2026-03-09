import { BrainstormEntrySchema, CreateBrainstormEntrySchema } from '@service-god/core';
import { and, eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { brainstormEntries, projects } from '../db/schema.js';
import { type AuthVariables, requireAuth } from '../middleware/auth.js';

export const brainstormRouter = new Hono<{ Variables: AuthVariables }>();

brainstormRouter.use('*', requireAuth);

const UpdateBrainstormEntrySchema = BrainstormEntrySchema.pick({
  rawText: true,
  category: true,
  order: true,
}).partial();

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

brainstormRouter.get('/:id/brainstorm', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const entries = await db
    .select()
    .from(brainstormEntries)
    .where(eq(brainstormEntries.projectId, projectId));

  return c.json(entries);
});

brainstormRouter.post('/:id/brainstorm', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const body = await c.req.json();
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const parsed = CreateBrainstormEntrySchema.safeParse({ ...body, projectId });

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const [entry] = await db.insert(brainstormEntries).values(parsed.data).returning();
  return c.json(entry, 201);
});

brainstormRouter.patch('/:id/brainstorm/:entryId', async (c) => {
  const projectId = c.req.param('id');
  const entryId = c.req.param('entryId');
  const userId = c.get('userId');
  const body = await c.req.json();
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const parsed = UpdateBrainstormEntrySchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  if (Object.keys(parsed.data).length === 0) {
    return c.json({ error: 'No valid fields provided' }, 400);
  }

  const [updated] = await db
    .update(brainstormEntries)
    .set(parsed.data)
    .where(and(eq(brainstormEntries.id, entryId), eq(brainstormEntries.projectId, projectId)))
    .returning();

  if (!updated) {
    return c.json({ error: 'Entry not found' }, 404);
  }

  return c.json(updated);
});

brainstormRouter.delete('/:id/brainstorm/:entryId', async (c) => {
  const projectId = c.req.param('id');
  const entryId = c.req.param('entryId');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const [deleted] = await db
    .delete(brainstormEntries)
    .where(and(eq(brainstormEntries.id, entryId), eq(brainstormEntries.projectId, projectId)))
    .returning();

  if (!deleted) {
    return c.json({ error: 'Entry not found' }, 404);
  }

  return c.json({ deleted: true });
});
