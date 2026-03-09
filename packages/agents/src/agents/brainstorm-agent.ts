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

    return {
      success: false,
      data: { structured: [] },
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
