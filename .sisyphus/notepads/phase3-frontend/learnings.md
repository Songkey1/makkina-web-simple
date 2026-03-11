# Phase 3 Frontend — Learnings

## [2026-03-10] 초기 분석

### 현재 web 앱 구조
- 모든 페이지 스텁 (16개 파일)
- shadcn/ui 미설치 — package.json에 없음
- tailwindcss는 있음 (tailwind.config.ts, postcss.config.js)
- Zustand 스토어 3개 정의됨 (project-store, ui-store, auth-store)
- `src/lib/api-client.ts` — GET/POST/PATCH/DELETE 지원
- Next.js 15 App Router 사용
- Tiptap 미설치 (브레인스토밍 에디터에 필요)

### shadcn/ui 설치 방법 (Bun 환경)
- `bunx shadcn@latest init` — 인터랙티브하여 사용 불가
- 대신: 의존성 수동 설치 + components.json 생성 + 컴포넌트 직접 파일 작성

### API URL
- NEXT_PUBLIC_API_URL = http://localhost:3001 (기본값, api-client.ts에 있음)

### 중요: 'use client' 지시어
- Zustand store 사용하는 컴포넌트: 'use client' 필수
- API 호출 컴포넌트: 'use client' 필수
- 순수 서버 컴포넌트는 'use client' 없어도 됨
## [2026-03-10] shadcn/ui 설치 + 공통 레이아웃
- 설치된 패키지: class-variance-authority, clsx, tailwind-merge, lucide-react, @radix-ui/react-dialog, @radix-ui/react-separator, @radix-ui/react-slot, tailwindcss-animate
- 생성된 파일: apps/web/components.json, apps/web/src/components/ui/utils.ts, apps/web/src/components/ui/button.tsx, apps/web/src/components/ui/card.tsx, apps/web/src/components/ui/input.tsx, apps/web/src/components/ui/textarea.tsx, apps/web/src/components/ui/badge.tsx, apps/web/src/components/ui/separator.tsx, apps/web/src/components/ui/dialog.tsx, apps/web/src/components/layout/Sidebar.tsx, apps/web/src/components/layout/WizardNav.tsx
- tsconfig path alias 상태: 있었음

## [2026-03-10] 인증/대시보드 페이지
- 구현한 파일: apps/web/src/app/auth/page.tsx, apps/web/src/app/dashboard/page.tsx, apps/web/src/app/dashboard/layout.tsx, apps/web/src/app/page.tsx
- 실제 API 연동 여부: UI만 (Phase 4에서 완성)
- 주요 패턴: 클라이언트 페이지에서 apiClient + useEffect로 목록 로드, 실패 시 빈 배열 폴백, 다이얼로그 내부 로컬 상태로 생성 폼 제어

## [2026-03-10] 위저드 페이지 구현
- 구현된 파일: apps/web/src/app/project/[id]/layout.tsx, apps/web/src/app/project/[id]/page.tsx, apps/web/src/app/project/[id]/brainstorm/page.tsx, apps/web/src/app/project/[id]/spec/page.tsx, apps/web/src/app/project/[id]/marketing/page.tsx, apps/web/src/app/project/[id]/pricing/page.tsx, apps/web/src/app/project/[id]/export/page.tsx, apps/web/src/app/project/[id]/wizard-data.ts
- useParams 패턴: 클라이언트 페이지와 레이아웃에서 `useParams<{ id: string }>()`로 projectId를 읽고 Link href와 API 경로를 직접 조합
- API 연동 패턴: 초기 `useEffect`에서 GET으로 기존 프로젝트 데이터를 로드하고, 생성 액션은 agent endpoint POST 후 CRUD endpoint에 저장해 다음 단계와 재방문 시 재사용

## [2026-03-10] 인증 페이지 Better Auth 연동
- `apps/web/src/app/auth/page.tsx`는 `apiClient` 대신 직접 `fetch`로 Better Auth endpoint를 호출하고 `credentials: 'include'`를 반드시 포함해야 세션 쿠키가 저장된다.
- 로그인/회원가입 탭은 로컬 state(`email`, `password`, `name`, `isLoading`, `error`)로 제어하고, 탭 전환 시 에러를 즉시 초기화하는 패턴이 UX 상 안전하다.
- 인증 실패 메시지는 서버 원문을 그대로 노출하지 않고 한국어 고정 문구로 매핑하면 UI 일관성이 유지된다.

## [2026-03-10] 설정 페이지 Better Auth 패턴
- `apps/web/src/app/settings/page.tsx`는 `fetch` + `credentials: 'include'`로 Better Auth의 `session`, `update-user`, `change-password`, `sign-out` endpoint를 직접 호출하고, 각 액션별 로딩/성공/에러 state를 분리하면 섹션별 UX가 안정적이다.
- 대시보드 계열 페이지는 `apps/web/src/app/settings/layout.tsx`처럼 `Sidebar` + `FeedbackButton` 조합의 전용 layout을 두고, 실제 페이지는 `max-w-2xl` 단일 컬럼 카드 스택으로 구성하면 설정성 화면에 적합하다.

## [2026-03-10] Planning 스텝(기획) 설계 문서 작성 패턴
- 위저드 문구/흐름은 `spec/page.tsx`와 `marketing/page.tsx`의 클라이언트 패턴을 그대로 따라야 구현 오버헤드가 낮다 (`Step X of Y`, 좌측 입력 카드 + 우측 결과 카드 + 이전/다음 Link).
- `wizard-data.ts`는 "서버 raw -> 화면 모델" 정규화 계층 역할을 담당하므로 Planning 추가 시에도 `extractPlanningResult`, `derivePlanningInput` 형태의 헬퍼를 같은 파일에 두는 것이 일관적이다.
- Planning 카드 구조는 `name/path/priority` 헤더 + `purpose` + `keyComponents` + `userFlows` + `conceptNote`로 고정하면 내보내기 직렬화와 UI 렌더링을 동일 구조로 재사용할 수 있다.
- 스텝 삽입 시 `WizardNav`와 각 페이지의 다음/이전 링크를 동시에 갱신해야 UX 불일치(네비와 본문 불일치)를 피할 수 있다.

## [2026-03-10] 인증 페이지 소셜 로그인 버튼 패턴

- `apps/web/src/app/auth/page.tsx`는 이메일 로그인 `isLoading`과 Google OAuth `isGoogleLoading`을 분리해야 제출 버튼과 소셜 버튼을 서로 안전하게 disable 하면서도 기존 이메일/비밀번호 흐름을 유지할 수 있다.
- Better Auth 소셜 로그인 시작점은 `POST ${API_BASE}/api/auth/sign-in/social` + `credentials: 'include'` + `{ provider, callbackURL }` payload 조합이며, 응답의 `url`을 받아 `window.location.href`로 이동시키는 패턴이 가장 단순하다.
