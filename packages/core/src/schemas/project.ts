import { z } from 'zod';

export const ProjectStatusSchema = z.enum([
  'draft',
  'brainstorm',
  'product',
  'planning',
  'branding',
  'marketing',
  'pricing',
  'export',
  'complete',
]);

export const ProjectSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  title: z.string().min(1).max(100),
  description: z.string().max(300).nullable(),
  status: ProjectStatusSchema,
  currentPhase: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});

export const CreateProjectSchema = ProjectSchema.pick({
  title: true,
  description: true,
});

export const UpdateProjectSchema = ProjectSchema.pick({
  title: true,
  description: true,
  status: true,
  currentPhase: true,
}).partial();

export type Project = z.infer<typeof ProjectSchema>;
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;
export type CreateProject = z.infer<typeof CreateProjectSchema>;
