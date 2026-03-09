# Phase 5 Launch — Learnings

## [2026-03-10] Landing page early-access routing

- `apps/web/src/app/page.tsx`는 `'use client'`로 전환하고 `useRouter` + controlled `Input` 조합을 쓰면 랜딩 페이지에서도 이메일 수집 UI와 `/auth` 이동 CTA를 한 파일 안에서 단순하게 처리할 수 있음
- shadcn/ui `Button`의 `asChild` 패턴은 상단 네비와 하단 CTA에서 `next/link`를 그대로 감싸는 방식이 자연스럽고, 실제 submit 동작이 필요한 히어로 폼에서는 일반 `button` 타입으로 분리하는 편이 명확함
- 카드 기반 5단계 소개 섹션은 `CardHeader`에 아이콘 배지, `CardContent`에 설명을 두고 `hover:shadow-md transition-shadow`만 더해도 기존 디자인 시스템을 벗어나지 않으면서 랜딩 페이지 밀도를 안정적으로 올릴 수 있음
