import { z } from 'zod';

export const PlanningPagePrioritySchema = z.enum(['must', 'should', 'could']);
export const PlanningPageTypeSchema = z.enum([
  'landing',
  'dashboard',
  'list',
  'detail',
  'form',
  'auth',
  'etc',
]);

export const PlanningPageSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  name: z.string().min(1).max(100),
  path: z.string().min(1).max(100),
  purpose: z.string().default(''),
  keyComponents: z.array(z.string()).default([]),
  userFlows: z.array(z.string()).default([]),
  conceptNote: z.string().default(''),
  priority: PlanningPagePrioritySchema.default('should'),
  pageType: PlanningPageTypeSchema.default('etc'),
  order: z.number().int().default(0),
  generatedBy: z.string().default(''),
  createdAt: z.string().optional(),
});

export const CreatePlanningPageSchema = z.object({
  name: z.string().min(1).max(100),
  path: z.string().min(1).max(100),
  purpose: z.string().default(''),
  keyComponents: z.array(z.string()).default([]),
  userFlows: z.array(z.string()).default([]),
  conceptNote: z.string().default(''),
  priority: PlanningPagePrioritySchema.default('should'),
  pageType: PlanningPageTypeSchema.default('etc'),
  order: z.number().int().default(0),
  generatedBy: z.string().default(''),
});

export const SavePlanningPagesSchema = z.object({
  pages: z.array(CreatePlanningPageSchema),
});

export type PlanningPage = z.infer<typeof PlanningPageSchema>;
export type PlanningPagePriority = z.infer<typeof PlanningPagePrioritySchema>;
export type PlanningPageType = z.infer<typeof PlanningPageTypeSchema>;
