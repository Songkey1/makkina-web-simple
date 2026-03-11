# Phase 1 Backend — Learnings

## [2026-03-10] 초기 분석

### 현재 API 구조
- `apps/api/src/app.ts` — Hono 앱 팩토리, CORS/logger/prettyJSON 미들웨어 적용
- `apps/api/src/auth.ts` — Better Auth 인스턴스 (drizzleAdapter 사용)
- `apps/api/src/db/schema.ts` — 8개 테이블 정의 완료 (users, projects, brainstormEntries, productSpecs, marketingAssets, pricingPlans, exportDocuments, agentExecutions)
- `apps/api/src/routes/projects.ts` — 5개 엔드포인트 (GET/, POST/, GET/:id, PATCH/:id, DELETE/:id), userId 하드코딩
- `apps/api/src/routes/brainstorm.ts` — 3개 엔드포인트 (GET, POST, DELETE), PATCH 누락

### Better Auth 패턴
- `betterAuth()` 인스턴스가 `auth.ts`에 있음
- Hono에서 Better Auth 사용 시: `auth.handler(req)` 패턴 또는 `fromNodeHeaders` 헬퍼 사용
- 인증 미들웨어: `auth.api.getSession({ headers: c.req.raw.headers })` 로 세션 조회

### Drizzle 패턴
- `db.select().from(table).where(eq(table.field, value))` — 기본 조회
- `db.insert(table).values({...}).returning()` — 삽입 후 반환
- `db.update(table).set({...}).where(...).returning()` — 수정 후 반환
- `db.delete(table).where(...).returning()` — 삭제 후 반환

### 주의사항
- Next.js 15 dynamic params는 `Promise<{id: string}>` 타입 (이미 수정됨, API는 해당 없음)
- `apps/api`는 Bun 런타임, Node.js 호환 API 사용 가능
- DB 마이그레이션: `drizzle.config.ts` 확인 후 `bun run db:push` 또는 `bun run db:migrate`
- Hono `createMiddleware`로 Better Auth 세션 가드를 만들 때 인증 실패는 `return c.json(..., 401)`, 성공 경로는 `return next()`로 반환해야 `tsc --noEmit`에서 "Not all code paths return a value" 오류를 피할 수 있음

## [2026-03-10] projects 라우트 인증/소유권 패턴

- `new Hono<{ Variables: AuthVariables }>()` + `projectsRouter.use('*', requireAuth)` 조합으로 라우터 전체에 Better Auth 세션 기반 가드를 일괄 적용할 수 있음
- 프로젝트 단건 조회/수정/삭제는 먼저 `projects.id`로 조회한 뒤 `project.userId !== c.get('userId')`를 검사하면 404와 403을 명확히 구분할 수 있음
- 프로젝트 목록/생성 엔드포인트는 항상 `c.get('userId')`를 직접 사용해 사용자 스코프를 강제하고 하드코딩된 테스트용 `userId`를 남기지 말아야 함

## [2026-03-10] brainstorm 라우트 인증/소유권 패턴

- 브레인스토밍 하위 리소스도 `new Hono<{ Variables: AuthVariables }>()`와 `router.use('*', requireAuth)`를 적용해 라우트 단위로 세션 가드를 통일한다
- `/:id/brainstorm` 계열 엔드포인트는 먼저 `projects` 테이블에서 프로젝트를 조회해 존재 여부(404)와 소유권 불일치(403)를 분기한 뒤 실제 `brainstorm_entries` 작업을 수행한다
- `PATCH`/`DELETE`는 `entryId`만 조건으로 쓰지 말고 `brainstormEntries.projectId`도 함께 조건에 포함해, 소유한 다른 프로젝트 경로로 타 프로젝트 엔트리를 수정/삭제하지 못하게 막는다

## [2026-03-10] product spec 라우트 upsert 패턴

- `product_specs`처럼 `projectId`에 unique 제약이 있는 1:1 하위 리소스는 `POST /:id/spec`에서 `insert(...).onConflictDoUpdate({ target: productSpecs.projectId, set: ... })`로 생성/갱신을 한 엔드포인트로 합칠 수 있다
- 요청 바디 스키마는 `projectId`를 포함하지 않는 `CreateProductSpecSchema`로 두고, 라우트에서 URL 파라미터의 `projectId`를 별도로 주입하면 클라이언트가 소유 프로젝트를 바꿔치기하는 입력을 막을 수 있다
- `GET /:id/spec`도 브레인스토밍과 같은 프로젝트 소유권 검증 헬퍼를 먼저 호출한 뒤 `productSpecs.projectId` 기준 조회를 수행하면 404(프로젝트 없음/스펙 없음)와 403(타 사용자 프로젝트)을 안정적으로 분리할 수 있다

## [2026-03-10] marketing asset 라우트 패턴

- `marketing_assets`처럼 프로젝트에 여러 행이 매달리는 1:N 하위 리소스는 `GET /:id/marketing`, `POST /:id/marketing`, `DELETE /:id/marketing/:assetId` 조합으로 구성하고, 삭제 시 `assetId`와 `projectId`를 함께 조건에 넣어 교차 프로젝트 삭제를 막는다
- 마케팅 생성 스키마는 `projectId`를 포함하지 않는 `CreateMarketingAssetSchema`로 두고, 라우트에서 URL 파라미터의 `projectId`를 별도 주입해 소유 프로젝트 위조 입력을 차단한다
- `marketing.ts`도 `spec.ts`와 같은 `verifyProjectOwnership()` 헬퍼와 `requireAuth` 라우터 레벨 미들웨어를 재사용하면 404/403 분기 규칙을 하위 리소스 전반에 일관되게 유지할 수 있다

## [2026-03-10] pricing plan 1:1 하위 리소스 패턴

- `pricing_plans`처럼 `projectId`가 unique인 1:1 하위 리소스는 `POST /:id/pricing`에서 `insert(...).onConflictDoUpdate({ target: pricingPlans.projectId, set: ... })`로 생성과 갱신을 같은 엔드포인트로 처리할 수 있다
- 가격 설계 요청 스키마는 `projectId`와 `id`를 제외한 `CreatePricingPlanSchema`로 두고, 라우트에서 URL 파라미터의 `projectId`를 주입해야 소유 프로젝트 위조 입력을 막을 수 있다
- `GET /:id/pricing`와 `POST /:id/pricing` 모두 `requireAuth` + `verifyProjectOwnership()`를 먼저 통과시킨 뒤 `pricingPlans.projectId` 기준으로 조회/업서트를 수행하면 404/403 규칙을 기존 하위 리소스 라우트와 동일하게 유지할 수 있다

## [2026-03-10] export document 1:N 하위 리소스 패턴

- `export_documents`는 프로젝트당 여러 문서를 보관하므로 `POST /:id/export`에서 항상 새 레코드를 `insert(...).returning()`으로 생성하고 업서트를 쓰지 않는다
- `GET /:id/export/:docId`는 `requireAuth`와 프로젝트 소유권 검증을 먼저 통과시킨 뒤 `exportDocuments.id`와 `exportDocuments.projectId`를 함께 조건에 넣어 교차 프로젝트 문서 접근을 막는다
- 공유 스키마는 `CreateExportDocumentSchema`처럼 URL 파라미터를 제외한 입력만 받도록 두고, 라우트에서 `projectId`를 주입해 클라이언트가 소유 프로젝트를 위조하지 못하게 한다

## [2026-03-10] Better Auth Drizzle adapter 스키마 연결 패턴

- Better Auth Drizzle 어댑터는 Drizzle 인스턴스의 full schema에 의존하기보다 `drizzleAdapter(db, { provider: 'pg', schema: authSchema })`로 `user/session/account/verification` 모델을 명시적으로 전달해야 `model "user" was not found` 초기화 오류를 안정적으로 피할 수 있다.
- 앱 도메인 테이블(`schema.ts`)과 인증 테이블(`auth-schema.ts`)을 분리해도, `db` 생성 시 `{ ...schema, ...authSchema }`로 합쳐 전달하면 기존 쿼리 타입 추론을 유지하면서 Better Auth 런타임 요구사항을 함께 만족시킬 수 있다.
- `drizzle-kit push`가 별도 auth 스키마 파일을 반영하게 하려면 `apps/api/drizzle.config.ts`의 `schema` 설정을 단일 파일 경로가 아닌 배열(또는 glob)로 확장해야 실제 DB에 auth 테이블이 생성된다.

## [2026-03-10] Better Auth Google OAuth 조건부 활성화

- `apps/api/src/env.ts`에서 `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`를 `z.string().min(1).optional()`로 선언하면 로컬 기본 로그인 흐름을 깨지 않고 Google OAuth 설정 유무만 토글할 수 있다.
- `apps/api/src/auth.ts`의 `socialProviders`는 빈 객체 고정값 대신 조건부 object spread 패턴을 쓰면 두 값이 모두 있을 때만 `google` provider가 등록되어 개발/배포 환경 차이를 안전하게 흡수한다.
