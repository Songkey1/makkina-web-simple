import { google } from '@ai-sdk/google';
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

  private static createEmptyOutput(): PricingOutput {
    return {
      pricing: {
        recommendedTiers: [],
        rationale: [],
      },
    };
  }

  private static isNonEmptyString(value: unknown): value is string {
    return typeof value === 'string' && value.trim().length > 0;
  }

  private static isStringArray(value: unknown): value is string[] {
    return Array.isArray(value) && value.every((item) => PricingAgent.isNonEmptyString(item));
  }

  private static isPricingTier(
    value: unknown,
  ): value is { name: string; monthlyPrice: number; features: string[] } {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const record = value as Record<string, unknown>;
    return (
      PricingAgent.isNonEmptyString(record.name) &&
      typeof record.monthlyPrice === 'number' &&
      PricingAgent.isStringArray(record.features)
    );
  }

  constructor() {
    super({
      model: AI_MODELS.GEMINI,
      systemPrompt: `You design pragmatic SaaS pricing for early-stage products.
Recommend clear pricing tiers, packaging, and rationale for an MVP launch.

Respond in JSON only.`,
    });
  }

  async execute(input: PricingInput): Promise<AgentOutput<PricingOutput>> {
    const start = Date.now();

    const emptyOutput = PricingAgent.createEmptyOutput();

    const userPrompt = `Create a pricing strategy for this SaaS product.

Product summary:
${input.payload.productSummary}

Target market:
${input.payload.targetMarket}

${
  input.payload.competitors?.length
    ? `Competitors:\n${input.payload.competitors.map((item) => `- ${item}`).join('\n')}\n\n`
    : ''
}${
  input.payload.costAssumptions?.length
    ? `Cost assumptions:\n${input.payload.costAssumptions.map((item) => `- ${item}`).join('\n')}\n\n`
    : ''
}응답 형식 (JSON만, 마크다운 없이):
{
  "pricing": {
    "recommendedTiers": [
      { "name": "...", "monthlyPrice": 0, "features": ["..."] }
    ],
    "rationale": ["..."]
  }
}`;

    try {
      const model = google(AI_MODELS.GEMINI);
      const result = await this.callLLM(userPrompt, model);

      let parsedData: PricingOutput;

      try {
        const json: unknown = JSON.parse(result.text);

        if (typeof json !== 'object' || json === null || !('pricing' in json)) {
          throw new Error('Invalid structure');
        }

        const pricing = json.pricing;

        if (typeof pricing !== 'object' || pricing === null) {
          throw new Error('Invalid pricing');
        }

        const record = pricing as Record<string, unknown>;
        const { recommendedTiers, rationale } = record;

        if (!Array.isArray(recommendedTiers)) {
          throw new Error('Invalid recommendedTiers');
        }

        if (!recommendedTiers.every((tier) => PricingAgent.isPricingTier(tier))) {
          throw new Error('Invalid tier structure');
        }

        if (!PricingAgent.isStringArray(rationale)) {
          throw new Error('Invalid rationale');
        }

        parsedData = {
          pricing: {
            recommendedTiers,
            rationale,
          },
        };
      } catch (error) {
        return {
          success: false,
          data: emptyOutput,
          error: `JSON parsing failed: ${error instanceof Error ? error.message : 'unknown'}`,
          execution: {
            projectId: input.projectId,
            agentType: this.agentType,
            model: this.config.model,
            input: input.payload,
            output: { pricing: emptyOutput.pricing },
            tokenUsage: {
              prompt: result.usage.promptTokens,
              completion: result.usage.completionTokens,
              total: result.usage.totalTokens,
            },
            durationMs: Date.now() - start,
          },
        };
      }

      return {
        success: true,
        data: parsedData,
        execution: {
          projectId: input.projectId,
          agentType: this.agentType,
          model: this.config.model,
          input: input.payload,
          output: { pricing: parsedData.pricing },
          tokenUsage: {
            prompt: result.usage.promptTokens,
            completion: result.usage.completionTokens,
            total: result.usage.totalTokens,
          },
          durationMs: Date.now() - start,
        },
      };
    } catch (error) {
      return {
        success: false,
        data: emptyOutput,
        error: `LLM call failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
        execution: {
          projectId: input.projectId,
          agentType: this.agentType,
          model: this.config.model,
          input: input.payload,
          output: { pricing: emptyOutput.pricing },
          tokenUsage: { prompt: 0, completion: 0, total: 0 },
          durationMs: Date.now() - start,
        },
      };
    }
  }
}
