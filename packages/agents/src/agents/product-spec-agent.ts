import { AGENT_TYPES, AI_MODELS } from '@service-god/core';
import { BaseAgent } from '../base-agent.js';
import type { AgentInput, AgentOutput } from '../types.js';

export interface ProductSpecInput extends AgentInput {
  payload: {
    projectName: string;
    brainstormEntries: Array<{ category: string; text: string }>;
    constraints?: string[];
  };
}

export interface ProductSpecOutput {
  spec: {
    summary: string;
    targetUsers: string[];
    coreProblems: string[];
    coreFeatures: string[];
    assumptions: string[];
  };
}

export class ProductSpecAgent extends BaseAgent<ProductSpecInput, ProductSpecOutput> {
  readonly agentType = AGENT_TYPES.PRODUCT_SPEC;

  constructor() {
    super({
      model: AI_MODELS.CLAUDE_SONNET,
      systemPrompt: `You turn validated brainstorming notes into a concise MVP product specification.
Identify the target users, the problem being solved, core features, and key assumptions.

Respond in JSON only.`,
    });
  }

  async execute(input: ProductSpecInput): Promise<AgentOutput<ProductSpecOutput>> {
    const start = Date.now();

    return {
      success: false,
      data: {
        spec: {
          summary: '',
          targetUsers: [],
          coreProblems: [],
          coreFeatures: [],
          assumptions: [],
        },
      },
      error: 'Not yet implemented - Phase 2',
      execution: {
        projectId: input.projectId,
        agentType: this.agentType,
        model: this.config.model,
        input: input.payload,
        output: {},
        tokenUsage: { prompt: 0, completion: 0, total: 0 },
        durationMs: Date.now() - start,
      },
    };
  }
}
