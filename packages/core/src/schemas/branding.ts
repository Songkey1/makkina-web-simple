import { z } from 'zod';

export const BrandNameOptionSchema = z.object({
  korean: z.string().min(1),
  english: z.string().min(1),
  meaning: z.string().min(1),
});

export const ColorSuggestionSchema = z.object({
  primary: z.string().min(1),
  secondary: z.string().min(1),
  accent: z.string().min(1),
  background: z.string().min(1),
  text: z.string().min(1),
});

export const TypographySuggestionSchema = z.object({
  heading: z.string().min(1),
  body: z.string().min(1),
  accent: z.string().min(1),
});

export const BrandIdentitySchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  brandNames: z.array(BrandNameOptionSchema).default([]),
  selectedName: BrandNameOptionSchema.nullable().default(null),
  tagline: z.string().default(''),
  brandStory: z.string().default(''),
  toneOfVoice: z.array(z.string()).default([]),
  colorPalette: ColorSuggestionSchema.nullable().default(null),
  typography: TypographySuggestionSchema.nullable().default(null),
  logoDirection: z.string().default(''),
  brandValues: z.array(z.string()).default([]),
  targetEmotion: z.string().default(''),
  generatedBy: z.string().default(''),
});

export const CreateBrandIdentitySchema = z.object({
  brandNames: z.array(BrandNameOptionSchema).default([]),
  selectedName: BrandNameOptionSchema.nullable().default(null),
  tagline: z.string().default(''),
  brandStory: z.string().default(''),
  toneOfVoice: z.array(z.string()).default([]),
  colorPalette: ColorSuggestionSchema.nullable().default(null),
  typography: TypographySuggestionSchema.nullable().default(null),
  logoDirection: z.string().default(''),
  brandValues: z.array(z.string()).default([]),
  targetEmotion: z.string().default(''),
  generatedBy: z.string().default(''),
});

export type BrandIdentity = z.infer<typeof BrandIdentitySchema>;
export type BrandNameOption = z.infer<typeof BrandNameOptionSchema>;
export type ColorSuggestion = z.infer<typeof ColorSuggestionSchema>;
export type TypographySuggestion = z.infer<typeof TypographySuggestionSchema>;
export type CreateBrandIdentity = z.infer<typeof CreateBrandIdentitySchema>;
