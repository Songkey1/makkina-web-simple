import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { BaseAgent } from '../../base-agent.js';
import { ProductSpecAgent } from '../product-spec-agent.js';

vi.mock('@service-god/core', () => ({
  AGENT_TYPES: {
    PRODUCT_SPEC: 'product-spec-agent',
  },
  AI_MODELS: {
    CLAUDE_SONNET: 'claude-sonnet-4-6',
  },
}));

type MockLLMResponse = {
  text: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
};

type BaseAgentSpyTarget = {
  callLLM: (userPrompt: string, model: unknown) => Promise<MockLLMResponse>;
};

const mockCallLLM = vi.spyOn(BaseAgent.prototype as unknown as BaseAgentSpyTarget, 'callLLM');

const createUsage = (): MockLLMResponse['usage'] => ({
  promptTokens: 140,
  completionTokens: 80,
  totalTokens: 220,
});

const createInput = () => ({
  projectId: 'project-product-spec',
  payload: {
    projectName: 'ServiceGod',
    brainstormEntries: [
      { category: 'idea', text: 'Generate MVP plans from raw notes' },
      { category: 'target', text: 'Solo founders shipping quickly' },
    ],
    constraints: ['Ship the MVP in two weeks'],
  },
});

const normalizeDuration = (result: Awaited<ReturnType<ProductSpecAgent['execute']>>) => ({
  ...result,
  execution: {
    ...result.execution,
    durationMs: 123,
  },
});

describe('ProductSpecAgent', () => {
  beforeEach(() => {
    mockCallLLM.mockReset();
  });

  afterAll(() => {
    mockCallLLM.mockRestore();
  });

  it('returns success for valid JSON output', async () => {
    mockCallLLM.mockResolvedValue({
      text: JSON.stringify({
        spec: {
          summary: 'A planning assistant for launch-ready MVPs',
          targetUsers: ['Solo founders', 'Indie hackers'],
          coreProblems: ['Ideas are messy', 'Planning takes too long'],
          coreFeatures: ['Structured brainstorming', 'Automatic spec drafting'],
          assumptions: ['Users provide enough raw context'],
        },
      }),
      usage: createUsage(),
    });

    const agent = new ProductSpecAgent();
    const result = await agent.execute(createInput());

    expect(result.success).toBe(true);
    expect(result.data.spec.summary).toBe('A planning assistant for launch-ready MVPs');
    expect(result.data.spec.targetUsers).toEqual(['Solo founders', 'Indie hackers']);
    expect(mockCallLLM).toHaveBeenCalledOnce();
    expect(normalizeDuration(result)).toMatchInlineSnapshot(`
      {
        "data": {
          "spec": {
            "assumptions": [
              "Users provide enough raw context",
            ],
            "coreFeatures": [
              "Structured brainstorming",
              "Automatic spec drafting",
            ],
            "coreProblems": [
              "Ideas are messy",
              "Planning takes too long",
            ],
            "summary": "A planning assistant for launch-ready MVPs",
            "targetUsers": [
              "Solo founders",
              "Indie hackers",
            ],
          },
        },
        "execution": {
          "agentType": "product-spec-agent",
          "durationMs": 123,
          "input": {
            "brainstormEntries": [
              {
                "category": "idea",
                "text": "Generate MVP plans from raw notes",
              },
              {
                "category": "target",
                "text": "Solo founders shipping quickly",
              },
            ],
            "constraints": [
              "Ship the MVP in two weeks",
            ],
            "projectName": "ServiceGod",
          },
          "model": "claude-sonnet-4-6",
          "output": {
            "spec": {
              "assumptions": [
                "Users provide enough raw context",
              ],
              "coreFeatures": [
                "Structured brainstorming",
                "Automatic spec drafting",
              ],
              "coreProblems": [
                "Ideas are messy",
                "Planning takes too long",
              ],
              "summary": "A planning assistant for launch-ready MVPs",
              "targetUsers": [
                "Solo founders",
                "Indie hackers",
              ],
            },
          },
          "projectId": "project-product-spec",
          "tokenUsage": {
            "completion": 80,
            "prompt": 140,
            "total": 220,
          },
        },
        "success": true,
      }
    `);
  });

  it('returns failure for invalid JSON output', async () => {
    mockCallLLM.mockResolvedValue({
      text: 'not-json',
      usage: createUsage(),
    });

    const agent = new ProductSpecAgent();
    const result = await agent.execute(createInput());

    expect(result.success).toBe(false);
    expect(result.data.spec).toEqual({
      summary: '',
      targetUsers: [],
      coreProblems: [],
      coreFeatures: [],
      assumptions: [],
    });
    expect(result.error).toContain('JSON parsing failed');
    expect(result.execution.projectId).toBe('project-product-spec');
    expect(result.execution.agentType).toBe('product-spec-agent');
    expect(result.execution.model).toBe('claude-sonnet-4-6');
  });
});
