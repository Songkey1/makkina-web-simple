# Phase 4 Integration — Learnings

## [2026-03-10] 에러 경계 및 에이전트 실패 UI

- Next.js App Router 에러 경계 파일(`app/error.tsx`, 세그먼트별 `error.tsx`)은 `'use client'`와 `error/reset` props가 필요하고 `useEffect`에서 `console.error(error)` 패턴을 쓰는 편이 안전함
- 공통 에러 UI는 shadcn/ui `Card` + `Button` 조합으로 맞추면 전체 앱 톤과 자연스럽게 연결됨
- 프로젝트 세그먼트 에러 경계에서는 재시도 액션과 함께 `/dashboard` 복귀 링크를 같이 두면 복구 경로가 명확해짐
- AI 실패용 재사용 컴포넌트는 기본 한국어 메시지와 선택적 `onRetry` 버튼만 받아도 대부분의 agent action 실패 상태를 커버 가능함
- `apps/web`에는 기존 `lint` 스크립트가 없어 `bun run lint` 검증을 위해 `apps/web/lint.ts`에서 `bunx @biomejs/biome check .`를 호출하는 방식이 동작함

## [2026-03-10] Agents Vitest output validation

- `packages/agents`는 루트 `vitest.config.ts`의 workspace 탐색만 맞춰주면 별도 의존성 추가 없이 패키지 전용 테스트 실행이 가능함
- 보호된 `BaseAgent.callLLM`은 `as any` 없이 구조적 타입 단언으로 `vi.spyOn(BaseAgent.prototype, 'callLLM')` 패턴을 유지하면서 안전하게 mock 할 수 있음
- 에이전트 출력 검증 테스트는 `durationMs`처럼 가변 필드를 정규화한 뒤 inline snapshot을 쓰면 응답 shape와 execution 메타데이터를 함께 고정할 수 있음
- Bun 루트 스크립트가 있는 모노레포에서는 `bun run test --filter <workspace>`가 필터를 하위 명령으로 넘기므로, 정확한 워크스페이스 실행을 원하면 루트 래퍼 스크립트에서 `bun run --filter <workspace> test`로 재위임하는 방식이 안정적임
