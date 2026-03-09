# Phase 5: 소프트 런칭

> 실행 계획: `docs/product/execution-plan.md` Phase 5 기반
> 목표: 랜딩 페이지, 얼리억세스 폼, 인앱 피드백 버튼 — 런칭 준비 완료

---

## 작업 목록

- [x] 랜딩 페이지 — `apps/web/src/app/page.tsx` 히어로 + 5단계 기능 섹션 + CTA (더 이상 /dashboard 리다이렉트 아님)
- [x] 얼리억세스 폼 컴포넌트 — 이메일 입력 + "무료로 시작하기" CTA (로컬 상태, /auth 리다이렉트)
- [ ] 인앱 피드백 버튼 — 대시보드 레이아웃에 고정 피드백 버튼 + 모달

---

## 카피 소스
- `docs/marketing/branding-draft.md` — 히어로 헤드라인, 서브텍스트, 기능 설명, CTA 문구

## 검증 기준

- `bun run typecheck` — 에러 0
- `bun run lint` — 경고 0
- Oracle APPROVE
