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

## 로컬 실행

### 사전 요구사항

- [Bun](https://bun.sh) 1.0+
- [Docker](https://docker.com) (로컬 PostgreSQL용)
- AI API 키 3개 (Anthropic, OpenAI, Google)

### 1단계 — 의존성 설치

```bash
bun install
```

### 2단계 — 환경변수 설정

```bash
cp .env.example apps/api/.env
```

`apps/api/.env` 파일을 열어 아래 값을 채워주세요:

```env
# 데이터베이스 (docker-compose 기본값 그대로 사용 가능)
DATABASE_URL=postgresql://servicegod:servicegod@localhost:5432/servicegod_dev

# 웹 앱 URL (로컬 개발 기본값)
WEB_URL=http://localhost:3000

# Better Auth (인증)
BETTER_AUTH_SECRET=change-me-in-production-min-32-chars  # 32자 이상 임의 문자열
BETTER_AUTH_URL=http://localhost:3000

# AI API 키 (필수)
ANTHROPIC_API_KEY=sk-ant-...     # console.anthropic.com
OPENAI_API_KEY=sk-...            # platform.openai.com/api-keys
GOOGLE_GENERATIVE_AI_API_KEY=AIza...  # aistudio.google.com/app/apikey

# 서버 설정 (기본값 그대로)
NODE_ENV=development
API_PORT=3001
API_HOST=0.0.0.0
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3단계 — 로컬 DB 시작

```bash
docker-compose up -d
```

### 4단계 — DB 스키마 적용

```bash
cd apps/api && bun run db:push && cd ../..
```

### 5단계 — 개발 서버 시작

```bash
bun run dev
```

- **웹 (프론트엔드):** http://localhost:3000
- **API (백엔드):** http://localhost:3001

> **웹만 빠르게 보고 싶다면:** `cd apps/web && bun run dev`
> DB / API 없이도 UI 탐색이 가능합니다.

---

## 접속 URL

| URL | 설명 |
|-----|------|
| http://localhost:3000 | 랜딩 페이지 (소개 + 얼리억세스 폼) |
| http://localhost:3000/auth | 로그인 / 회원가입 |
| http://localhost:3000/dashboard | 프로젝트 목록 대시보드 |
| http://localhost:3000/project/[id]/brainstorm | 1단계 — 브레인스토밍 |
| http://localhost:3000/project/[id]/spec | 2단계 — 제품 스펙 |
| http://localhost:3000/project/[id]/marketing | 3단계 — 마케팅 카피 |
| http://localhost:3000/project/[id]/pricing | 4단계 — 가격 전략 |
| http://localhost:3000/project/[id]/export | 5단계 — 문서 내보내기 |
| http://localhost:3001/health | API 헬스체크 (`{"status":"ok"}`) |

---

## 개발 명령어

```bash
bun run typecheck      # TypeScript 타입 검사
bun run lint           # 린트 (Biome)
bun run test           # 단위 테스트 (Vitest)
bun run db:push        # DB 스키마 동기화 (apps/api에서 실행)
bun run db:migrate     # DB 마이그레이션 실행 (apps/api에서 실행)
bun run db:studio      # Drizzle Studio (DB 시각화)
```

E2E 테스트 (개발 서버가 실행 중이어야 함):

```bash
cd apps/web && bun run test:e2e
```

---

## 배포 가이드

서비스갓은 **Supabase (DB) + Railway (API) + Vercel (Web)** 조합으로 배포합니다.

### 1. Supabase — 데이터베이스

1. [supabase.com](https://supabase.com) → 새 프로젝트 생성
2. **Settings → Database → Connection string → URI** 복사
3. 이 값이 `DATABASE_URL` 환경변수입니다

### 2. Railway — API 서버

1. [railway.app](https://railway.app) → **New Project → Deploy from GitHub**
2. `service-god-platform` 저장소 선택
3. **Root Directory:** `apps/api`
4. **Variables** 탭에서 환경변수 설정:

| 변수 | 값 |
|------|----|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | Supabase에서 복사한 PostgreSQL URL |
| `WEB_URL` | Vercel 배포 후 URL (배포 전엔 임시값 입력) |
| `BETTER_AUTH_SECRET` | `openssl rand -base64 32` 결과값 |
| `BETTER_AUTH_URL` | Vercel URL (WEB_URL과 동일) |
| `ANTHROPIC_API_KEY` | Anthropic API 키 |
| `OPENAI_API_KEY` | OpenAI API 키 |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Google AI API 키 |
| `API_PORT` | `3001` |
| `API_HOST` | `0.0.0.0` |

5. **Deploy** → Railway가 Dockerfile로 빌드 후 `bun run db:migrate` 자동 실행
6. 배포 완료 후 Railway 도메인 복사 (예: `https://api-xxx.railway.app`)

### 3. Vercel — 프론트엔드

1. [vercel.com](https://vercel.com) → **New Project → Import Git Repository**
2. `service-god-platform` 저장소 선택
3. **Root Directory:** `apps/web`
4. **Environment Variables** 설정:

| 변수 | 값 |
|------|----|
| `NEXT_PUBLIC_API_URL` | Railway API URL (예: `https://api-xxx.railway.app`) |

5. **Deploy** → Vercel URL 복사 (예: `https://service-god.vercel.app`)

### 4. 마무리 — URL 업데이트

Vercel URL이 확정되면 Railway로 돌아가 아래 변수를 업데이트합니다:

```
WEB_URL=https://service-god.vercel.app
BETTER_AUTH_URL=https://service-god.vercel.app
```

Railway가 자동으로 재배포됩니다.

### 5. 배포 확인

```bash
# API 헬스체크
curl https://YOUR-RAILWAY-URL/health
# 예상 응답: {"status":"ok"}

# 웹사이트 접속
open https://YOUR-VERCEL-URL
```

### API 키 발급 링크

| 서비스 | 발급 URL |
|--------|----------|
| Anthropic (Claude) | https://console.anthropic.com |
| OpenAI (GPT-4o) | https://platform.openai.com/api-keys |
| Google AI (Gemini) | https://aistudio.google.com/app/apikey |

### BETTER_AUTH_SECRET 생성

```bash
openssl rand -base64 32
```

---

## 기술 스택

| 레이어 | 선택 |
|--------|------|
| 프론트엔드 | Next.js 15 (App Router), Tailwind CSS, shadcn/ui, Zustand |
| 백엔드 | Hono on Bun, Drizzle ORM, PostgreSQL, Better Auth |
| AI | Vercel AI SDK — Claude (브레인스토밍/스펙), GPT-4o (가격 전략), Gemini (마케팅 카피) |
| 공유 패키지 | `@service-god/core` (Zod 스키마), `@service-god/agents` (AI 에이전트) |
| CI/CD | Biome (lint), Vitest (단위 테스트), Playwright (E2E), GitHub Actions |
| 배포 | Vercel (web) + Railway (api) + Supabase (PostgreSQL) |

---

## 모노레포 구조

```
service-god-platform/
├── apps/
│   ├── api/          # Hono on Bun — REST API (port 3001)
│   └── web/          # Next.js 15 App Router (port 3000)
├── packages/
│   ├── core/         # 공유 Zod 스키마, TypeScript 타입, 상수
│   └── agents/       # AI 에이전트 구현체 (Claude, GPT, Gemini)
├── docs/             # 기획/설계 문서
└── ops/              # 운영 관련 문서
```

---

## 현재 상태

- **Phase 0~5 완료** — MVP 구현 완료, 배포 준비 상태

| Phase | 내용 | 상태 |
|-------|------|------|
| 0 | 모노레포 스캐폴딩, TypeScript, Biome, Vitest, CI | ✅ |
| 1 | 백엔드 CRUD API (프로젝트, 브레인스토밍, 스펙, 마케팅, 가격, 내보내기) | ✅ |
| 2 | AI 에이전트 (Claude Sonnet, GPT-4o, Gemini) | ✅ |
| 3 | 프론트엔드 UI (Next.js 15 + shadcn/ui + 5단계 위저드) | ✅ |
| 4 | 통합 & QA (에러 바운더리, Vitest 스냅샷, Playwright E2E) | ✅ |
| 5 | 소프트 런칭 (랜딩 페이지, 얼리억세스 폼, 피드백 버튼) | ✅ |

---

## 문서 지도

### 브레인스토밍 지식 베이스

| 문서 | 내용 |
|------|------|
| [브레인스토밍 인덱스](docs/brainstorm/index.md) | 전체 지식 베이스 네비게이션 & 가설→결정 트래커 |
| [AI 브레인스토밍 파이프라인](docs/brainstorm/brainstorm-framework.md) | AI가 아이디어를 구조화하는 방법, 카테고리, JSON 스키마 |
| [제품 & UX](docs/brainstorm/product.md) | 5단계 위저드, 편집 경험, 완성률 실험 |
| [시장 & 고객](docs/brainstorm/market.md) | 타겟 세그먼트, 경쟁 포지셔닝, 초기 유입 전략 |
| [비즈니스 모델](docs/brainstorm/business-model.md) | 과금 구조, AI 비용 마진, 전환율 실험 |

### 제품 스펙

| 문서 | 내용 |
|------|------|
| [MVP 범위](docs/product/mvp-scope.md) | 기능 범위, 페르소나, AI 에이전트 구성, 성공 기준 |
| [정보 구조 (IA)](docs/product/information-architecture.md) | URL 구조, 컴포넌트 분해, Next.js 라우트 맵 |
| [데이터 모델](docs/product/data-models.md) | DB 스키마 8개 엔티티, ER 다이어그램, Zod 예시 |
| [실행 로드맵](docs/product/execution-plan.md) | 9주 Phase 0-5, 주차별 작업 |

### 마케팅 / 가격

| 문서 | 내용 |
|------|------|
| [브랜딩 & 카피 초안](docs/marketing/branding-draft.md) | 태그라인, 랜딩 카피, SNS 카피, 채널 전략 |
| [가격 정책](docs/pricing/pricing-tiers.md) | Free/Pro/Team 3티어, 마진 분석, 업셀 전략 |
