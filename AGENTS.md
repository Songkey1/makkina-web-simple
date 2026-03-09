# PROJECT KNOWLEDGE BASE

**Generated:** 2026-03-09
**Branch:** main
**Status:** Planning complete — ready for implementation

## OVERVIEW

서비스갓 (ServiceGod) — AI 에이전트로 서비스 아이디어를 출시 가능한 제품으로 만드는 플랫폼. Bun 모노레포, Next.js 15 + Hono + Drizzle 스택. MVP는 5단계 위저드: 브레인스토밍 → 제품 정의 → 마케팅 → 가격 설계 → 문서 내보내기.

## STRUCTURE

```
service-god-platform/
├── apps/
│   ├── api/              # Hono on Bun — REST API (not yet initialized)
│   └── web/              # Next.js 15 App Router (not yet initialized)
├── packages/
│   ├── agents/           # AI agent implementations (Claude, Gemini, GPT)
│   └── core/             # Zod schemas, shared types, utilities
├── docs/
│   ├── brainstorm/       # 브레인스토밍 정리 체계 문서
│   ├── marketing/        # 마케팅/브랜딩 초안
│   ├── pricing/          # 가격 정책 & 상품 구성
│   └── product/          # MVP 스펙, IA, 데이터 모델, 실행 계획
├── ops/
│   └── legal/            # Legal documents
└── .opencode/            # AI dev tooling config
```

## WHERE TO LOOK

| Task | Location | Notes |
|------|----------|-------|
| MVP 범위/사용자 흐름 | `docs/product/mvp-scope.md` | 5단계 위저드, 에이전트 구성, 기술 스택 |
| 화면 구조/URL 맵 | `docs/product/information-architecture.md` | Next.js App Router 사이트맵, 컴포넌트 분해 |
| DB 스키마/엔티티 | `docs/product/data-models.md` | 8개 엔티티, ER 다이어그램, Zod 예시 |
| 실행 로드맵 | `docs/product/execution-plan.md` | 9주 Phase 0-5, 주차별 작업 |
| 브레인스토밍 AI 파이프라인 | `docs/brainstorm/brainstorm-framework.md` | 입력 형식, 프롬프트 설계, 변환 파이프라인 |
| 브랜딩/마케팅 카피 | `docs/marketing/branding-draft.md` | 태그라인, 랜딩 카피, SNS 카피, 채널 전략 |
| 가격 티어/과금 구조 | `docs/pricing/pricing-tiers.md` | Free/Pro/Team 3티어, 마진 분석, 업셀 전략 |
| API 백엔드 구현 | `apps/api/` | Hono + Drizzle + PostgreSQL — 미초기화 |
| 프론트엔드 구현 | `apps/web/` | Next.js 15 + shadcn/ui + Zustand — 미초기화 |
| 공유 타입/스키마 | `packages/core/` | Zod 스키마, TypeScript 타입 — 미초기화 |
| AI 에이전트 코드 | `packages/agents/` | Vercel AI SDK 기반 에이전트 — 미초기화 |

## CONVENTIONS

**Language:** Korean-first documentation, English code
**Package manager:** Bun (workspaces)
**Monorepo:** `apps/` for deployables, `packages/` for shared libs
**AI orchestration:** Claude (주 오케스트레이터 + 구조화), OpenAI GPT (전략/가격), Gemini (크리에이티브/카피)
**AI tooling:** OpenCode with oh-my-opencode plugin (v1.2.22)

## TECH STACK (MVP)

| Layer | Choice |
|-------|--------|
| Frontend | Next.js 15 (App Router), Tailwind + shadcn/ui, Zustand, Tiptap |
| Backend | Hono on Bun, Drizzle ORM, PostgreSQL, Better Auth |
| AI | Vercel AI SDK, BullMQ (async jobs) |
| Shared | Zod schemas in `packages/core`, agent impls in `packages/agents` |
| CI | Biome (lint/format), Vitest (test), GitHub Actions |
| Deploy | Vercel (web) + Railway/Fly.io (api) + Supabase (PostgreSQL) |

## WHAT'S MISSING (implementation checklist)

- [ ] Root `package.json` with Bun workspace config
- [ ] `tsconfig.json` (root + per-workspace)
- [ ] Biome config (`biome.json`)
- [ ] Vitest config
- [ ] GitHub Actions CI
- [ ] Docker setup (local PostgreSQL)
- [ ] `.env.example`
- [ ] Hono API scaffold (`apps/api/`)
- [ ] Next.js scaffold (`apps/web/`)
- [ ] Drizzle schemas from `data-models.md`
- [ ] Agent base classes (`packages/agents/`)
- [ ] Zod shared schemas (`packages/core/`)

## ANTI-PATTERNS

- MVP 범위 밖 기능 추가 금지 (실시간 협업, 결제, 마켓플레이스)
- `as any`, `@ts-ignore` 사용 금지
- 에이전트 프롬프트에 하드코딩된 한국어 문자열 — `packages/core`에 상수로 관리

## COMMANDS

```bash
# Not yet configured — after setup:
# bun install        — install all workspace deps
# bun run dev        — start dev servers (api + web)
# bun run build      — build all packages
# bun run test       — run tests
# bun run lint       — biome check
# bun run db:push    — drizzle schema push
# bun run db:migrate — drizzle migrations
```

## NOTES

- Git repo initialized, zero commits — make initial commit after Phase 0 setup
- All planning docs complete — implementation ready
- Next action: Phase 0 (프로젝트 셋업) per `docs/product/execution-plan.md`
- 프로젝트당 AI 비용 추정: ~1,500-2,500원 (see `docs/pricing/pricing-tiers.md`)
