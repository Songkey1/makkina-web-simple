import { z } from 'zod';

export const ProductSpecSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  features: z.array(z.record(z.unknown())),
  userStories: z.array(z.record(z.unknown())),
  mvpScope: z.string(),
  priorityMatrix: z.record(z.unknown()),
  generatedBy: z.string(),
});

export const CreateProductSpecSchema = ProductSpecSchema.omit({ id: true });

export type ProductSpec = z.infer<typeof ProductSpecSchema>;
