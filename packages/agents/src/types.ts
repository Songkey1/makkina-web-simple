import type { AgentExecution } from '@service-god/core';

export interface AgentConfig {
  model: string;
  maxTokens?: number;
  temperature?: number;
  systemPrompt: string;
}

export interface AgentInput {
  projectId: string;
  payload: Record<string, unknown>;
}

export interface AgentOutput<T = unknown> {
  success: boolean;
  data: T;
  error?: string;
  execution: Omit<AgentExecution, 'id' | 'createdAt'>;
}

export interface IAgent<TInput extends AgentInput = AgentInput, TOutput = unknown> {
  readonly agentType: string;
  readonly config: AgentConfig;
  execute(input: TInput): Promise<AgentOutput<TOutput>>;
}
