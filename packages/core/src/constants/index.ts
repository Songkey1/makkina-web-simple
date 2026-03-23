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
  OPENAI_PRIMARY: 'gpt-5.2',
  OPENAI_FAST: 'gpt-5-nano',
  GPT: 'gpt-5.2',
  GEMINI: 'gemini-2.5-flash',
} as const;
