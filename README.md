# 서비스갓 (ServiceGod)

> **아이디어만 있으면, 나머지는 서비스갓이 한다.**  
> AI 에이전트로 서비스 아이디어를 출시 가능한 제품으로 만드는 플랫폼

---

## 한 줄 요약

1인 창업자가 머릿속 아이디어를 텍스트로 입력하면, AI가 5단계 워크플로우를 통해 제품 스펙 · 마케팅 카피 · 가격 정책 · 완성 문서를 함께 만들어줍니다.

```
브레인스토밍 → 제품 정의 → 마케팅 → 가격 설계 → 문서 내보내기
```

---

## 문서 지도

### 🧠 브레인스토밍 지식 베이스
가설 · 결정 · 오픈이슈 · 실험을 4개 섹션으로 추적합니다.

| 문서 | 내용 |
|------|------|
| [브레인스토밍 인덱스](docs/brainstorm/index.md) | 전체 지식 베이스 네비게이션 & 가설→결정 트래커 |
| [AI 브레인스토밍 파이프라인](docs/brainstorm/brainstorm-framework.md) | AI가 아이디어를 구조화하는 방법, 카테고리, JSON 스키마 |
| [제품 & UX](docs/brainstorm/product.md) | 5단계 위저드, 편집 경험, 완성률 실험 |
| [시장 & 고객](docs/brainstorm/market.md) | 타겟 세그먼트, 경쟁 포지셔닝, 초기 유입 전략 |
| [비즈니스 모델](docs/brainstorm/business-model.md) | 과금 구조, AI 비용 마진, 전환율 실험 |

### 📦 제품 스펙
| 문서 | 내용 |
|------|------|
| [MVP 범위](docs/product/mvp-scope.md) | 기능 범위, 페르소나, AI 에이전트 구성, 성공 기준 |
| [정보 구조 (IA)](docs/product/information-architecture.md) | URL 구조, 컴포넌트 분해, Next.js 라우트 맵 |
| [데이터 모델](docs/product/data-models.md) | DB 스키마 8개 엔티티, ER 다이어그램, Zod 예시 |
| [실행 로드맵](docs/product/execution-plan.md) | 9주 Phase 0-5, 주차별 작업 |

### 📣 마케팅
| 문서 | 내용 |
|------|------|
| [브랜딩 & 카피 초안](docs/marketing/branding-draft.md) | 태그라인, 랜딩 카피, SNS 카피, 채널 전략 |

### 💰 가격
| 문서 | 내용 |
|------|------|
| [가격 정책](docs/pricing/pricing-tiers.md) | Free/Pro/Team 3티어, 마진 분석, 업셀 전략 |

---

## 빠른 시작 (개발)

```bash
# 의존성 설치
bun install

# 로컬 DB 실행 (PostgreSQL)
docker-compose up -d

# 환경변수 설정
cp .env.example apps/api/.env
# apps/api/.env에서 DB 연결 등 값 채우기

# 개발 서버 시작 (API: 3001, Web: 3000)
bun run dev
```

```bash
# 타입체크
bun run typecheck

# 린트
bun run lint

# 전체 테스트
bun run test
```

---

## 기술 스택

| 레이어 | 선택 |
|--------|------|
| 프론트엔드 | Next.js 15 (App Router), Tailwind CSS, shadcn/ui, Zustand |
| 백엔드 | Hono on Bun, Drizzle ORM, PostgreSQL, Better Auth |
| AI | Vercel AI SDK — Claude (주), GPT (전략), Gemini (크리에이티브) |
| 공유 패키지 | `@service-god/core` (Zod 스키마), `@service-god/agents` (AI 에이전트) |
| CI | Biome (lint/format), Vitest (test), GitHub Actions |

---

## 모노레포 구조

```
service-god-platform/
├── apps/
│   ├── api/          # Hono on Bun — REST API (port 3001)
│   └── web/          # Next.js 15 App Router (port 3000)
├── packages/
│   ├── core/         # 공유 Zod 스키마, TypeScript 타입, 상수
│   └── agents/       # AI 에이전트 구현체
├── docs/             # 기획/설계 문서
└── ops/              # 운영 관련 (법적 문서 등)
```

---

## 현재 상태

- **Phase 0 완료** — 모노레포 스캐폴딩, `bun install && bun run dev` 동작
- **Phase 1 진행 예정** — 핵심 백엔드 CRUD + 인증 구현

자세한 로드맵: [`docs/product/execution-plan.md`](docs/product/execution-plan.md)
