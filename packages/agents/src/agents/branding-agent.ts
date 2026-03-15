import { google } from '@ai-sdk/google';
import { AGENT_TYPES, AI_MODELS } from '@service-god/core';
import { BaseAgent } from '../base-agent.js';
import type { AgentInput, AgentOutput } from '../types.js';

export interface BrandingInput extends AgentInput {
  payload: {
    productSummary: string;
    targetUsers: string[];
    coreProblems: string[];
    coreFeatures: string[];
    serviceCategory?: string;
  };
}

export interface BrandingOutput {
  brandNames: Array<{
    korean: string;
    english: string;
    meaning: string;
  }>;
  tagline: string;
  brandStory: string;
  toneOfVoice: string[];
  colorPalette: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  typography: {
    heading: string;
    body: string;
    accent: string;
  };
  logoDirection: string;
  brandValues: string[];
  targetEmotion: string;
}

export class BrandingAgent extends BaseAgent<BrandingInput, BrandingOutput> {
  readonly agentType = AGENT_TYPES.BRANDING;

  private static createEmptyOutput(): BrandingOutput {
    return {
      brandNames: [],
      tagline: '',
      brandStory: '',
      toneOfVoice: [],
      colorPalette: {
        primary: '',
        secondary: '',
        accent: '',
        background: '',
        text: '',
      },
      typography: {
        heading: '',
        body: '',
        accent: '',
      },
      logoDirection: '',
      brandValues: [],
      targetEmotion: '',
    };
  }

  private static isNonEmptyString(value: unknown): value is string {
    return typeof value === 'string' && value.trim().length > 0;
  }

  private static isStringArray(value: unknown): value is string[] {
    return Array.isArray(value) && value.every((item) => BrandingAgent.isNonEmptyString(item));
  }

  constructor() {
    super({
      model: AI_MODELS.GEMINI,
      systemPrompt: `You are a brand identity strategist specializing in Korean startup brands.
Generate a complete brand identity for the given product.
Brand names MUST include both Korean and English versions.
All text content MUST be in Korean.
Respond in JSON only.`,
    });
  }

  async execute(input: BrandingInput): Promise<AgentOutput<BrandingOutput>> {
    const start = Date.now();
    const emptyOutput = BrandingAgent.createEmptyOutput();

    const userPrompt = `Generate a complete brand identity for this product.

Product summary:
${input.payload.productSummary}

Target users:
${input.payload.targetUsers.map((segment) => `- ${segment}`).join('\n')}

Core problems:
${input.payload.coreProblems.map((problem) => `- ${problem}`).join('\n')}

Core features:
${input.payload.coreFeatures.map((feature) => `- ${feature}`).join('\n')}

${input.payload.serviceCategory ? `Service category:\n${input.payload.serviceCategory}\n\n` : ''}응답 형식 (JSON만, 마크다운 없이):
{
  "brandNames": [{"korean": "...", "english": "...", "meaning": "..."}],
  "tagline": "...",
  "brandStory": "...",
  "toneOfVoice": ["..."],
  "colorPalette": {"primary": "...", "secondary": "...", "accent": "...", "background": "...", "text": "..."},
  "typography": {"heading": "...", "body": "...", "accent": "..."},
  "logoDirection": "...",
  "brandValues": ["..."],
  "targetEmotion": "..."
}`;

    try {
      const model = google(AI_MODELS.GEMINI);
      const result = await this.callLLM(userPrompt, model);

      let parsedData: BrandingOutput;

      try {
        const json: unknown = JSON.parse(result.text);

        if (typeof json !== 'object' || json === null) {
          throw new Error('Invalid structure');
        }

        const record = json as Record<string, unknown>;
        const {
          brandNames,
          tagline,
          brandStory,
          toneOfVoice,
          colorPalette,
          typography,
          logoDirection,
          brandValues,
          targetEmotion,
        } = record;

        const isBrandNamesValid =
          Array.isArray(brandNames) &&
          brandNames.every((item) => {
            if (typeof item !== 'object' || item === null) {
              return false;
            }

            const value = item as Record<string, unknown>;

            return (
              BrandingAgent.isNonEmptyString(value.korean) &&
              BrandingAgent.isNonEmptyString(value.english) &&
              BrandingAgent.isNonEmptyString(value.meaning)
            );
          });

        if (!isBrandNamesValid) {
          throw new Error('Invalid brandNames');
        }

        if (!BrandingAgent.isNonEmptyString(tagline)) {
          throw new Error('Invalid tagline');
        }

        if (!BrandingAgent.isNonEmptyString(brandStory)) {
          throw new Error('Invalid brandStory');
        }

        if (!BrandingAgent.isStringArray(toneOfVoice)) {
          throw new Error('Invalid toneOfVoice');
        }

        if (typeof colorPalette !== 'object' || colorPalette === null) {
          throw new Error('Invalid colorPalette');
        }

        const colorPaletteRecord = colorPalette as Record<string, unknown>;

        if (
          !BrandingAgent.isNonEmptyString(colorPaletteRecord.primary) ||
          !BrandingAgent.isNonEmptyString(colorPaletteRecord.secondary) ||
          !BrandingAgent.isNonEmptyString(colorPaletteRecord.accent) ||
          !BrandingAgent.isNonEmptyString(colorPaletteRecord.background) ||
          !BrandingAgent.isNonEmptyString(colorPaletteRecord.text)
        ) {
          throw new Error('Invalid colorPalette fields');
        }

        if (typeof typography !== 'object' || typography === null) {
          throw new Error('Invalid typography');
        }

        const typographyRecord = typography as Record<string, unknown>;

        if (
          !BrandingAgent.isNonEmptyString(typographyRecord.heading) ||
          !BrandingAgent.isNonEmptyString(typographyRecord.body) ||
          !BrandingAgent.isNonEmptyString(typographyRecord.accent)
        ) {
          throw new Error('Invalid typography fields');
        }

        if (!BrandingAgent.isNonEmptyString(logoDirection)) {
          throw new Error('Invalid logoDirection');
        }

        if (!BrandingAgent.isStringArray(brandValues)) {
          throw new Error('Invalid brandValues');
        }

        if (!BrandingAgent.isNonEmptyString(targetEmotion)) {
          throw new Error('Invalid targetEmotion');
        }

        parsedData = {
          brandNames,
          tagline,
          brandStory,
          toneOfVoice,
          colorPalette: {
            primary: colorPaletteRecord.primary,
            secondary: colorPaletteRecord.secondary,
            accent: colorPaletteRecord.accent,
            background: colorPaletteRecord.background,
            text: colorPaletteRecord.text,
          },
          typography: {
            heading: typographyRecord.heading,
            body: typographyRecord.body,
            accent: typographyRecord.accent,
          },
          logoDirection,
          brandValues,
          targetEmotion,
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
            output: { brandIdentity: emptyOutput },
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
          output: { brandIdentity: parsedData },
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
          output: { brandIdentity: emptyOutput },
          tokenUsage: { prompt: 0, completion: 0, total: 0 },
          durationMs: Date.now() - start,
        },
      };
    }
  }
}
