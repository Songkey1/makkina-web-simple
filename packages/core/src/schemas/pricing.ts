import { z } from 'zod';

export const PricingModelSchema = z.enum(['subscription', 'peruse', 'freemium']);

export const TierSchema = z.object({
  name: z.string(),
  price: z.number().nonnegative(),
  features: z.array(z.string()),
  isPopular: z.boolean(),
});

export const PricingPlanSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  model: PricingModelSchema,
  tiers: z.array(TierSchema),
  rationale: z.string(),
});

export const CreatePricingPlanSchema = z.object({
  model: PricingModelSchema,
  tiers: z.array(TierSchema).default([]),
  rationale: z.string().default(''),
});

export type PricingPlan = z.infer<typeof PricingPlanSchema>;
export type Tier = z.infer<typeof TierSchema>;
