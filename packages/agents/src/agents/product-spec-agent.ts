import { anthropic } from '@ai-sdk/anthropic';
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

    const userPrompt = `다음 브레인스토밍 데이터를 분석하여 MVP 제품 스펙을 작성하세요.

프로젝트명: ${input.payload.projectName}

브레인스토밍 항목:
${input.payload.brainstormEntries.map((entry) => `- [${entry.category}] ${entry.text}`).join('\n')}

${
  input.payload.constraints?.length
    ? `제약사항:\n${input.payload.constraints.map((constraint) => `- ${constraint}`).join('\n')}`
    : ''
}

응답 형식 (JSON만, 마크다운 없이):
{
  "spec": {
    "summary": "MVP 한 줄 설명",
    "targetUsers": ["타겟 사용자 1", "타겟 사용자 2"],
    "coreProblems": ["핵심 문제 1", "핵심 문제 2"],
    "coreFeatures": ["핵심 기능 1", "핵심 기능 2"],
    "assumptions": ["가정 1", "가정 2"]
  }
}`;

    const emptySpec: ProductSpecOutput = {
      spec: {
        summary: '',
        targetUsers: [],
        coreProblems: [],
        coreFeatures: [],
        assumptions: [],
      },
    };

    const isStringArray = (value: unknown): value is string[] =>
      Array.isArray(value) && value.every((item) => typeof item === 'string');

    try {
      const model = anthropic(AI_MODELS.CLAUDE_SONNET);
      const result = await this.callLLM(userPrompt, model);

      let parsedData: ProductSpecOutput;

      try {
        const json: unknown = JSON.parse(result.text);

        if (typeof json !== 'object' || json === null || !('spec' in json)) {
          throw new Error('Invalid structure');
        }

        const specValue = json.spec;
        if (typeof specValue !== 'object' || specValue === null) {
          throw new Error('Invalid spec object');
        }

        const specRecord = specValue as Record<string, unknown>;
        const { summary, targetUsers, coreProblems, coreFeatures, assumptions } = specRecord;

        if (typeof summary !== 'string' || summary.trim().length === 0) {
          throw new Error('Invalid summary');
        }

        if (!isStringArray(targetUsers)) {
          throw new Error('Invalid targetUsers');
        }

        if (!isStringArray(coreProblems)) {
          throw new Error('Invalid coreProblems');
        }

        if (!isStringArray(coreFeatures)) {
          throw new Error('Invalid coreFeatures');
        }

        if (!isStringArray(assumptions)) {
          throw new Error('Invalid assumptions');
        }

        parsedData = {
          spec: {
            summary,
            targetUsers,
            coreProblems,
            coreFeatures,
            assumptions,
          },
        };
      } catch (parseError) {
        return {
          success: false,
          data: emptySpec,
          error: `JSON parsing failed: ${parseError instanceof Error ? parseError.message : 'unknown'}`,
          execution: {
            projectId: input.projectId,
            agentType: this.agentType,
            model: this.config.model,
            input: input.payload,
            output: { spec: emptySpec.spec },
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
          output: { spec: parsedData.spec },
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
        data: emptySpec,
        error: `LLM call failed: ${error instanceof Error ? error.message : 'unknown'}`,
        execution: {
          projectId: input.projectId,
          agentType: this.agentType,
          model: this.config.model,
          input: input.payload,
          output: { spec: emptySpec.spec },
          tokenUsage: { prompt: 0, completion: 0, total: 0 },
          durationMs: Date.now() - start,
        },
      };
    }
  }
}
