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

## [2026-03-10] Web Playwright E2E setup

- `apps/web`의 API 클라이언트는 `NEXT_PUBLIC_API_URL` 기본값으로 `http://localhost:3001`를 사용하므로 Playwright route mock도 `**/api/...` 패턴으로 외부 포트를 포함해 가로채는 편이 안전함
- 인증 화면은 별도 접근성 tab role 없이 버튼 상태와 조건부 필드 렌더링으로 탭을 전환하므로 E2E에서는 heading 텍스트와 `이름` 필드 노출 여부를 함께 검증하면 덜 brittle 함
- 위저드 페이지들은 공통으로 프로젝트/브레인스토밍 데이터를 선조회하고 일부 단계는 `spec`, `marketing`, `pricing` 조회 실패를 자체 복구하므로 흐름 테스트에서는 선택적 리소스에 404 JSON을 돌려주는 mock만으로도 페이지 전환을 안정적으로 검증할 수 있음
