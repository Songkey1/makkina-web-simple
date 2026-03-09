# Phase 0 Issues & Gotchas

## [2026-03-09] Pre-implementation notes

### Bun workspaces
- Root `package.json` must have `"workspaces": ["apps/*", "packages/*"]`
- Bun uses `bun.lock` not `package-lock.json` or `yarn.lock`
- Each workspace needs its own `package.json` with `"name": "@service-god/..."`

### Hono on Bun
- Entry: `bun --hot src/index.ts` for dev (not `nodemon`)
- `Bun.serve()` or Hono's `serve()` adapter
- Use `hono/bun` adapter for Bun-specific optimizations

### Next.js 15 + Bun
- `bun run next dev` works natively
- App Router (NOT pages router)
- `src/` directory convention

### Drizzle
- Schema file at `apps/api/src/db/schema.ts`
- Config at `apps/api/drizzle.config.ts`
- Connection via `apps/api/src/db/index.ts`

### shadcn/ui
- Init with: `bunx shadcn@latest init` inside `apps/web`
- Components go to `src/components/ui/`

## [2026-03-09] Core workspace verification

### TypeScript LSP in Bun-only shell
- `typescript-language-server` expects a `node` binary on PATH
- In this environment, a `node` shim pointing to Bun was needed to run `lsp_diagnostics`
