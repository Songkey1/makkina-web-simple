import { google } from '@ai-sdk/google';
import { AGENT_TYPES, AI_MODELS } from '@service-god/core';
import { BaseAgent } from '../base-agent.js';
import type { AgentInput, AgentOutput } from '../types.js';

export interface PlanningInput extends AgentInput {
  payload: {
    productSummary: string;
    targetUsers: string[];
    coreFeatures: string[];
    serviceType?: string;
  };
}

export interface PlanningPageData {
  name: string;
  path: string;
  purpose: string;
  keyComponents: string[];
  userFlows: string[];
  conceptNote: string;
  priority: 'must' | 'should' | 'could';
  pageType: 'landing' | 'dashboard' | 'list' | 'detail' | 'form' | 'auth' | 'etc';
  order: number;
  generatedBy: string;
}

export interface PlanningOutput {
  pages: PlanningPageData[];
  siteStructure: string;
}

export class PlanningAgent extends BaseAgent<PlanningInput, PlanningOutput> {
  readonly agentType = AGENT_TYPES.PLANNING;

  constructor() {
    super({
      model: AI_MODELS.GEMINI,
      temperature: 0.2,
      systemPrompt: `You are a product planning expert. Given a product summary, target users, and core features, generate a comprehensive list of UI pages for the service.

For each page, provide:
- name: page name in Korean
- path: URL path (e.g. /dashboard)
- purpose: one-line purpose in Korean
- keyComponents: array of 5+ UI component names in Korean
- userFlows: array of 3+ user action flows in Korean
- conceptNote: UX concept note in Korean
- priority: "must" | "should" | "could"
- pageType: "landing" | "dashboard" | "list" | "detail" | "form" | "auth" | "etc"
- order: integer starting from 1
- generatedBy: always "ai"

Generate at least 6 pages. Respond in JSON only.`,
    });
  }

  async execute(input: PlanningInput): Promise<AgentOutput<PlanningOutput>> {
    const start = Date.now();

    const userPrompt = `다음 제품 정보를 바탕으로 서비스 화면 기획안을 작성하세요.

제품 요약: ${input.payload.productSummary}

타겟 사용자:
${input.payload.targetUsers.map((u) => `- ${u}`).join('\n')}

핵심 기능:
${input.payload.coreFeatures.map((f) => `- ${f}`).join('\n')}

${input.payload.serviceType ? `서비스 유형: ${input.payload.serviceType}` : ''}

응답 형식 (JSON만, 마크다운 없이):
{
  "pages": [
    {
      "name": "페이지명",
      "path": "/path",
      "purpose": "페이지 목적 한 줄",
      "keyComponents": ["컴포넌트1", "컴포넌트2", "컴포넌트3", "컴포넌트4", "컴포넌트5"],
      "userFlows": ["사용자 흐름1", "사용자 흐름2", "사용자 흐름3"],
      "conceptNote": "UX 컨셉 메모",
      "priority": "must",
      "pageType": "landing",
      "order": 1,
      "generatedBy": "ai"
    }
  ],
  "siteStructure": "전체 사이트 구조 요약 (한 문단)"
}`;

    const emptyOutput: PlanningOutput = { pages: [], siteStructure: '' };
    const toExecutionOutput = (output: PlanningOutput): Record<string, unknown> => ({
      pages: output.pages,
      siteStructure: output.siteStructure,
    });

    const isStringArray = (value: unknown): value is string[] =>
      Array.isArray(value) && value.every((item) => typeof item === 'string');

    const VALID_PRIORITIES = ['must', 'should', 'could'] as const;
    const VALID_PAGE_TYPES = [
      'landing',
      'dashboard',
      'list',
      'detail',
      'form',
      'auth',
      'etc',
    ] as const;

    try {
      const model = google(AI_MODELS.GEMINI);
      const result = await this.callLLM(userPrompt, model);

      let parsedData: PlanningOutput;

      try {
        const json: unknown = JSON.parse(result.text);

        if (typeof json !== 'object' || json === null || !('pages' in json)) {
          throw new Error('Invalid structure: missing pages');
        }

        const jsonRecord = json as Record<string, unknown>;

        if (!Array.isArray(jsonRecord.pages)) {
          throw new Error('pages must be an array');
        }

        const pages: PlanningPageData[] = jsonRecord.pages.map((page: unknown, idx: number) => {
          if (typeof page !== 'object' || page === null) {
            throw new Error(`Page ${idx} is not an object`);
          }
          const p = page as Record<string, unknown>;

          const priority = VALID_PRIORITIES.includes(
            p.priority as (typeof VALID_PRIORITIES)[number],
          )
            ? (p.priority as 'must' | 'should' | 'could')
            : 'should';

          const pageType = VALID_PAGE_TYPES.includes(
            p.pageType as (typeof VALID_PAGE_TYPES)[number],
          )
            ? (p.pageType as 'landing' | 'dashboard' | 'list' | 'detail' | 'form' | 'auth' | 'etc')
            : 'etc';

          return {
            name: typeof p.name === 'string' ? p.name : `페이지 ${idx + 1}`,
            path: typeof p.path === 'string' ? p.path : `/${idx + 1}`,
            purpose: typeof p.purpose === 'string' ? p.purpose : '',
            keyComponents: isStringArray(p.keyComponents) ? p.keyComponents : [],
            userFlows: isStringArray(p.userFlows) ? p.userFlows : [],
            conceptNote: typeof p.conceptNote === 'string' ? p.conceptNote : '',
            priority,
            pageType,
            order: typeof p.order === 'number' ? p.order : idx + 1,
            generatedBy: 'ai',
          };
        });

        parsedData = {
          pages,
          siteStructure:
            typeof jsonRecord.siteStructure === 'string' ? jsonRecord.siteStructure : '',
        };
      } catch (parseError) {
        return {
          success: false,
          data: emptyOutput,
          error: `JSON parsing failed: ${parseError instanceof Error ? parseError.message : 'unknown'}`,
          execution: {
            projectId: input.projectId,
            agentType: this.agentType,
            model: this.config.model,
            input: input.payload,
            output: toExecutionOutput(emptyOutput),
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
          output: toExecutionOutput(parsedData),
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
        error: `LLM call failed: ${error instanceof Error ? error.message : 'unknown'}`,
        execution: {
          projectId: input.projectId,
          agentType: this.agentType,
          model: this.config.model,
          input: input.payload,
          output: toExecutionOutput(emptyOutput),
          tokenUsage: { prompt: 0, completion: 0, total: 0 },
          durationMs: Date.now() - start,
        },
      };
    }
  }
}
