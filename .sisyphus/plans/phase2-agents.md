# Phase 2: AI 에이전트 구현

> 실행 계획: `docs/product/execution-plan.md` Phase 2 기반
> 목표: 5개 AI 에이전트 실제 구현 + API 트리거 엔드포인트 + AgentExecution 로깅

---

## 현재 상태 (시작 전)

- `packages/agents/src/agents/*.ts` — 5개 스텁, 전부 "Not yet implemented - Phase 2" 반환
- `packages/agents/package.json` — `main: ./dist/index.js` (컴파일 필요, core처럼 src 직접 참조로 수정 필요)
- `packages/core/src/constants/index.ts` — AI_MODELS에 존재하지 않는 모델 ID (`gpt-5.4`, `gemini-3.1-pro`)
- Vercel AI SDK 의존성 이미 설치됨 (`ai`, `@ai-sdk/anthropic`, `@ai-sdk/openai`, `@ai-sdk/google`)

---

## Week 3: 브레인스토밍 + 제품 스펙

- [x] `packages/agents/package.json` — `main`/`exports`를 `./src/index.ts`로 수정 (Bun 네이티브 TS 실행)
- [x] `packages/core/src/constants/index.ts` — AI_MODELS 실제 모델 ID로 수정 (`claude-sonnet-4-6`, `claude-haiku-4-5`, `gpt-4o`, `gemini-1.5-pro`)
- [x] `packages/agents/src/agents/brainstorm-agent.ts` — Claude Sonnet 실제 LLM 호출, JSON 구조화 출력
- [x] `packages/agents/src/agents/product-spec-agent.ts` — Claude Sonnet 실제 LLM 호출, 제품 스펙 생성

## Week 4: 마케팅 + 가격 + 내보내기 + API 연결

- [x] `packages/agents/src/agents/marketing-agent.ts` — Gemini 실제 LLM 호출, 마케팅 카피 생성
- [x] `packages/agents/src/agents/pricing-agent.ts` — GPT-4o 실제 LLM 호출, 가격 전략 생성
- [x] `packages/agents/src/agents/export-agent.ts` — Claude Haiku 실제 LLM 호출, Markdown 문서 생성
- [x] API 에이전트 트리거 엔드포인트 구현:
  - `POST /api/projects/:id/brainstorm/analyze` — BrainstormAgent 실행
  - `POST /api/projects/:id/spec/generate` — ProductSpecAgent 실행
  - `POST /api/projects/:id/marketing/generate` — MarketingAgent 실행
  - `POST /api/projects/:id/pricing/generate` — PricingAgent 실행
- [x] AgentExecution DB 로깅 (모든 에이전트 실행 후 `agent_executions` 테이블에 저장)
- [x] 전체 typecheck + lint + 커밋

---

## 검증 기준

- `bun run typecheck` — 에러 0
- `bun run lint` — 경고 0
- 각 에이전트 `execute()` 메서드: `success: true` 반환 (환경변수 있을 때)
- API 트리거 엔드포인트: 인증 필요, 200 또는 202 반환
