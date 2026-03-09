# Phase 1: 코어 백엔드 구현

> 실행 계획: `docs/product/execution-plan.md` Phase 1 기반
> 목표: 인증 미들웨어 + 전체 CRUD API + DB 마이그레이션

---

## 현재 상태 (시작 전)

- `apps/api/src/routes/projects.ts` — CRUD 스켈레톤 있음, `userId = 'placeholder-user-id'` 하드코딩
- `apps/api/src/routes/brainstorm.ts` — GET/POST/DELETE 있음, PATCH 누락
- `apps/api/src/auth.ts` — Better Auth 설정됨, 라우트에 미들웨어 미적용
- DB 마이그레이션 미실행 (스키마만 정의됨)
- 나머지 리소스 라우트 없음: spec, marketing, pricing, export

---

## Week 1: 인증 + 프로젝트 CRUD

- [x] DB 마이그레이션 실행 (drizzle-kit push 또는 generate+migrate)
- [x] Better Auth 라우트 마운트 (`/api/auth/**`) + 인증 미들웨어 구현
- [x] `projects.ts` — `userId` 하드코딩 제거, 인증된 사용자 ID 사용, 본인 프로젝트만 조회/수정/삭제
- [x] `brainstorm.ts` — PATCH 엔드포인트 추가 (`/:id/brainstorm/:entryId`), 프로젝트 소유권 검증

## Week 2: 나머지 리소스 API

- [x] `apps/api/src/routes/spec.ts` — ProductSpec CRUD (POST/GET, 프로젝트당 1개)
- [x] `apps/api/src/routes/marketing.ts` — MarketingAsset CRUD (POST/GET/DELETE)
- [x] `apps/api/src/routes/pricing.ts` — PricingPlan CRUD (POST/GET, 프로젝트당 1개)
- [x] `apps/api/src/routes/export.ts` — ExportDocument CRUD (POST/GET/:docId)
- [x] `app.ts` — 새 라우터 4개 마운트
- [x] 전체 typecheck + lint + 테스트 통과

---

## 검증 기준

- `bun run typecheck` — 에러 0
- `bun run lint` — 경고 0
- `bun run test` — 전체 통과
- `curl http://localhost:3001/health` — `{"status":"ok"}` 응답
- 인증 없이 `/api/projects` 접근 시 401 반환
- 인증 후 프로젝트 CRUD 정상 동작
