import { CreateBrandIdentitySchema } from '@service-god/core';
import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { brandIdentities, projects } from '../db/schema.js';
import { type AuthVariables, requireAuth } from '../middleware/auth.js';

export const brandingRouter = new Hono<{ Variables: AuthVariables }>();

brandingRouter.use('*', requireAuth);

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

brandingRouter.get('/:id/branding', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const [branding] = await db
    .select()
    .from(brandIdentities)
    .where(eq(brandIdentities.projectId, projectId));

  if (!branding) {
    return c.json({ error: 'Brand identity not found' }, 404);
  }

  return c.json(branding);
});

brandingRouter.post('/:id/branding', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const body = await c.req.json();
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const parsed = CreateBrandIdentitySchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const [branding] = await db
    .insert(brandIdentities)
    .values({
      projectId,
      brandNames: parsed.data.brandNames,
      selectedName: parsed.data.selectedName,
      tagline: parsed.data.tagline,
      brandStory: parsed.data.brandStory,
      toneOfVoice: parsed.data.toneOfVoice,
      colorPalette: parsed.data.colorPalette,
      typography: parsed.data.typography,
      logoDirection: parsed.data.logoDirection,
      brandValues: parsed.data.brandValues,
      targetEmotion: parsed.data.targetEmotion,
      generatedBy: parsed.data.generatedBy,
    })
    .onConflictDoUpdate({
      target: brandIdentities.projectId,
      set: {
        brandNames: parsed.data.brandNames,
        selectedName: parsed.data.selectedName,
        tagline: parsed.data.tagline,
        brandStory: parsed.data.brandStory,
        toneOfVoice: parsed.data.toneOfVoice,
        colorPalette: parsed.data.colorPalette,
        typography: parsed.data.typography,
        logoDirection: parsed.data.logoDirection,
        brandValues: parsed.data.brandValues,
        targetEmotion: parsed.data.targetEmotion,
        generatedBy: parsed.data.generatedBy,
      },
    })
    .returning();

  return c.json(branding);
});

brandingRouter.patch('/:id/branding', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const body = await c.req.json();
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const parsed = CreateBrandIdentitySchema.partial().safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const updateData = Object.fromEntries(
    Object.entries(parsed.data).filter(([, value]) => value !== undefined),
  );

  if (Object.keys(updateData).length === 0) {
    return c.json({ error: 'No fields provided for update' }, 400);
  }

  const [branding] = await db
    .update(brandIdentities)
    .set(updateData)
    .where(eq(brandIdentities.projectId, projectId))
    .returning();

  if (!branding) {
    return c.json({ error: 'Brand identity not found' }, 404);
  }

  return c.json(branding);
});
