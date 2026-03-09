export const PROJECT_PHASES = [
  'draft',
  'brainstorm',
  'product',
  'marketing',
  'pricing',
  'export',
  'complete',
] as const;

export const AGENT_TYPES = {
  BRAINSTORM: 'brainstorm-agent',
  PRODUCT_SPEC: 'product-spec-agent',
  MARKETING: 'marketing-agent',
  PRICING: 'pricing-agent',
  EXPORT: 'export-agent',
} as const;

export const AI_MODELS = {
  CLAUDE_SONNET: 'anthropic/claude-sonnet-4-6',
  CLAUDE_HAIKU: 'anthropic/claude-haiku-4-5',
  GPT: 'openai/gpt-5.4',
  GEMINI: 'google/gemini-3.1-pro',
} as const;
