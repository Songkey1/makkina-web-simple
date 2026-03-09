# 서비스갓 플랫폼 — 핵심 데이터 모델

**버전:** 0.1.0 | **대상 DB:** PostgreSQL | **ORM:** Drizzle | **스키마 공유:** `packages/core`

---

## ER 다이어그램

```
┌──────────┐       ┌─────────────────┐       ┌──────────────────┐
│   User   │ 1───* │    Project      │ 1───* │ BrainstormEntry  │
│──────────│       │─────────────────│       │──────────────────│
│ id       │       │ id              │       │ id               │
│ email    │       │ userId (FK)     │       │ projectId (FK)   │
│ name     │       │ title           │       │ rawText          │
│ plan     │       │ status          │       │ category         │
└──────────┘       │ currentPhase    │       │ aiStructured     │
                   └─────────────────┘       └──────────────────┘
                          │ 1
              ┌───────────┼───────────┬──────────────┐
              * ↓         * ↓         * ↓            * ↓
   ┌─────────────┐ ┌──────────────┐ ┌───────────┐ ┌──────────────────┐
   │ ProductSpec │ │MarketingAsset│ │PricingPlan│ │  ExportDocument  │
   └─────────────┘ └──────────────┘ └───────────┘ └──────────────────┘
              * ↓
   ┌──────────────────┐
   │  AgentExecution  │
   └──────────────────┘
```

---

## 프로젝트 상태 머신

```
draft ──→ brainstorm ──→ product ──→ marketing ──→ pricing ──→ export ──→ complete
  └──────────────────────────────────────────────────────────────────────────┘
                              (언제든 draft로 리셋 가능)
```

---

## 엔티티 정의

### 1. User — 사용자

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | `string` (uuid) | 기본 키 |
| `email` | `string` | 로그인 이메일, 유니크 |
| `name` | `string` | 표시 이름 |
| `avatarUrl` | `string \| null` | 프로필 이미지 URL |
| `plan` | `'free' \| 'pro'` | 구독 플랜 |
| `createdAt` | `Date` | 가입 일시 |

---

### 2. Project — 프로젝트

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | `string` (uuid) | 기본 키 |
| `userId` | `string` (FK) | 소유 사용자 |
| `title` | `string` | 프로젝트 제목 |
| `description` | `string \| null` | 한 줄 설명 |
| `status` | `ProjectStatus` | 현재 단계 (아래 enum 참조) |
| `currentPhase` | `string` | 활성 작업 단계 레이블 |
| `createdAt` | `Date` | 생성 일시 |
| `updatedAt` | `Date` | 최종 수정 일시 |

```ts
// packages/core/src/schemas/project.ts
const projectStatusEnum = pgEnum('project_status', [
  'draft', 'brainstorm', 'product', 'marketing', 'pricing', 'export', 'complete'
]);
```

---

### 3. BrainstormEntry — 브레인스토밍 항목

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | `string` (uuid) | 기본 키 |
| `projectId` | `string` (FK) | 소속 프로젝트 |
| `rawText` | `string` | 사용자 원문 입력 |
| `category` | `EntryCategory` | 분류 태그 |
| `aiStructured` | `jsonb \| null` | AI가 구조화한 결과 |
| `order` | `number` | 정렬 순서 |
| `createdAt` | `Date` | 생성 일시 |

```ts
// category enum
type EntryCategory = 'idea' | 'target' | 'problem' | 'differentiator' | 'risk' | 'question'
```

---

### 4. ProductSpec — 제품 스펙

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | `string` (uuid) | 기본 키 |
| `projectId` | `string` (FK) | 소속 프로젝트, 유니크 |
| `features` | `jsonb[]` | 기능 목록 |
| `userStories` | `jsonb[]` | 유저 스토리 배열 |
| `mvpScope` | `string` | MVP 범위 요약 |
| `priorityMatrix` | `jsonb` | 우선순위 매트릭스 |
| `generatedBy` | `string` | 생성한 에이전트 ID |

---

### 5. MarketingAsset — 마케팅 에셋

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | `string` (uuid) | 기본 키 |
| `projectId` | `string` (FK) | 소속 프로젝트 |
| `type` | `AssetType` | 에셋 종류 |
| `content` | `text` | 생성된 콘텐츠 본문 |
| `tone` | `string` | 톤앤매너 설정값 |
| `generatedBy` | `string` | 생성한 에이전트 ID |
| `version` | `number` | 재생성 버전 번호 |

```ts
type AssetType = 'naming' | 'onepager' | 'landing' | 'sns'
```

---

### 6. PricingPlan — 가격 설계

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | `string` (uuid) | 기본 키 |
| `projectId` | `string` (FK) | 소속 프로젝트, 유니크 |
| `model` | `PricingModel` | 과금 모델 |
| `tiers` | `Tier[]` (jsonb) | 요금제 티어 배열 |
| `rationale` | `string` | 가격 전략 근거 설명 |

```ts
type PricingModel = 'subscription' | 'peruse' | 'freemium'

type Tier = {
  name: string       // 티어 이름
  price: number      // 월 가격 (KRW)
  features: string[] // 포함 기능 목록
  isPopular: boolean // 추천 배지 여부
}
```

---

### 7. ExportDocument — 내보내기 문서

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | `string` (uuid) | 기본 키 |
| `projectId` | `string` (FK) | 소속 프로젝트 |
| `format` | `'markdown' \| 'pdf'` | 출력 포맷 |
| `sections` | `string[]` (jsonb) | 포함된 섹션 목록 |
| `generatedAt` | `Date` | 생성 일시 |

---

### 8. AgentExecution — 에이전트 실행 로그

| 필드 | 타입 | 설명 |
|------|------|------|
| `id` | `string` (uuid) | 기본 키 |
| `projectId` | `string` (FK) | 연관 프로젝트 |
| `agentType` | `string` | 에이전트 종류 (예: `brainstorm-agent`) |
| `model` | `string` | 사용 LLM 모델명 |
| `input` | `jsonb` | 에이전트 입력 페이로드 |
| `output` | `jsonb` | 에이전트 출력 결과 |
| `tokenUsage` | `jsonb` | `{ prompt, completion, total }` |
| `durationMs` | `number` | 실행 소요 시간 (ms) |
| `createdAt` | `Date` | 실행 일시 |

---

## Zod 스키마 예시 (`packages/core`)

### Project

```ts
import { z } from 'zod'

export const ProjectStatusSchema = z.enum([
  'draft', 'brainstorm', 'product', 'marketing', 'pricing', 'export', 'complete'
])

export const ProjectSchema = z.object({
  id:           z.string().uuid(),
  userId:       z.string().uuid(),
  title:        z.string().min(1).max(100),
  description:  z.string().max(300).nullable(),
  status:       ProjectStatusSchema,
  currentPhase: z.string(),
  createdAt:    z.coerce.date(),
  updatedAt:    z.coerce.date(),
})

export const CreateProjectSchema = ProjectSchema.pick({ title: true, description: true })
export type Project = z.infer<typeof ProjectSchema>
```

### BrainstormEntry

```ts
export const EntryCategorySchema = z.enum([
  'idea', 'target', 'problem', 'differentiator', 'risk', 'question'
])

export const BrainstormEntrySchema = z.object({
  id:           z.string().uuid(),
  projectId:    z.string().uuid(),
  rawText:      z.string().min(1),
  category:     EntryCategorySchema,
  aiStructured: z.record(z.unknown()).nullable(),
  order:        z.number().int().nonnegative(),
  createdAt:    z.coerce.date(),
})

export const CreateBrainstormEntrySchema = BrainstormEntrySchema.pick({
  projectId: true, rawText: true, category: true, order: true,
})
export type BrainstormEntry = z.infer<typeof BrainstormEntrySchema>
```
