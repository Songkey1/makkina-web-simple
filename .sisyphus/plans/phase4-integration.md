# Phase 4: 통합 & QA

> 실행 계획: `docs/product/execution-plan.md` Phase 4 기반
> 목표: E2E 테스트, 에러 처리, 배포 셋업

---

## 작업 목록

- [x] 전역 에러 바운더리 — Next.js error.tsx + 에이전트 실패 폴백 UI
- [x] 에이전트 스냅샷 테스트 — 고정 입력 → 출력 형식 검증 (Vitest)
- [ ] E2E 테스트 — Playwright 전체 흐름 (생성 → 내보내기)
- [ ] 배포 셋업 — Vercel (web) + Railway/Fly.io (api) 설정 파일

---

## 검증 기준

- `bun run test` — 에이전트 스냅샷 테스트 통과
- `bun run typecheck` — 에러 0
- `bun run lint` — 경고 0
- Oracle APPROVE
