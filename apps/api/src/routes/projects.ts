import { CreateProjectSchema, UpdateProjectSchema } from '@service-god/core';
import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { projects } from '../db/schema.js';
import { type AuthVariables, requireAuth } from '../middleware/auth.js';

export const projectsRouter = new Hono<{ Variables: AuthVariables }>();

projectsRouter.use('*', requireAuth);

projectsRouter.get('/', async (c) => {
  const userId = c.get('userId');
  const userProjects = await db.select().from(projects).where(eq(projects.userId, userId));

  return c.json(userProjects);
});

projectsRouter.post('/', async (c) => {
  const userId = c.get('userId');
  const body = await c.req.json();
  const parsed = CreateProjectSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const [project] = await db
    .insert(projects)
    .values({ ...parsed.data, userId })
    .returning();

  return c.json(project, 201);
});

projectsRouter.get('/:id', async (c) => {
  const id = c.req.param('id');
  const userId = c.get('userId');
  const [project] = await db.select().from(projects).where(eq(projects.id, id));

  if (!project) {
    return c.json({ error: 'Project not found' }, 404);
  }

  if (project.userId !== userId) {
    return c.json({ error: 'Forbidden' }, 403);
  }

  return c.json(project);
});

projectsRouter.patch('/:id', async (c) => {
  const id = c.req.param('id');
  const userId = c.get('userId');
  const body = await c.req.json();
  const parsed = UpdateProjectSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const [project] = await db.select().from(projects).where(eq(projects.id, id));

  if (!project) {
    return c.json({ error: 'Project not found' }, 404);
  }

  if (project.userId !== userId) {
    return c.json({ error: 'Forbidden' }, 403);
  }

  const [updated] = await db
    .update(projects)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(projects.id, id))
    .returning();

  if (!updated) {
    return c.json({ error: 'Project not found' }, 404);
  }

  return c.json(updated);
});

projectsRouter.delete('/:id', async (c) => {
  const id = c.req.param('id');
  const userId = c.get('userId');

  const [project] = await db.select().from(projects).where(eq(projects.id, id));

  if (!project) {
    return c.json({ error: 'Project not found' }, 404);
  }

  if (project.userId !== userId) {
    return c.json({ error: 'Forbidden' }, 403);
  }

  const [deleted] = await db.delete(projects).where(eq(projects.id, id)).returning();

  if (!deleted) {
    return c.json({ error: 'Project not found' }, 404);
  }

  return c.json({ deleted: true });
});
