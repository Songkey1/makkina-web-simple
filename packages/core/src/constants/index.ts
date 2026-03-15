export const PROJECT_PHASES = [
  'draft',
  'brainstorm',
  'product',
  'planning',
  'branding',
  'marketing',
  'pricing',
  'export',
  'complete',
] as const;

export const AGENT_TYPES = {
  BRAINSTORM: 'brainstorm-agent',
  PRODUCT_SPEC: 'product-spec-agent',
  PLANNING: 'planning-agent',
  BRANDING: 'branding-agent',
  MARKETING: 'marketing-agent',
  PRICING: 'pricing-agent',
  EXPORT: 'export-agent',
} as const;

export const AI_MODELS = {
  CLAUDE_SONNET: 'claude-sonnet-4-6',
  CLAUDE_HAIKU: 'claude-haiku-4-5',
  GPT: 'gpt-4o',
  GEMINI: 'gemini-2.5-flash',
} as const;
