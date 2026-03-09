import { CreateBrainstormEntrySchema } from '@service-god/core';
import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { brainstormEntries } from '../db/schema.js';

export const brainstormRouter = new Hono();

brainstormRouter.get('/:id/brainstorm', async (c) => {
  const projectId = c.req.param('id');
  const entries = await db
    .select()
    .from(brainstormEntries)
    .where(eq(brainstormEntries.projectId, projectId));

  return c.json(entries);
});

brainstormRouter.post('/:id/brainstorm', async (c) => {
  const projectId = c.req.param('id');
  const body = await c.req.json();
  const parsed = CreateBrainstormEntrySchema.safeParse({ ...body, projectId });

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const [entry] = await db.insert(brainstormEntries).values(parsed.data).returning();
  return c.json(entry, 201);
});

brainstormRouter.delete('/:id/brainstorm/:entryId', async (c) => {
  const entryId = c.req.param('entryId');
  const [deleted] = await db
    .delete(brainstormEntries)
    .where(eq(brainstormEntries.id, entryId))
    .returning();

  if (!deleted) {
    return c.json({ error: 'Entry not found' }, 404);
  }

  return c.json({ deleted: true });
});
