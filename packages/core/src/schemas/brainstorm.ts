import { z } from 'zod';

export const EntryCategorySchema = z.enum([
  'idea',
  'target',
  'problem',
  'differentiator',
  'risk',
  'question',
]);

export const BrainstormEntrySchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  rawText: z.string().min(1),
  category: EntryCategorySchema,
  aiStructured: z.record(z.unknown()).nullable(),
  order: z.number().int().nonnegative(),
  createdAt: z.coerce.date(),
});

export const CreateBrainstormEntrySchema = BrainstormEntrySchema.pick({
  projectId: true,
  rawText: true,
  category: true,
  order: true,
});

export const UpdateBrainstormEntrySchema = BrainstormEntrySchema.pick({
  rawText: true,
  category: true,
  order: true,
}).partial();

export type BrainstormEntry = z.infer<typeof BrainstormEntrySchema>;
export type EntryCategory = z.infer<typeof EntryCategorySchema>;
