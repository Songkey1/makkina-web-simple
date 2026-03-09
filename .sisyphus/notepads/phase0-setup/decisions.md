# Phase 0 Architectural Decisions

## [2026-03-09] Initial session

### Monorepo structure
- `apps/api` → port 3001 (Hono)
- `apps/web` → port 3000 (Next.js)
- `packages/core` → shared types, Zod schemas
- `packages/agents` → AI agent implementations

### Database
- PostgreSQL via docker-compose for local dev
- Drizzle ORM with `drizzle-kit` for migrations
- Schema defined in `apps/api/src/db/schema.ts` (references `@service-god/core` types)

### Auth
- Better Auth with email + Google OAuth
- Sessions stored in PostgreSQL (not JWT-only)

### Environment variables
- `.env` at each app root, `.env.example` committed
- Core variables: DATABASE_URL, BETTER_AUTH_SECRET, ANTHROPIC_API_KEY, OPENAI_API_KEY, GOOGLE_GENERATIVE_AI_API_KEY

## [2026-03-09] Agents workspace scaffold

### Agent package structure
- `packages/agents` exports a shared `BaseAgent`, common agent interfaces, and five phase-specific agent stubs
- Phase 2 will implement provider calls; Phase 0 keeps `execute()` methods as explicit not-implemented placeholders

### Model assignments
- BrainstormAgent -> Claude Sonnet
- ProductSpecAgent -> Claude Sonnet
- MarketingAgent -> Gemini
- PricingAgent -> GPT
- ExportAgent -> Claude Haiku

## [2026-03-09] Web workspace scaffold

### Frontend setup
- `apps/web` uses Next.js 15 App Router route stubs that mirror the IA doc for auth, dashboard, project flow, and settings
- Tailwind was bootstrapped with local config files only; shadcn/ui component generation is deferred because it requires interactive init
- Temporary framework type shims live in `apps/web/src/types/framework-shims.d.ts` so workspace diagnostics stay clean before dependencies are installed

## [2026-03-09] API workspace scaffold

### Backend setup
- `apps/api` now includes a Bun + Hono entrypoint, shared app factory, Drizzle PostgreSQL connection, Better Auth bootstrap, and route skeletons for health, project CRUD, and brainstorm entries
- Drizzle schema models all 8 planned MVP entities directly in `apps/api/src/db/schema.ts`, aligned with the product data model doc
- Temporary dependency shims live in `apps/api/src/shims.d.ts` so TypeScript diagnostics stay clean before running `bun install`; these should be removed once real package types are available
