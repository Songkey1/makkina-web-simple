import { CreatePricingPlanSchema } from '@service-god/core';
import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { pricingPlans, projects } from '../db/schema.js';
import { type AuthVariables, requireAuth } from '../middleware/auth.js';

export const pricingRouter = new Hono<{ Variables: AuthVariables }>();

pricingRouter.use('*', requireAuth);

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

pricingRouter.get('/:id/pricing', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const [pricingPlan] = await db
    .select()
    .from(pricingPlans)
    .where(eq(pricingPlans.projectId, projectId));

  if (!pricingPlan) {
    return c.json({ error: 'Pricing plan not found' }, 404);
  }

  return c.json(pricingPlan);
});

pricingRouter.post('/:id/pricing', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const body = await c.req.json();
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const parsed = CreatePricingPlanSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.flatten() }, 400);
  }

  const [pricingPlan] = await db
    .insert(pricingPlans)
    .values({
      projectId,
      model: parsed.data.model,
      tiers: parsed.data.tiers,
      rationale: parsed.data.rationale,
    })
    .onConflictDoUpdate({
      target: pricingPlans.projectId,
      set: {
        model: parsed.data.model,
        tiers: parsed.data.tiers,
        rationale: parsed.data.rationale,
      },
    })
    .returning();

  return c.json(pricingPlan);
});
