# Phase 0: 프로젝트 셋업

> 서비스갓 플랫폼 모노레포 초기화 — Bun workspaces + 전체 앱 스캐폴드

**Source:** `docs/product/execution-plan.md` — Phase 0
**Target:** 실행 가능한 모노레포 (bun install → bun run dev 동작)

---

## 🏗️ Group A: Root Monorepo Config (sequential first)

- [x] A1: Create root `package.json` with Bun workspaces, scripts, and dev dependencies (TypeScript, Biome, Vitest)
- [x] A2: Create root `tsconfig.json` (base config) + `biome.json` (lint/format rules)
- [x] A3: Create `vitest.config.ts` (root), `docker-compose.yml` (PostgreSQL local), `.env.example`
- [x] A4: Create `.github/workflows/ci.yml` (lint + typecheck + test on push/PR)

---

## 📦 Group B: Shared Packages (after A, can be parallel with each other)

- [x] B1: Scaffold `packages/core` — `package.json`, `tsconfig.json`, Zod schemas from `data-models.md`, shared TypeScript types, constants
- [x] B2: Scaffold `packages/agents` — `package.json`, `tsconfig.json`, agent base interface, AgentResult type, model constants, Vercel AI SDK wiring skeleton

---

## 🖥️ Group C: Applications (after B, can be parallel with each other)

- [x] C1: Scaffold `apps/api` — Hono on Bun, Drizzle ORM + PostgreSQL schema (from `data-models.md`), Better Auth, middleware chain, health check route, project CRUD routes skeleton
- [x] C2: Scaffold `apps/web` — Next.js 15 App Router, Tailwind CSS + shadcn/ui init, Zustand store skeleton, all routes from `information-architecture.md` (stub pages), layout + auth pages

---

## ✅ Final Verification

- [x] V1: `bun install` runs successfully from root (all workspaces resolved)
- [x] V2: `bun run typecheck` passes with zero errors across all packages
- [x] V3: `bun run lint` passes (Biome clean)
- [x] V4: `bun run dev` starts both api and web servers without errors

---

## Reference Docs

- MVP scope: `docs/product/mvp-scope.md`
- Data models: `docs/product/data-models.md`
- Information architecture: `docs/product/information-architecture.md`
- Brainstorm framework: `docs/brainstorm/brainstorm-framework.md`
