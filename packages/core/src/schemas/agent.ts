import { z } from 'zod';

export const TokenUsageSchema = z.object({
  prompt: z.number().int(),
  completion: z.number().int(),
  total: z.number().int(),
});

export const AgentExecutionSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  agentType: z.string(),
  model: z.string(),
  input: z.record(z.unknown()),
  output: z.record(z.unknown()),
  tokenUsage: TokenUsageSchema,
  durationMs: z.number().int().nonnegative(),
  createdAt: z.coerce.date(),
});

export type AgentExecution = z.infer<typeof AgentExecutionSchema>;
export type TokenUsage = z.infer<typeof TokenUsageSchema>;
