# Phase 0 Learnings

## Stack Decisions (from docs)
- Package manager: Bun (NOT npm/yarn)
- Monorepo: Bun workspaces (NOT pnpm/turborepo)
- Linter: Biome (NOT ESLint + Prettier)
- Test: Vitest (NOT Jest)
- API: Hono on Bun (NOT Express/Fastify)
- ORM: Drizzle (NOT Prisma)
- Auth: Better Auth (NOT NextAuth)
- UI: Tailwind + shadcn/ui (NOT MUI/Chakra)
- State: Zustand (NOT Redux/Jotai)
- AI: Vercel AI SDK (multi-provider)

## Package Names
- `@service-god/core` — shared types/schemas
- `@service-god/agents` — AI agent implementations

## Key Files to Read Before Implementing
- `docs/product/data-models.md` — 8 entities, Drizzle schema source of truth
- `docs/product/information-architecture.md` — URL structure, all pages
- `docs/brainstorm/brainstorm-framework.md` — agent pipeline design
