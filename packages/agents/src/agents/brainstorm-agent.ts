import { anthropic } from '@ai-sdk/anthropic';
import { AGENT_TYPES, AI_MODELS } from '@service-god/core';
import { BaseAgent } from '../base-agent.js';
import type { AgentInput, AgentOutput } from '../types.js';

export interface BrainstormInput extends AgentInput {
  payload: {
    rawTexts: string[];
    existingEntries?: Array<{ category: string; text: string }>;
  };
}

export interface BrainstormOutput {
  structured: Array<{
    category: 'idea' | 'target' | 'problem' | 'differentiator' | 'risk' | 'question';
    text: string;
    confidence: number;
  }>;
}

export class BrainstormAgent extends BaseAgent<BrainstormInput, BrainstormOutput> {
  readonly agentType = AGENT_TYPES.BRAINSTORM;

  private static readonly VALID_CATEGORIES = new Set<
    BrainstormOutput['structured'][number]['category']
  >(['idea', 'target', 'problem', 'differentiator', 'risk', 'question']);

  constructor() {
    super({
      model: AI_MODELS.CLAUDE_SONNET,
      systemPrompt: `당신은 서비스 아이디어를 구조화하는 전문가입니다.
사용자의 자유로운 브레인스토밍 텍스트를 분석하여 다음 카테고리로 분류하세요:
- idea: 핵심 아이디어
- target: 타겟 고객
- problem: 해결하는 문제
- differentiator: 차별점
- risk: 리스크/우려사항
- question: 추가 질문/불확실한 부분

JSON 형식으로만 응답하세요.`,
    });
  }

  async execute(input: BrainstormInput): Promise<AgentOutput<BrainstormOutput>> {
    const start = Date.now();

    const userPrompt = `다음 브레인스토밍 텍스트를 분석하여 구조화된 JSON으로 변환하세요.

입력 텍스트:
${input.payload.rawTexts.join('\n\n')}

${
  input.payload.existingEntries?.length
    ? `이전 브레인스토밍 요약:\n${input.payload.existingEntries
        .map((entry) => `- [${entry.category}] ${entry.text}`)
        .join('\n')}`
    : ''
}

응답 형식 (JSON만, 마크다운 없이):
{
  "structured": [
    {
      "category": "idea | target | problem | differentiator | risk | question",
      "text": "요약된 핵심 내용 (1-2문장)",
      "confidence": 0.8
    }
  ]
}`;

    try {
      const model = anthropic(AI_MODELS.CLAUDE_SONNET);
      const result = await this.callLLM(userPrompt, model);

      let parsedData: BrainstormOutput;

      try {
        const json: unknown = JSON.parse(result.text);

        if (
          typeof json !== 'object' ||
          json === null ||
          !('structured' in json) ||
          !Array.isArray(json.structured)
        ) {
          throw new Error('Invalid structure');
        }

        const structured = json.structured.map((item): BrainstormOutput['structured'][number] => {
          if (typeof item !== 'object' || item === null) {
            throw new Error('Invalid structured item');
          }

          const record = item as Record<string, unknown>;
          const { category, text, confidence } = record;

          if (
            typeof category !== 'string' ||
            !BrainstormAgent.VALID_CATEGORIES.has(
              category as BrainstormOutput['structured'][number]['category'],
            )
          ) {
            throw new Error(`Invalid category: ${String(category)}`);
          }

          if (typeof text !== 'string' || text.trim().length === 0) {
            throw new Error('Invalid text');
          }

          if (typeof confidence !== 'number' || Number.isNaN(confidence)) {
            throw new Error('Invalid confidence');
          }

          return {
            category: category as BrainstormOutput['structured'][number]['category'],
            text,
            confidence,
          };
        });

        parsedData = { structured };
      } catch (error) {
        return {
          success: false,
          data: { structured: [] },
          error: `JSON parsing failed: ${error instanceof Error ? error.message : 'unknown'}`,
          execution: {
            projectId: input.projectId,
            agentType: this.agentType,
            model: this.config.model,
            input: input.payload,
            output: { structured: [] },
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
          output: { structured: parsedData.structured },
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
        data: { structured: [] },
        error: error instanceof Error ? error.message : 'Unknown error',
        execution: {
          projectId: input.projectId,
          agentType: this.agentType,
          model: this.config.model,
          input: input.payload,
          output: { structured: [] },
          tokenUsage: { prompt: 0, completion: 0, total: 0 },
          durationMs: Date.now() - start,
        },
      };
    }
  }
}
