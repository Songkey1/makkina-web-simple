import { z } from 'zod';

export const ExportFormatSchema = z.enum(['markdown', 'pdf']);

export const ExportDocumentSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  format: ExportFormatSchema,
  sections: z.array(z.string()),
  generatedAt: z.coerce.date(),
});

export const CreateExportDocumentSchema = z.object({
  format: ExportFormatSchema,
  sections: z.array(z.string()).default([]),
});

export type ExportDocument = z.infer<typeof ExportDocumentSchema>;
