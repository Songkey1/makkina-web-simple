import { generateText } from 'ai';
import type { AgentConfig, AgentInput, AgentOutput, IAgent } from './types.js';

type GenerateTextModel = Parameters<typeof generateText>[0]['model'];

export abstract class BaseAgent<TInput extends AgentInput = AgentInput, TOutput = unknown>
  implements IAgent<TInput, TOutput>
{
  abstract readonly agentType: string;
  readonly config: AgentConfig;

  constructor(config: AgentConfig) {
    this.config = config;
  }

  abstract execute(input: TInput): Promise<AgentOutput<TOutput>>;

  protected async callLLM(
    userPrompt: string,
    model: GenerateTextModel,
  ): Promise<{
    text: string;
    usage: { promptTokens: number; completionTokens: number; totalTokens: number };
  }> {
    const result = await generateText({
      model,
      system: this.config.systemPrompt,
      prompt: userPrompt,
      maxTokens: this.config.maxTokens ?? 4096,
      temperature: this.config.temperature ?? 0.7,
      maxRetries: 0,
    });

    // Gemini 등 LLM이 JSON을 마크다운 코드블록으로 감싸서 반환하는 경우 제거
    const rawText = result.text.trim();
    const cleanText = rawText
      .replace(/^```(?:json|JSON)?\s*\n?/, '')
      .replace(/\n?```\s*$/, '')
      .trim();

    return {
      text: cleanText,
      usage: {
        promptTokens: result.usage.promptTokens,
        completionTokens: result.usage.completionTokens,
        totalTokens: result.usage.totalTokens,
      },
    };
  }
}
