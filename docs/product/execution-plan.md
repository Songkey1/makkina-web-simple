# 서비스갓 플랫폼 — 실행 계획

> MVP 구현부터 첫 사용자 확보까지의 로드맵

---

## 1. 실행 단계 요약

```
Phase 0: 프로젝트 셋업 ──── 1주
Phase 1: 코어 백엔드 ────── 2주
Phase 2: 에이전트 구현 ──── 2주
Phase 3: 프론트엔드 ─────── 2주
Phase 4: 통합 & QA ──────── 1주
Phase 5: 소프트 런칭 ────── 1주
                     총 약 9주
```

---

## 2. Phase 0: 프로젝트 셋업 (1주)

### 인프라 & 모노레포

| 작업 | 상세 | 산출물 |
|------|------|--------|
| Bun 워크스페이스 설정 | root package.json + workspaces 정의 | `package.json`, `bun.lock` |
| TypeScript 설정 | root tsconfig + 워크스페이스별 extends | `tsconfig.json` × 5 |
| 린터/포매터 | Biome (ESLint+Prettier 대체, 빠름) | `biome.json` |
| 테스트 프레임워크 | Vitest (Bun 호환) | `vitest.config.ts` |
| CI 파이프라인 | GitHub Actions — lint, type-check, test | `.github/workflows/ci.yml` |
| 환경 변수 | `.env.example` + dotenv 설정 | `.env.example` |

### apps/api 초기화

| 작업 | 상세 |
|------|------|
| Hono 앱 스캐폴드 | entry point, 미들웨어 체인, 에러 핸들러 |
| DB 연결 | Drizzle + PostgreSQL (docker-compose로 로컬 DB) |
| 스키마 정의 | `data-models.md` 기반 Drizzle 스키마 |
| 마이그레이션 | 초기 마이그레이션 생성 + 적용 |
| 인증 | Better Auth 셋업 (이메일 + Google 소셜) |

### apps/web 초기화

| 작업 | 상세 |
|------|------|
| Next.js 15 스캐폴드 | App Router, 레이아웃, 기본 페이지 |
| UI 라이브러리 | Tailwind + shadcn/ui 초기 컴포넌트 |
| 인증 UI | 로그인/회원가입 페이지 |
| 라우팅 | `information-architecture.md` 기반 페이지 구조 |

### packages 초기화

| 패키지 | 내용 |
|--------|------|
| `@service-god/core` | Zod 스키마, 공유 타입, 상수 |
| `@service-god/agents` | 에이전트 인터페이스 정의, 기본 클래스 |

---

## 3. Phase 1: 코어 백엔드 (2주)

### Week 1: CRUD + 프로젝트 라이프사이클

```
API 엔드포인트 (Hono):
  POST   /api/projects              — 프로젝트 생성
  GET    /api/projects              — 목록 조회
  GET    /api/projects/:id          — 상세 조회
  PATCH  /api/projects/:id          — 수정 (상태 전환 포함)
  DELETE /api/projects/:id          — 삭제

  POST   /api/projects/:id/brainstorm    — 브레인스토밍 항목 추가
  GET    /api/projects/:id/brainstorm    — 항목 목록
  PATCH  /api/projects/:id/brainstorm/:entryId — 항목 수정
  DELETE /api/projects/:id/brainstorm/:entryId — 항목 삭제
```

### Week 2: 나머지 리소스 + 내보내기

```
  POST   /api/projects/:id/spec          — 제품 스펙 생성/갱신
  GET    /api/projects/:id/spec          — 스펙 조회

  POST   /api/projects/:id/marketing     — 마케팅 에셋 생성
  GET    /api/projects/:id/marketing     — 에셋 목록

  POST   /api/projects/:id/pricing       — 가격 설계 생성/갱신
  GET    /api/projects/:id/pricing       — 가격 조회

  POST   /api/projects/:id/export        — 문서 생성
  GET    /api/projects/:id/export/:docId — 문서 다운로드
```

---

## 4. Phase 2: 에이전트 구현 (2주)

### Week 3: 브레인스토밍 + 제품 스펙 에이전트

| 에이전트 | 모델 | 구현 내용 |
|---------|------|----------|
| 브레인스토밍 구조화 | Claude Sonnet | `brainstorm-framework.md` 기반 프롬프트 체인 구현 |
| 제품 스펙 생성 | Claude Sonnet | 구조화된 브레인스토밍 → 기능 목록, 사용자 스토리, 우선순위 |

**핵심 구현:**
- Vercel AI SDK 기반 스트리밍 응답
- BullMQ 비동기 작업 큐 (긴 생성 작업)
- AgentExecution 로깅 (토큰, 비용, 소요시간)

### Week 4: 마케팅 + 가격 에이전트

| 에이전트 | 모델 | 구현 내용 |
|---------|------|----------|
| 마케팅 카피 | Gemini | 원페이저, 랜딩 카피, SNS 카피 생성 |
| 가격 전략 | GPT | 시장 분석 기반 가격 모델 + 티어 제안 |
| 문서 생성 | Claude Haiku | 최종 Markdown/PDF 포맷팅 |

**오케스트레이터 구현:**
- 에이전트 라우팅 로직 (단계별 → 적합한 에이전트 호출)
- 컨텍스트 전달 체인 (이전 단계 결과 → 다음 에이전트 입력)
- 에러 핸들링 + 재시도 로직

---

## 5. Phase 3: 프론트엔드 (2주)

### Week 5: 대시보드 + 브레인스토밍

| 화면 | 핵심 컴포넌트 |
|------|-------------|
| 대시보드 | ProjectCard, StatusBadge, EmptyState, CreateProjectDialog |
| 브레인스토밍 | Tiptap 에디터, AI 구조화 결과 카드, 드래그 재정렬, 카테고리 필터 |
| 제품 정의 | FeatureList, UserStoryCard, PriorityMatrix (2×2 격자) |

### Week 6: 마케팅 + 가격 + 내보내기

| 화면 | 핵심 컴포넌트 |
|------|-------------|
| 마케팅 | AssetTypeSelector, CopyPreview, ToneSelector, RegenerateButton |
| 가격 설계 | TierBuilder, FeatureAllocationTable, PriceSlider, TierPreview |
| 내보내기 | DocumentPreview (Markdown 렌더), FormatSelector, DownloadButton |
| 위저드 | StepIndicator, PhaseNavigation, ProgressBar |

---

## 6. Phase 4: 통합 & QA (1주)

| 작업 | 상세 |
|------|------|
| E2E 테스트 | Playwright — 전체 흐름 (생성 → 내보내기) |
| 에이전트 테스트 | 고정 입력 → 출력 형식 검증 (스냅샷 테스트) |
| 성능 최적화 | 에이전트 응답 스트리밍, 이미지 최적화, 번들 사이즈 |
| 에러 처리 | 전역 에러 바운더리, 에이전트 실패 폴백 UI |
| 배포 셋업 | Vercel (web) + Railway/Fly.io (api) + Supabase (PostgreSQL) |

---

## 7. Phase 5: 소프트 런칭 (1주)

| 일차 | 작업 |
|------|------|
| D-3 | 랜딩 페이지 완성, 얼리억세스 폼 |
| D-2 | 트위터/X 티저 포스팅, 인디해커스 빌딩인퍼블릭 |
| D-1 | 베타 테스터 10명 초대, 피드백 수집 채널 셋업 |
| D-Day | 프로덕트 헌트 런칭 + 디스퀘 공유 |
| D+1~3 | 피드백 기반 핫픽스, 온보딩 개선 |

---

## 8. 기술 부채 & 리스크

| 리스크 | 영향 | 대응 |
|--------|------|------|
| AI 응답 품질 불균일 | 사용자 만족도 저하 | 프롬프트 A/B 테스트 + 사용자 피드백 루프 |
| 토큰 비용 초과 | 마진 압박 | 단계별 토큰 제한 + 캐싱 |
| 한국어 특화 이슈 | Gemini/GPT 한국어 품질 변동 | Claude 폴백 + 프롬프트 한국어 최적화 |
| 원맨 개발 병목 | 일정 지연 | MVP 범위 엄수, Phase 2 기능 절대 추가 금지 |

---

## 9. 성공 지표 (런칭 후 30일)

| 지표 | 목표 |
|------|------|
| 가입자 | 100명 |
| 프로젝트 완료 (5단계 전체) | 30건 |
| 재방문율 (7일) | >30% |
| NPS | >40 |
| 유료 전환 (Pro) | 5명 |

---

## 10. 다음 액션 (이번 주)

1. **Bun 모노레포 셋업** — root package.json + workspaces
2. **TypeScript + Biome 설정** — 코드 품질 기반 확보
3. **Drizzle 스키마 구현** — `data-models.md` → 실제 코드
4. **Hono API 스캐폴드** — health check + 프로젝트 CRUD
5. **Next.js 스캐폴드** — 레이아웃 + 라우팅 + 인증
