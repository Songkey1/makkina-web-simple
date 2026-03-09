import { AGENT_TYPES, AI_MODELS } from '@service-god/core';
import { BaseAgent } from '../base-agent.js';
import type { AgentInput, AgentOutput } from '../types.js';

export interface ExportInput extends AgentInput {
  payload: {
    projectName: string;
    format: 'markdown' | 'json' | 'html';
    sections: Array<{ title: string; content: string }>;
  };
}

export interface ExportOutput {
  document: {
    format: 'markdown' | 'json' | 'html';
    content: string;
  };
}

export class ExportAgent extends BaseAgent<ExportInput, ExportOutput> {
  readonly agentType = AGENT_TYPES.EXPORT;

  constructor() {
    super({
      model: AI_MODELS.CLAUDE_HAIKU,
      systemPrompt: `You format structured startup planning outputs into a polished export artifact.
Preserve key details while adapting the content to the requested output format.

Respond in JSON only.`,
    });
  }

  async execute(input: ExportInput): Promise<AgentOutput<ExportOutput>> {
    const start = Date.now();

    return {
      success: false,
      data: {
        document: {
          format: input.payload.format,
          content: '',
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
