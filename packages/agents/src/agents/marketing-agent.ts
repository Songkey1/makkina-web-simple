import { google } from '@ai-sdk/google';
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

  private static createEmptyOutput(): MarketingOutput {
    return {
      strategy: {
        positioning: '',
        keyMessages: [],
        channelIdeas: [],
        launchHooks: [],
      },
    };
  }

  private static isNonEmptyString(value: unknown): value is string {
    return typeof value === 'string' && value.trim().length > 0;
  }

  private static isStringArray(value: unknown): value is string[] {
    return Array.isArray(value) && value.every((item) => MarketingAgent.isNonEmptyString(item));
  }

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

    const emptyOutput = MarketingAgent.createEmptyOutput();

    const userPrompt = `Create a launch-ready marketing strategy for this product.

Product summary:
${input.payload.productSummary}

Target audience:
${input.payload.audience.map((segment) => `- ${segment}`).join('\n')}

${
  input.payload.differentiators?.length
    ? `Differentiators:\n${input.payload.differentiators.map((item) => `- ${item}`).join('\n')}\n\n`
    : ''
}${
  input.payload.channels?.length
    ? `Preferred channels:\n${input.payload.channels.map((channel) => `- ${channel}`).join('\n')}\n\n`
    : ''
}응답 형식 (JSON만, 마크다운 없이):
{
  "strategy": {
    "positioning": "...",
    "keyMessages": ["..."],
    "channelIdeas": ["..."],
    "launchHooks": ["..."]
  }
}`;

    try {
      const model = google(AI_MODELS.GEMINI);
      const result = await this.callLLM(userPrompt, model);

      let parsedData: MarketingOutput;

      try {
        const json: unknown = JSON.parse(result.text);

        if (typeof json !== 'object' || json === null || !('strategy' in json)) {
          throw new Error('Invalid structure');
        }

        const strategy = json.strategy;

        if (typeof strategy !== 'object' || strategy === null) {
          throw new Error('Invalid strategy');
        }

        const record = strategy as Record<string, unknown>;
        const { positioning, keyMessages, channelIdeas, launchHooks } = record;

        if (!MarketingAgent.isNonEmptyString(positioning)) {
          throw new Error('Invalid positioning');
        }

        if (!MarketingAgent.isStringArray(keyMessages)) {
          throw new Error('Invalid keyMessages');
        }

        if (!MarketingAgent.isStringArray(channelIdeas)) {
          throw new Error('Invalid channelIdeas');
        }

        if (!MarketingAgent.isStringArray(launchHooks)) {
          throw new Error('Invalid launchHooks');
        }

        parsedData = {
          strategy: {
            positioning,
            keyMessages,
            channelIdeas,
            launchHooks,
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
            output: { strategy: emptyOutput.strategy },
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
          output: { strategy: parsedData.strategy },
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
        error: error instanceof Error ? error.message : 'Unknown error',
        execution: {
          projectId: input.projectId,
          agentType: this.agentType,
          model: this.config.model,
          input: input.payload,
          output: { strategy: emptyOutput.strategy },
          tokenUsage: { prompt: 0, completion: 0, total: 0 },
          durationMs: Date.now() - start,
        },
      };
    }
  }
}
