import { afterAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { BaseAgent } from '../../base-agent.js';
import { BrainstormAgent } from '../brainstorm-agent.js';

vi.mock('@service-god/core', () => ({
  AGENT_TYPES: {
    BRAINSTORM: 'brainstorm-agent',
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
  promptTokens: 120,
  completionTokens: 55,
  totalTokens: 175,
});

const createInput = () => ({
  projectId: 'project-brainstorm',
  payload: {
    rawTexts: ['An AI tool that turns notes into product plans'],
    existingEntries: [{ category: 'problem', text: 'Solo founders struggle to scope products' }],
  },
});

const normalizeDuration = (result: Awaited<ReturnType<BrainstormAgent['execute']>>) => ({
  ...result,
  execution: {
    ...result.execution,
    durationMs: 123,
  },
});

describe('BrainstormAgent', () => {
  beforeEach(() => {
    mockCallLLM.mockReset();
  });

  afterAll(() => {
    mockCallLLM.mockRestore();
  });

  it('returns success for valid JSON output', async () => {
    mockCallLLM.mockResolvedValue({
      text: JSON.stringify({
        structured: [
          {
            category: 'idea',
            text: 'AI assistant for service launches',
            confidence: 0.91,
          },
          {
            category: 'risk',
            text: 'Demand must be validated before building',
            confidence: 0.45,
          },
        ],
      }),
      usage: createUsage(),
    });

    const agent = new BrainstormAgent();
    const result = await agent.execute(createInput());

    expect(result.success).toBe(true);
    expect(result.data.structured).toHaveLength(2);
    expect(result.data.structured[0]).toEqual({
      category: 'idea',
      text: 'AI assistant for service launches',
      confidence: 0.91,
    });
    expect(mockCallLLM).toHaveBeenCalledOnce();
    expect(normalizeDuration(result)).toMatchInlineSnapshot(`
      {
        "data": {
          "structured": [
            {
              "category": "idea",
              "confidence": 0.91,
              "text": "AI assistant for service launches",
            },
            {
              "category": "risk",
              "confidence": 0.45,
              "text": "Demand must be validated before building",
            },
          ],
        },
        "execution": {
          "agentType": "brainstorm-agent",
          "durationMs": 123,
          "input": {
            "existingEntries": [
              {
                "category": "problem",
                "text": "Solo founders struggle to scope products",
              },
            ],
            "rawTexts": [
              "An AI tool that turns notes into product plans",
            ],
          },
          "model": "claude-sonnet-4-6",
          "output": {
            "structured": [
              {
                "category": "idea",
                "confidence": 0.91,
                "text": "AI assistant for service launches",
              },
              {
                "category": "risk",
                "confidence": 0.45,
                "text": "Demand must be validated before building",
              },
            ],
          },
          "projectId": "project-brainstorm",
          "tokenUsage": {
            "completion": 55,
            "prompt": 120,
            "total": 175,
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

    const agent = new BrainstormAgent();
    const result = await agent.execute(createInput());

    expect(result.success).toBe(false);
    expect(result.data.structured).toEqual([]);
    expect(result.error).toContain('JSON parsing failed');
    expect(result.execution.projectId).toBe('project-brainstorm');
    expect(result.execution.agentType).toBe('brainstorm-agent');
    expect(result.execution.model).toBe('claude-sonnet-4-6');
    expect(result.execution.output).toEqual({ structured: [] });
  });

  it('returns failure when structured key is missing', async () => {
    mockCallLLM.mockResolvedValue({
      text: JSON.stringify({ entries: [] }),
      usage: createUsage(),
    });

    const agent = new BrainstormAgent();
    const result = await agent.execute(createInput());

    expect(result.success).toBe(false);
    expect(result.data.structured).toEqual([]);
    expect(result.error).toContain('Invalid structure');
  });

  it('returns failure for invalid category values', async () => {
    mockCallLLM.mockResolvedValue({
      text: JSON.stringify({
        structured: [{ category: 'unknown', text: 'Wrong bucket', confidence: 0.5 }],
      }),
      usage: createUsage(),
    });

    const agent = new BrainstormAgent();
    const result = await agent.execute(createInput());

    expect(result.success).toBe(false);
    expect(result.data.structured).toEqual([]);
    expect(result.error).toContain('Invalid category');
  });
});
