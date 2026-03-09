# Phase 2 Agents — Learnings

## [2026-03-10] 초기 분석

### 현재 agents 패키지 구조
- `packages/agents/src/base-agent.ts` — abstract BaseAgent 클래스
  - `callLLM(userPrompt: string, model: GenerateTextModel)` 메서드 있음
  - model은 Vercel AI SDK의 LanguageModel 객체 (문자열 아님)
- `packages/agents/src/types.ts` — AgentConfig, AgentInput, AgentOutput, IAgent 인터페이스

### 핵심 문제: package.json main 경로
- 현재: `"main": "./dist/index.js"` — 컴파일된 JS 필요
- 필요: `"main": "./src/index.ts"` — Bun이 TypeScript 직접 실행
- core 패키지의 방식을 따라야 함

### Vercel AI SDK 사용 패턴
```typescript
// provider 임포트
import { anthropic } from '@ai-sdk/anthropic'; 
import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';

// model 생성 (문자열 ID 전달)
const model = anthropic('claude-sonnet-4-6');
const model = openai('gpt-4o');
const model = google('gemini-1.5-pro');

// baseAgent.callLLM 호출
const result = await this.callLLM(prompt, model);
```

### AI_MODELS 상수 — 수정 필요
- CLAUDE_SONNET: `'anthropic/claude-sonnet-4-6'` → 실제: `'claude-sonnet-4-6'` (provider prefix 없이)
- CLAUDE_HAIKU: `'anthropic/claude-haiku-4-5'` → 실제: `'claude-haiku-4-5'`
- GPT: `'openai/gpt-5.4'` → 실제: `'gpt-4o'`
- GEMINI: `'google/gemini-3.1-pro'` → 실제: `'gemini-1.5-pro'`

### JSON 파싱 패턴
LLM이 JSON만 반환하도록 프롬프트에 명시 필요:
```
응답은 반드시 유효한 JSON 객체만 반환하세요. 마크다운 코드블록 없이.
```
그리고 parse 후 validate:
```typescript
try {
  const parsed = JSON.parse(result.text);
  // validate...
} catch (e) {
  return { success: false, error: 'JSON parse failed', ... };
}
```

### AgentOutput 타입 형식
```typescript
{
  success: boolean;
  data: T;
  error?: string;
  execution: Omit<AgentExecution, 'id' | 'createdAt'>;
}
```
여기서 `execution.tokenUsage`는 `{ prompt: number, completion: number, total: number }` 형태.
callLLM 반환값의 usage를 그대로 사용하면 됨.

## [2026-03-10] package.json & AI_MODELS 수정 완료

### 변경사항
1. **packages/agents/package.json**
   - `"main": "./dist/index.js"` → `"main": "./src/index.ts"`
   - `"types": "./dist/index.d.ts"` 제거 (최상위)
   - `exports["."].types`: `"./dist/index.d.ts"` → `"./src/index.ts"`
   - `exports["."].default`: `"./dist/index.js"` → `"./src/index.ts"`
   - 결과: Bun이 TypeScript 직접 실행 가능

2. **packages/core/src/constants/index.ts**
   - CLAUDE_SONNET: `'anthropic/claude-sonnet-4-6'` → `'claude-sonnet-4-6'`
   - CLAUDE_HAIKU: `'anthropic/claude-haiku-4-5'` → `'claude-haiku-4-5'`
   - GPT: `'openai/gpt-5.4'` → `'gpt-4o'` (실제 존재하는 모델)
   - GEMINI: `'google/gemini-3.1-pro'` → `'gemini-1.5-pro'` (실제 존재하는 모델)
   - 결과: Vercel AI SDK provider 함수에 직접 전달 가능한 형식

### 검증
- ✅ `bun run typecheck` 통과 (exit code 0)
- ✅ LSP diagnostics clean (packages/core/src/constants/index.ts)
- ✅ 파일 수정 완료 및 검증됨

## [2026-03-10] BrainstormAgent execute() 구현 패턴

### 적용 패턴
- `@ai-sdk/anthropic`의 `anthropic(AI_MODELS.CLAUDE_SONNET)`으로 provider model 객체 생성 후 `BaseAgent.callLLM`에 전달
- system prompt는 `BaseAgent`가 처리하므로 `execute()`에서는 user prompt만 구성
- user prompt에 `rawTexts`와 `existingEntries`를 모두 포함하고 JSON only 응답 스키마를 명시

### 파싱/검증
- `JSON.parse(result.text)` 이후 `structured` 배열 존재 여부를 먼저 체크
- 각 item에 대해 `category/text/confidence` 타입 검증을 수행하고 category는 허용 집합(`idea|target|problem|differentiator|risk|question`)으로 제한
- 파싱/검증 실패 시 `success: false` + `JSON parsing failed: ...` 형식의 명시적 에러 반환

### 실행 메타데이터
- 성공/실패 모두 `execution` 필드를 채우고 duration/token usage 기록
- LLM 호출 자체 실패(API 키/네트워크) 시 outer try-catch에서 token usage 0으로 실패 응답 반환

### 검증
- ✅ `bun run typecheck` 통과
- ✅ LSP diagnostics clean (`packages/agents/src/agents/brainstorm-agent.ts`)

## [2026-03-10] ProductSpecAgent execute() 구현 패턴

### 적용 패턴
- `anthropic(AI_MODELS.CLAUDE_SONNET)` 모델 객체를 생성해 `BaseAgent.callLLM` 호출
- user prompt에 `projectName`, `brainstormEntries`, optional `constraints`를 모두 포함하고 JSON only 응답 스키마를 명시
- `emptySpec` 기본값을 두어 실패 응답에서도 `ProductSpecOutput` 형태를 항상 유지

### 파싱/검증
- `JSON.parse(result.text)` 후 `spec` 객체 존재를 먼저 검증
- `summary`는 non-empty string, `targetUsers/coreProblems/coreFeatures/assumptions`는 `string[]`인지 각각 엄격 검증
- 파싱/검증 실패는 inner try-catch에서 `JSON parsing failed: ...` 에러로 분리 반환

### 실행 메타데이터
- 성공/파싱실패 모두 LLM usage를 `execution.tokenUsage`에 반영
- LLM 호출 실패는 outer try-catch에서 `LLM call failed: ...`로 반환하고 token usage 0 처리
- `execution.output`은 `AgentExecutionSchema`와 맞추기 위해 `Record<string, unknown>` 형태(`{ spec: ... }`)로 저장

### 검증
- ✅ `bun run typecheck` 통과
- ✅ LSP diagnostics clean (`packages/agents/src/agents/product-spec-agent.ts`)

## ExportAgent Implementation (2026-03-10)

### Pattern Applied
- Dual try-catch: outer for LLM failures, inner for JSON parsing
- Format validation using `isValidFormat()` type guard
- Content validation using `isNonEmptyString()` type guard
- Format-specific instructions in user prompt (JSON/HTML/Markdown)

### Key Details
- Uses `anthropic(AI_MODELS.CLAUDE_HAIKU)` from `@ai-sdk/anthropic`
- Prompt includes JSON schema with format field matching input
- Empty output factory pattern for consistent error handling
- Token usage captured from result.usage in both success and parsing-error paths
- Outer catch returns zero tokens (LLM call failed)

### Validation Chain
1. JSON parse
2. Check root structure has 'document' key
3. Check document is object
4. Validate format is one of: 'markdown' | 'json' | 'html'
5. Validate content is non-empty string

### Success Criteria Met
✅ typecheck: 0 errors
✅ LSP diagnostics: clean
✅ Follows marketing-agent pattern exactly
✅ No `as any` or `@ts-ignore`
✅ Proper error messages for debugging

## [2026-03-10] API agent trigger route pattern

### 적용 패턴
- `apps/api/src/routes/agents.ts`는 `new Hono<{ Variables: AuthVariables }>()` + `router.use('*', requireAuth)` 조합으로 구성
- 프로젝트 소유권 검증은 기존 CRUD 라우트와 동일하게 `verifyProjectOwnership(projectId, userId)` 헬퍼를 재사용하는 방식으로 맞춤
- 각 트리거 엔드포인트는 `agent.execute(...)` 직후 `agent_executions` 테이블에 성공/실패 모두 기록하고, HTTP 응답은 `{ success, data|error }` 형태로 통일

### 타입 주의점
- `exactOptionalPropertyTypes`가 켜져 있어서 optional payload 필드는 `foo: maybeUndefined`로 넘기면 에러가 남
- API route에서 에이전트 입력을 만들 때는 `...(body.foo ? { foo: body.foo } : {})` 형태로 optional key 자체를 조건부 포함해야 안전함

### 검증
- ✅ `bun run typecheck` 통과
- ✅ LSP diagnostics clean (`apps/api/src/routes/agents.ts`, `apps/api/src/app.ts`)
