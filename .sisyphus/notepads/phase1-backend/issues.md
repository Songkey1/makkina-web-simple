# Phase 1 Backend — Issues

## [2026-03-10] 알려진 문제점

### 1. userId 하드코딩
- 파일: `apps/api/src/routes/projects.ts:22`
- 내용: `const userId = 'placeholder-user-id';`
- 해결: Better Auth 세션에서 userId 추출하는 미들웨어 구현 필요

### 2. brainstorm PATCH 누락
- 파일: `apps/api/src/routes/brainstorm.ts`
- 내용: `PATCH /:id/brainstorm/:entryId` 엔드포인트 없음
- 해결: rawText, category, order 수정 가능한 PATCH 추가

### 3. DB 마이그레이션 미실행
- 스키마는 정의됐지만 실제 DB 테이블 없음
- PostgreSQL이 docker-compose로 실행 중인지 확인 필요
- `bun run db:push` 실행 필요

### 4. 인증 미들웨어 미적용
- Better Auth 설정은 됐지만 라우트 보호 없음
- 모든 `/api/projects/*` 라우트가 인증 없이 접근 가능
- 해결: Hono 미들웨어로 세션 검증 추가

### 5. 프로젝트 소유권 검증 없음
- GET /api/projects — 모든 사용자의 프로젝트 반환 (보안 취약)
- 해결: WHERE userId = currentUser.id 조건 추가
