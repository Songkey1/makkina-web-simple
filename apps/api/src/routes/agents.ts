import {
  BrainstormAgent,
  type BrainstormInput,
  MarketingAgent,
  type MarketingInput,
  PricingAgent,
  type PricingInput,
  ProductSpecAgent,
  type ProductSpecInput,
} from '@service-god/agents';
import type { AgentExecution } from '@service-god/core';
import { eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { agentExecutions, projects } from '../db/schema.js';
import { type AuthVariables, requireAuth } from '../middleware/auth.js';

type AgentExecutionInsert = Omit<AgentExecution, 'id' | 'createdAt'>;

export const agentsRouter = new Hono<{ Variables: AuthVariables }>();

agentsRouter.use('*', requireAuth);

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

async function logAgentExecution(execution: AgentExecutionInsert) {
  await db.insert(agentExecutions).values({
    projectId: execution.projectId,
    agentType: execution.agentType,
    model: execution.model,
    input: execution.input,
    output: execution.output,
    tokenUsage: execution.tokenUsage,
    durationMs: execution.durationMs,
  });
}

agentsRouter.post('/:id/brainstorm/analyze', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const body = await c.req.json<BrainstormInput['payload']>();
  const agent = new BrainstormAgent();
  const result = await agent.execute({
    projectId,
    payload: {
      rawTexts: body.rawTexts,
      ...(body.existingEntries ? { existingEntries: body.existingEntries } : {}),
    },
  });

  await logAgentExecution(result.execution);

  if (!result.success) {
    return c.json({ success: false, error: result.error }, 500);
  }

  return c.json({ success: true, data: result.data }, 200);
});

agentsRouter.post('/:id/spec/generate', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const body = await c.req.json<ProductSpecInput['payload']>();
  const agent = new ProductSpecAgent();
  const result = await agent.execute({
    projectId,
    payload: {
      projectName: body.projectName,
      brainstormEntries: body.brainstormEntries,
      ...(body.constraints ? { constraints: body.constraints } : {}),
    },
  });

  await logAgentExecution(result.execution);

  if (!result.success) {
    return c.json({ success: false, error: result.error }, 500);
  }

  return c.json({ success: true, data: result.data }, 200);
});

agentsRouter.post('/:id/marketing/generate', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const body = await c.req.json<MarketingInput['payload']>();
  const agent = new MarketingAgent();
  const result = await agent.execute({
    projectId,
    payload: {
      productSummary: body.productSummary,
      audience: body.audience,
      ...(body.differentiators ? { differentiators: body.differentiators } : {}),
      ...(body.channels ? { channels: body.channels } : {}),
    },
  });

  await logAgentExecution(result.execution);

  if (!result.success) {
    return c.json({ success: false, error: result.error }, 500);
  }

  return c.json({ success: true, data: result.data }, 200);
});

agentsRouter.post('/:id/pricing/generate', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const body = await c.req.json<PricingInput['payload']>();
  const agent = new PricingAgent();
  const result = await agent.execute({
    projectId,
    payload: {
      productSummary: body.productSummary,
      targetMarket: body.targetMarket,
      ...(body.competitors ? { competitors: body.competitors } : {}),
      ...(body.costAssumptions ? { costAssumptions: body.costAssumptions } : {}),
    },
  });

  await logAgentExecution(result.execution);

  if (!result.success) {
    return c.json({ success: false, error: result.error }, 500);
  }

  return c.json({ success: true, data: result.data }, 200);
});
