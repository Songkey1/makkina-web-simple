# Phase 2 Agents — Issues

## [2026-03-10] 알려진 문제점

### 1. agents package.json main 경로 오류
- 파일: `packages/agents/package.json`
- 문제: `"main": "./dist/index.js"` — dist/ 디렉토리 없음, 컴파일 안 됨
- 해결: `"main": "./src/index.ts"`, `"exports": { ".": { "types": "./src/index.ts", "default": "./src/index.ts" } }` 로 수정

### 2. AI_MODELS 상수에 존재하지 않는 모델 ID
- 파일: `packages/core/src/constants/index.ts`
- 문제: `gpt-5.4` (없음), `gemini-3.1-pro` (없음)
- 해결: `gpt-4o`, `gemini-1.5-pro` 로 수정

### 3. 에이전트 스텁 — 실제 LLM 호출 없음
- 파일: `packages/agents/src/agents/*.ts` (5개)
- 문제: 전부 `error: 'Not yet implemented - Phase 2'` 반환
- 해결: Phase 2 구현

### 4. API 에이전트 트리거 엔드포인트 없음
- AI 에이전트를 호출하는 API 엔드포인트 미존재
- Phase 2에서 `analyze`, `generate` 엔드포인트 추가 필요

### 5. AgentExecution 로깅 없음
- 에이전트 실행 결과를 `agent_executions` 테이블에 저장하는 코드 없음
- Phase 2에서 모든 에이전트 실행 후 DB 로깅 추가 필요

## [2026-03-10] 작업 중 발견한 gotcha

### exactOptionalPropertyTypes로 인한 payload 조립 에러
- 파일: `apps/api/src/routes/agents.ts`
- 문제: optional 필드를 `undefined` 값으로 포함하면 `BrainstormInput/ProductSpecInput/MarketingInput/PricingInput` payload 타입에 할당 불가
- 해결: optional 필드는 조건부 spread로 key 자체를 생략 (`...(body.foo ? { foo: body.foo } : {})`)
