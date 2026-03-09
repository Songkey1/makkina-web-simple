import { z } from 'zod';

export const CreateProductSpecSchema = z.object({
  features: z.array(z.record(z.unknown())).default([]),
  userStories: z.array(z.record(z.unknown())).default([]),
  mvpScope: z.string().default(''),
  priorityMatrix: z.record(z.unknown()).default({}),
  generatedBy: z.string().min(1),
});

export const ProductSpecSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  ...CreateProductSpecSchema.shape,
});

export type ProductSpec = z.infer<typeof ProductSpecSchema>;
