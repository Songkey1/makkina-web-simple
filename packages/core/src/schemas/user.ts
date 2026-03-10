import { z } from 'zod';

export const UserPlanSchema = z.enum(['free', 'starter', 'pro', 'team']);

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(1).max(100),
  avatarUrl: z.string().url().nullable(),
  plan: UserPlanSchema,
  createdAt: z.coerce.date(),
});

export const CreateUserSchema = UserSchema.pick({ email: true, name: true });

export type User = z.infer<typeof UserSchema>;
export type CreateUser = z.infer<typeof CreateUserSchema>;
