import { z } from 'zod';

export const AssetTypeSchema = z.enum(['naming', 'onepager', 'landing', 'sns']);

export const MarketingAssetSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  type: AssetTypeSchema,
  content: z.string(),
  tone: z.string(),
  generatedBy: z.string(),
  version: z.number().int().nonnegative(),
});

export const CreateMarketingAssetSchema = MarketingAssetSchema.omit({ id: true });

export type MarketingAsset = z.infer<typeof MarketingAssetSchema>;
export type AssetType = z.infer<typeof AssetTypeSchema>;
