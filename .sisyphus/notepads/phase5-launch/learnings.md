# Phase 5 Launch — Learnings

## [2026-03-10] Landing page early-access routing

- `apps/web/src/app/page.tsx`는 `'use client'`로 전환하고 `useRouter` + controlled `Input` 조합을 쓰면 랜딩 페이지에서도 이메일 수집 UI와 `/auth` 이동 CTA를 한 파일 안에서 단순하게 처리할 수 있음
- shadcn/ui `Button`의 `asChild` 패턴은 상단 네비와 하단 CTA에서 `next/link`를 그대로 감싸는 방식이 자연스럽고, 실제 submit 동작이 필요한 히어로 폼에서는 일반 `button` 타입으로 분리하는 편이 명확함
- 카드 기반 5단계 소개 섹션은 `CardHeader`에 아이콘 배지, `CardContent`에 설명을 두고 `hover:shadow-md transition-shadow`만 더해도 기존 디자인 시스템을 벗어나지 않으면서 랜딩 페이지 밀도를 안정적으로 올릴 수 있음

## [2026-03-10] Dashboard feedback entrypoint

- 서버 컴포넌트인 `apps/web/src/app/dashboard/layout.tsx`에서도 클라이언트 컴포넌트인 `apps/web/src/components/ui/feedback-button.tsx`를 직접 렌더링할 수 있어 대시보드 레이아웃을 `'use client'`로 바꾸지 않고 고정 피드백 CTA를 추가할 수 있음
- 피드백 모달은 `Dialog`의 controlled `open` 상태와 `submitted` 플래그를 분리하면 제출 직후 감사 메시지를 보여준 뒤 2초 후 자동으로 닫고 입력값까지 안전하게 초기화하는 흐름을 간단히 만들 수 있음

## [2026-03-10] Premium dark landing redesign pattern

- `apps/web/src/app/page.tsx`에서 다크 톤 브랜딩을 강하게 유지하려면 컬러 핵심값(`'#080c14'`, `'#f8fafc'`, `'#94a3b8'`)과 앰버 CTA 그라디언트를 Tailwind 팔레트 대신 `style={{}}`로 직접 고정하는 방식이 시안 일관성 유지에 유리함
- 분위기 레이어는 fixed 배경 2개(미세 그리드 + 상단 radial glow)를 `pointer-events-none`/`z-0`로 깔고 실제 콘텐츠를 `relative z-10` 래퍼로 분리하면 섹션 구조를 바꾸지 않고도 깊이감 있는 랜딩 비주얼을 만들 수 있음
- 5단계 카드 섹션은 `step` 메타데이터(`01`~`05`)를 데이터 소스로 명시하고 마지막 카드에 `lg:col-start-2`를 조건부로 주면 3열 레이아웃 마지막 행 중심 정렬을 깔끔하게 유지할 수 있음
