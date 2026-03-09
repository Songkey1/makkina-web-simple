# 서비스갓 플랫폼 (Service God Platform) 정보 구조 (IA)

**버전:** 1.0.0 (MVP)
**대상:** 1인 창업자, 프리랜서, 소규모 팀
**기술 스택:** Next.js 15 App Router, Tailwind + shadcn/ui, Zustand

---

## 1. 사이트맵 (Sitemap Tree)

```text
/ (Root)
├── /auth (로그인/회원가입)
├── /dashboard (대시보드 - 프로젝트 리스트)
├── /project/new (프로젝트 생성)
└── /project/[id] (프로젝트 루트 - 개요)
    ├── /brainstorm (Step 1: 브레인스토밍 - Claude)
    ├── /spec (Step 2: 제품 정의 - Claude)
    ├── /marketing (Step 3: 마케팅 카피 - Gemini)
    ├── /pricing (Step 4: 가격 설계 - GPT)
    └── /export (Step 5: 문서 내보내기 - Preview/Download)
├── /settings (설정/프로필)
```

---

## 2. 서비스 플로우 (Wizard Flow)

| 단계 | 프로세스 | 주요 AI 에이전트 | 결과물 |
|:---:|:---|:---:|:---|
| ① | **브레인스토밍** | Claude | 구조화된 아이디어 맵 |
| ② | **제품 정의** | Claude | 기능 명세서, 사용자 스토리 |
| ③ | **마케팅 카피** | Gemini | 랜딩 페이지/SNS 카피, 원페이저 |
| ④ | **가격 설계** | GPT | 티어별 가격 모델, 기능 배분 |
| ⑤ | **문서 내보내기** | - | PDF/Markdown 통합 문서 |

---

## 3. 주요 화면 컴포넌트 분해 (Component Breakdown)

### A. 브레인스토밍 (`/project/[id]/brainstorm`)
*아이디어 입력 및 AI 기반 구조화 화면*

| 컴포넌트명 | 설명 | 주요 기능 |
|:---|:---|:---|
| `IdeaEditor` | Rich Text Editor | 자유 형식 아이디어 입력 (Tip: `/` 커맨드 지원) |
| `AIStructurePanel` | 사이드바 (Claude) | 실시간 아이디어 구조화 (Tree View) |
| `ContextChip` | 태그/칩 | 핵심 키워드 및 타겟 사용자 태깅 |
| `StepNavigation` | 하단 바 | 저장 및 다음 단계(제품 정의) 이동 |

### B. 가격 설계 (`/project/[id]/pricing`)
*수익 모델 및 티어 구성 화면*

| 컴포넌트명 | 설명 | 주요 기능 |
|:---|:---|:---|
| `TierBuilder` | 카드 리스트 | 요금제(Free/Pro/Ent) 추가/삭제/수정 |
| `FeatureMatrix` | 테이블 | 티어별 기능 포함 여부 체크박스 매트릭스 |
| `StrategyPanel` | 사이드바 (GPT) | 시장 분석 기반 가격 전략 제안 및 시뮬레이션 |
| `RevenueSummary` | 요약 카드 | 예상 ARPU 및 수익 모델 요약 |

---

## 4. 페이지 계층 및 네비게이션 (Navigation)

### 전역 네비게이션 (Global Nav)
- **Sidebar:** 대시보드, 프로젝트 목록, 설정, 프로필
- **TopBar:** 현재 프로젝트명, 위저드 진행률(Progress Bar), 알림

### 프로젝트 위저드 네비게이션 (Wizard Nav)
- **Sticky Header:** 1~5단계 탭 (완료 시 체크 표시)
- **Footer Action:** [이전 단계] [임시 저장] [다음 단계]

---

## 5. 데이터 관리 전략 (Zustand)

- `useProjectStore`: 현재 활성화된 프로젝트의 모든 단계별 데이터 상태 관리
- `useUIStore`: 사이드바 개폐, 위저드 진행 단계, 로딩 상태 관리
- `useAuthStore`: 사용자 세션 및 프로필 정보 관리
