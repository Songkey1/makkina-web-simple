import { AGENT_TYPES, AI_MODELS } from '@service-god/core';
import { BaseAgent } from '../base-agent.js';
import type { AgentInput, AgentOutput } from '../types.js';

export interface MarketingInput extends AgentInput {
  payload: {
    productSummary: string;
    audience: string[];
    differentiators?: string[];
    channels?: string[];
  };
}

export interface MarketingOutput {
  strategy: {
    positioning: string;
    keyMessages: string[];
    channelIdeas: string[];
    launchHooks: string[];
  };
}

export class MarketingAgent extends BaseAgent<MarketingInput, MarketingOutput> {
  readonly agentType = AGENT_TYPES.MARKETING;

  constructor() {
    super({
      model: AI_MODELS.GEMINI,
      systemPrompt: `You are a startup marketing strategist.
Generate launch-ready positioning, key messages, and channel ideas for an MVP.

Respond in JSON only.`,
    });
  }

  async execute(input: MarketingInput): Promise<AgentOutput<MarketingOutput>> {
    const start = Date.now();

    return {
      success: false,
      data: {
        strategy: {
          positioning: '',
          keyMessages: [],
          channelIdeas: [],
          launchHooks: [],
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
