import { AGENT_TYPES, AI_MODELS } from '@service-god/core';
import { BaseAgent } from '../base-agent.js';
import type { AgentInput, AgentOutput } from '../types.js';

export interface PricingInput extends AgentInput {
  payload: {
    productSummary: string;
    targetMarket: string;
    competitors?: string[];
    costAssumptions?: string[];
  };
}

export interface PricingOutput {
  pricing: {
    recommendedTiers: Array<{
      name: string;
      monthlyPrice: number;
      features: string[];
    }>;
    rationale: string[];
  };
}

export class PricingAgent extends BaseAgent<PricingInput, PricingOutput> {
  readonly agentType = AGENT_TYPES.PRICING;

  constructor() {
    super({
      model: AI_MODELS.GPT,
      systemPrompt: `You design pragmatic SaaS pricing for early-stage products.
Recommend clear pricing tiers, packaging, and rationale for an MVP launch.

Respond in JSON only.`,
    });
  }

  async execute(input: PricingInput): Promise<AgentOutput<PricingOutput>> {
    const start = Date.now();

    return {
      success: false,
      data: {
        pricing: {
          recommendedTiers: [],
          rationale: [],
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
