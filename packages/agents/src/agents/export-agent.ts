import { anthropic } from '@ai-sdk/anthropic';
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

  private static createEmptyOutput(): ExportOutput {
    return {
      document: {
        format: 'markdown',
        content: '',
      },
    };
  }

  private static isNonEmptyString(value: unknown): value is string {
    return typeof value === 'string' && value.trim().length > 0;
  }

  private static isValidFormat(value: unknown): value is 'markdown' | 'json' | 'html' {
    return value === 'markdown' || value === 'json' || value === 'html';
  }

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

    const emptyOutput = ExportAgent.createEmptyOutput();

    const formatInstructions =
      input.payload.format === 'json'
        ? 'Format as valid JSON with proper structure and indentation.'
        : input.payload.format === 'html'
          ? 'Format as clean, semantic HTML with proper tags and structure.'
          : 'Format as well-structured Markdown with proper headings and formatting.';

    const userPrompt = `Format the following startup planning content into a polished ${input.payload.format} document.

Project: ${input.payload.projectName}

Sections:
${input.payload.sections.map((section) => `## ${section.title}\n${section.content}`).join('\n\n')}

${formatInstructions}

응답 형식 (JSON만, 마크다운 없이):
{
  "document": {
    "format": "${input.payload.format}",
    "content": "..."
  }
}`;

    try {
      const model = anthropic(AI_MODELS.CLAUDE_HAIKU);
      const result = await this.callLLM(userPrompt, model);

      let parsedData: ExportOutput;

      try {
        const json: unknown = JSON.parse(result.text);

        if (typeof json !== 'object' || json === null || !('document' in json)) {
          throw new Error('Invalid structure');
        }

        const document = json.document;

        if (typeof document !== 'object' || document === null) {
          throw new Error('Invalid document');
        }

        const record = document as Record<string, unknown>;
        const { format, content } = record;

        if (!ExportAgent.isValidFormat(format)) {
          throw new Error('Invalid format');
        }

        if (!ExportAgent.isNonEmptyString(content)) {
          throw new Error('Invalid content');
        }

        parsedData = {
          document: {
            format,
            content,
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
            output: { document: emptyOutput.document },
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
          output: { document: parsedData.document },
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
          output: { document: emptyOutput.document },
          tokenUsage: { prompt: 0, completion: 0, total: 0 },
          durationMs: Date.now() - start,
        },
      };
    }
  }
}
