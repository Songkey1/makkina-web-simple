import {
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

export const userPlanEnum = pgEnum('user_plan', ['free', 'pro']);
export const projectStatusEnum = pgEnum('project_status', [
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
export const entryCategoryEnum = pgEnum('entry_category', [
  'idea',
  'target',
  'problem',
  'differentiator',
  'risk',
  'question',
]);
export const assetTypeEnum = pgEnum('asset_type', [
  'naming',
  'channel',
  'onepager',
  'landing',
  'sns',
]);
export const pricingModelEnum = pgEnum('pricing_model', ['subscription', 'peruse', 'freemium']);
export const exportFormatEnum = pgEnum('export_format', ['markdown', 'pdf']);

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  name: varchar('name', { length: 100 }).notNull(),
  avatarUrl: text('avatar_url'),
  plan: userPlanEnum('plan').notNull().default('free'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const projects = pgTable('projects', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').notNull(),
  title: varchar('title', { length: 100 }).notNull(),
  description: text('description'),
  status: projectStatusEnum('status').notNull().default('draft'),
  currentPhase: varchar('current_phase', { length: 50 }).notNull().default('draft'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow(),
});

export const brainstormEntries = pgTable('brainstorm_entries', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  rawText: text('raw_text').notNull(),
  category: entryCategoryEnum('category').notNull(),
  aiStructured: jsonb('ai_structured'),
  order: integer('order').notNull().default(0),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const productSpecs = pgTable('product_specs', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .unique()
    .references(() => projects.id, { onDelete: 'cascade' }),
  features: jsonb('features').notNull().default([]),
  userStories: jsonb('user_stories').notNull().default([]),
  mvpScope: text('mvp_scope').notNull().default(''),
  priorityMatrix: jsonb('priority_matrix').notNull().default({}),
  generatedBy: varchar('generated_by', { length: 100 }).notNull(),
});

export const marketingAssets = pgTable('marketing_assets', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  type: assetTypeEnum('type').notNull(),
  content: text('content').notNull(),
  tone: varchar('tone', { length: 100 }).notNull(),
  generatedBy: varchar('generated_by', { length: 100 }).notNull(),
  version: integer('version').notNull().default(1),
});

export const pricingPlans = pgTable('pricing_plans', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .unique()
    .references(() => projects.id, { onDelete: 'cascade' }),
  model: pricingModelEnum('model').notNull(),
  tiers: jsonb('tiers').notNull().default([]),
  rationale: text('rationale').notNull().default(''),
});

export const exportDocuments = pgTable('export_documents', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  format: exportFormatEnum('format').notNull(),
  sections: jsonb('sections').notNull().default([]),
  generatedAt: timestamp('generated_at').notNull().defaultNow(),
});

export const agentExecutions = pgTable('agent_executions', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  agentType: varchar('agent_type', { length: 100 }).notNull(),
  model: varchar('model', { length: 100 }).notNull(),
  input: jsonb('input').notNull(),
  output: jsonb('output').notNull(),
  tokenUsage: jsonb('token_usage').notNull(),
  durationMs: integer('duration_ms').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const feedbacks = pgTable('feedbacks', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id'),
  userEmail: varchar('user_email', { length: 255 }),
  message: text('message').notNull(),
  page: varchar('page', { length: 255 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

export const brandIdentities = pgTable('brand_identities', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .unique()
    .references(() => projects.id, { onDelete: 'cascade' }),
  brandNames: jsonb('brand_names').notNull().default([]),
  selectedName: jsonb('selected_name'),
  tagline: text('tagline').notNull().default(''),
  brandStory: text('brand_story').notNull().default(''),
  toneOfVoice: jsonb('tone_of_voice').notNull().default([]),
  colorPalette: jsonb('color_palette'),
  typography: jsonb('typography'),
  logoDirection: text('logo_direction').notNull().default(''),
  brandValues: jsonb('brand_values').notNull().default([]),
  targetEmotion: text('target_emotion').notNull().default(''),
  generatedBy: varchar('generated_by', { length: 100 }).notNull().default(''),
});

export const planningPages = pgTable('planning_pages', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 100 }).notNull(),
  path: varchar('path', { length: 100 }).notNull(),
  purpose: text('purpose').notNull().default(''),
  keyComponents: jsonb('key_components').notNull().default([]),
  userFlows: jsonb('user_flows').notNull().default([]),
  conceptNote: text('concept_note').notNull().default(''),
  priority: varchar('priority', { length: 10 }).notNull().default('should'),
  pageType: varchar('page_type', { length: 20 }).notNull().default('etc'),
  order: integer('order').notNull().default(0),
  generatedBy: varchar('generated_by', { length: 100 }).notNull().default(''),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});
