import { z } from 'zod';

export const AssetTypeSchema = z.enum(['naming', 'channel', 'onepager', 'landing', 'sns']);

export const MarketingAssetSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  type: AssetTypeSchema,
  content: z.string(),
  tone: z.string(),
  generatedBy: z.string(),
  version: z.number().int().nonnegative(),
});

export const CreateMarketingAssetSchema = z.object({
  type: AssetTypeSchema,
  content: z.string().min(1),
  tone: z.string().min(1),
  generatedBy: z.string().min(1),
  version: z.number().int().positive().default(1),
});

export type MarketingAsset = z.infer<typeof MarketingAssetSchema>;
export type AssetType = z.infer<typeof AssetTypeSchema>;
