import { generateText } from 'ai';
import type { AgentConfig, AgentInput, AgentOutput, IAgent } from './types.js';

type GenerateTextModel = Parameters<typeof generateText>[0]['model'];

/**
 * Repairs common LLM JSON output issues using a state machine.
 * Safely handles string contents (Korean text, colons inside strings, etc.)
 * without corrupting them.
 *
 * Fixes:
 * - Unquoted keys: { key: value } → { "key": value }
 * - Single-quoted strings: {'key': 'val'} → {"key": "val"}
 * - Trailing commas: [1, 2,] → [1, 2]
 */
function repairJson(text: string): string {
  const out: string[] = [];
  let i = 0;

  while (i < text.length) {
    const ch = text.charAt(i);

    // Double-quoted string — copy verbatim (handles escapes)
    if (ch === '"') {
      out.push(ch);
      i++;
      while (i < text.length) {
        const c = text.charAt(i);
        out.push(c);
        if (c === '\\') {
          i++;
          if (i < text.length) {
            out.push(text.charAt(i));
            i++;
          }
        } else if (c === '"') {
          i++;
          break;
        } else {
          i++;
        }
      }
      continue;
    }

    // Single-quoted string — convert to double-quoted
    if (ch === "'") {
      out.push('"');
      i++;
      while (i < text.length) {
        const c = text.charAt(i);
        if (c === '\\') {
          i++;
          if (i < text.length) {
            out.push(text.charAt(i));
            i++;
          }
        } else if (c === "'") {
          out.push('"');
          i++;
          break;
        } else {
          out.push(c);
          i++;
        }
      }
      continue;
    }

    // Trailing comma before } or ]
    if (ch === ',') {
      let j = i + 1;
      while (j < text.length && /\s/.test(text.charAt(j))) j++;
      if (j < text.length && (text.charAt(j) === '}' || text.charAt(j) === ']')) {
        i++; // skip the comma
        continue;
      }
    }

    // Unquoted key: identifier followed by optional whitespace then ':'
    if (/[a-zA-Z_$]/.test(ch)) {
      let j = i;
      while (j < text.length && /[a-zA-Z0-9_$]/.test(text.charAt(j))) j++;
      const word = text.slice(i, j);
      // Peek past whitespace for a colon
      let k = j;
      while (k < text.length && /[ \t]/.test(text.charAt(k))) k++;
      if (k < text.length && text.charAt(k) === ':') {
        // It's an unquoted key — quote it
        out.push('"', word, '"');
      } else {
        // It's a value (true/false/null/etc.) — leave as-is
        out.push(word);
      }
      i = j;
      continue;
    }

    out.push(ch);
    i++;
  }

  return out.join('');
}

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
    const fenceStripped = rawText
      .replace(/^```(?:json|JSON)?\s*\n?/, '')
      .replace(/\n?```\s*$/, '')
      .trim();
    // Gemini가 가끔 unquoted key / trailing comma 등 비표준 JSON을 반환하는 경우 복구
    const cleanText = repairJson(fenceStripped);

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
