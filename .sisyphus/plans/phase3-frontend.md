# Phase 3: 프론트엔드 UI 구현

> 실행 계획: `docs/product/execution-plan.md` Phase 3 기반
> 목표: Next.js 15 App Router 기반 5단계 위저드 UI 완성

---

## 현재 상태 (시작 전)

- 모든 페이지가 스텁 (`"구현 예정"` 텍스트만 있음)
- shadcn/ui 미설치 (tailwindcss만 있음)
- Stores 정의됨 (project-store, ui-store, auth-store)
- API client 존재 (`src/lib/api-client.ts`)
- Tiptap 미설치 (브레인스토밍 에디터에 필요)

---

## Week 5: 대시보드 + 브레인스토밍

- [x] shadcn/ui 설치 + 핵심 컴포넌트 추가 (Button, Card, Dialog, Input, Textarea, Badge, Separator)
- [x] 공통 레이아웃 — 사이드바 + 위저드 스텝 네비게이션 (`src/app/layout.tsx` 업데이트)
- [x] 인증 페이지 — 로그인/회원가입 폼 (`src/app/auth/page.tsx`)
- [x] 대시보드 페이지 — ProjectCard + CreateProjectDialog + EmptyState (`src/app/dashboard/page.tsx`)
- [x] 브레인스토밍 페이지 — IdeaEditor (textarea) + AI 구조화 결과 카드 + 카테고리 필터 (`src/app/project/[id]/brainstorm/page.tsx`)
- [x] 제품 정의 페이지 — FeatureList + UserStoryCard + AI 생성 버튼 (`src/app/project/[id]/spec/page.tsx`)

## Week 6: 마케팅 + 가격 + 내보내기

- [x] 마케팅 페이지 — CopyPreview + AssetTypeSelector + RegenerateButton (`src/app/project/[id]/marketing/page.tsx`)
- [x] 가격 설계 페이지 — TierCard + TierBuilder + AI 생성 버튼 (`src/app/project/[id]/pricing/page.tsx`)
- [x] 내보내기 페이지 — DocumentPreview + FormatSelector + DownloadButton (`src/app/project/[id]/export/page.tsx`)
- [ ] 전체 typecheck + lint + 커밋

---

## 검증 기준

- `bun run typecheck` — 에러 0
- `bun run lint` — 경고 0
- 모든 페이지 Next.js 빌드 통과
- Oracle APPROVE
