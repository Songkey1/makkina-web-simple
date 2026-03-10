# 서비스갓 플랫폼 — Step 3 "서비스 기획(Planning)" 설계 문서

> 본 문서는 기존 5단계 위저드에 **"서비스 기획" 단계**를 삽입하여 6단계로 확장하기 위한 구현 중심 설계 문서다.

---

## 섹션 1. 개요

### 1.1 단계 정의

- 단계 위치: **Step 3 of 6**
- 스텝 이름(한글): **서비스 기획**
- 스텝 이름(영문): **Planning**
- URL: **`/project/[id]/planning`**
- 기존 흐름: `브레인스토밍 → 제품정의 → 마케팅 → 가격 → 내보내기`
- 변경 흐름: `브레인스토밍 → 제품정의 → 기획 → 마케팅 → 가격 → 내보내기`

### 1.2 핵심 목적

서비스 기획 단계의 목적은 다음과 같다.

1. 제품정의(Spec) 결과를 바탕으로, 실제 서비스 화면 단위의 페이지 기획안을 자동 생성한다.
2. 각 페이지별로 목적, 핵심 컴포넌트, 사용자 흐름, 컨셉 메모를 구조화한다.
3. 후속 단계(마케팅/가격/내보내기)에서 참조 가능한 **정형 데이터**를 저장한다.

### 1.3 왜 필요한가

기존 5단계는 "무엇을 만들지"와 "어떻게 팔지"는 정의하지만, "어떤 화면들이 어떤 역할을 하는지"가 비어있다.

- 제품정의는 문제/기능 중심이다.
- 마케팅은 메시지/채널 중심이다.
- 실제 개발 착수 전에는 페이지 단위 설계(IA + 페이지별 역할)가 필요하다.

따라서 Planning 단계는 제품정의와 마케팅 사이의 공백을 메우며, 개발 실행력을 높이는 중간 레이어 역할을 한다.

### 1.4 성공 조건

Planning 단계가 성공적으로 동작했다는 기준은 다음과 같다.

- AI 생성 결과에 페이지가 최소 5개 이상 포함된다.
- 각 페이지가 `purpose`, `keyComponents`, `userFlows`, `conceptNote`를 모두 가진다.
- 우선순위(`must|should|could`)가 할당되어 MVP 범위 판단이 가능하다.
- 내보내기 문서에서 페이지별 기획안이 읽기 좋은 Markdown으로 직렬화된다.

---

## 섹션 2. 기획 페이지(Planning Page)란 무엇인가

### 2.1 정의

"기획 페이지(Planning Page)"는 사용자가 만들 서비스에 포함될 **실제 UI 페이지 1개**를 의미한다.

예를 들어 "구독형 영양제 커머스"의 경우:

- 홈(`/`)
- 상품 목록(`/products`)
- 상품 상세(`/products/:id`)
- 장바구니(`/cart`)
- 마이페이지(`/me`)
- 구독 관리(`/subscription`)

각 화면이 각각 Planning Page 1개로 저장된다.

### 2.2 데이터 구조

Planning Page의 필드는 아래와 같다.

| 필드 | 타입 | 설명 |
|---|---|---|
| `id` | `string` | 페이지 식별자(UUID) |
| `name` | `string` | 페이지명 (예: 대시보드) |
| `path` | `string` | URL 경로 (예: `/dashboard`) |
| `purpose` | `string` | 페이지의 1줄 목적 |
| `keyComponents` | `string[]` | 주요 UI 컴포넌트 목록 |
| `userFlows` | `string[]` | 핵심 사용자 행동 흐름 목록 |
| `conceptNote` | `string` | 기획 메모/UX 컨셉 |
| `priority` | `'must' \| 'should' \| 'could'` | MVP 중요도 |
| `pageType` | `'landing' \| 'dashboard' \| 'list' \| 'detail' \| 'form' \| 'auth' \| 'etc'` | 페이지 유형 |

### 2.3 페이지 우선순위 규칙

- `must`: MVP에서 반드시 구현해야 사용자 가치 전달이 가능한 페이지
- `should`: MVP 이후 바로 붙이면 전환/유지율이 개선되는 페이지
- `could`: 장기 확장용 페이지

### 2.4 pageType 분류 규칙

- `landing`: 퍼널 진입/소개 중심
- `dashboard`: 사용자 상태 요약/작업 허브
- `list`: 목록/탐색 중심
- `detail`: 단건 상세 컨텐츠 중심
- `form`: 생성/수정 입력 중심
- `auth`: 로그인/가입/인증
- `etc`: 위 분류 외 특수 페이지

### 2.5 UI/개발에서의 사용 방식

- 프론트엔드: 카드 리스트로 렌더링 (`name`, `path`, `priority`, `purpose` 중심)
- 백엔드: `planning_pages` 테이블에 프로젝트별 저장
- 내보내기: 페이지별 Markdown 섹션으로 직렬화

---

## 섹션 3. 서비스 유형별 기획 예시 (상세)

본 섹션은 AI 생성 목표 품질을 정의하기 위한 레퍼런스다.

규칙:

- 각 페이지는 `keyComponents` 5개 이상
- 각 페이지는 `userFlows` 3개 이상
- `name`, `path`, `purpose`, `keyComponents`, `userFlows`, `conceptNote`, `priority`, `pageType` 전부 기입

---

### 3.1 예시 A — SaaS 구독 서비스 (AI 문서 자동화 툴)

#### A-1. 랜딩 페이지

```yaml
name: 랜딩 페이지
path: /
purpose: 문제-해결-가치를 30초 내 전달하고 가입으로 전환한다.
keyComponents:
  - Hero headline + sub copy
  - Problem/Solution comparison section
  - Feature preview cards
  - Social proof logos and testimonials
  - CTA bar (start free trial)
  - FAQ accordion
userFlows:
  - 방문자가 Hero에서 핵심 가치 이해 후 무료 시작 버튼 클릭
  - 방문자가 기능 카드에서 문서 자동화 예시 확인 후 가격 페이지 이동
  - 방문자가 FAQ로 리스크 해소 후 회원가입 진입
conceptNote: "복잡한 자동화가 아니라 업무 시간을 돌려주는 도구"라는 감정적 메시지를 전면 배치한다. 시각적으로는 Before/After를 강하게 보여줘 인지 전환을 만든다.
priority: must
pageType: landing
```

#### A-2. 가격 페이지

```yaml
name: 가격 페이지
path: /pricing
purpose: 플랜 차이를 명확히 보여주고 결제 전환을 유도한다.
keyComponents:
  - Monthly/Yearly toggle
  - Plan comparison table
  - Feature check matrix
  - ROI calculator snippet
  - Enterprise contact CTA
  - Billing FAQ
userFlows:
  - 사용자가 월/연 결제를 토글하여 예산 적합 플랜 선택
  - 사용자가 기능 매트릭스로 팀 플랜 필요성을 확인
  - 사용자가 하단 FAQ 확인 후 결제 시작
conceptNote: 선택 피로를 줄이기 위해 추천 플랜 하나를 시각적으로 강조한다. 가격보다 "절감되는 시간"을 중심 가치로 제시한다.
priority: must
pageType: landing
```

#### A-3. 대시보드

```yaml
name: 워크스페이스 대시보드
path: /dashboard
purpose: 최근 문서, 자동화 상태, 팀 활동을 한 화면에서 조망한다.
keyComponents:
  - Recent documents panel
  - Automation run status widget
  - Team activity feed
  - Quick action buttons (new doc, template)
  - Usage quota indicator
  - Error/retry notifications
userFlows:
  - 사용자가 최근 문서에서 이어쓰기 클릭 후 편집기로 이동
  - 사용자가 실패한 자동화 작업을 재시도
  - 사용자가 사용량 위젯 확인 후 플랜 업그레이드 이동
conceptNote: "오늘 해야 할 일"이 명확히 보이도록 요약 밀도를 높인다. 빈 상태에서는 샘플 자동화를 제안해 첫 행동을 유도한다.
priority: must
pageType: dashboard
```

#### A-4. 문서 편집기

```yaml
name: 문서 편집기
path: /docs/:id
purpose: 사용자 입력과 AI 제안을 결합해 문서를 빠르게 완성한다.
keyComponents:
  - Rich text editor
  - AI suggestion side panel
  - Template blocks library
  - Version timeline
  - Comment/collaboration anchors
  - Save/publish actions
userFlows:
  - 사용자가 템플릿 블록 삽입 후 AI 문장 개선 제안 적용
  - 사용자가 버전 타임라인에서 이전 상태 복원
  - 사용자가 완성 문서를 publish하여 공유 링크 생성
conceptNote: 편집기는 "AI가 대신 쓰는" 느낌보다 "사용자 의도를 강화하는 코파일럿" 경험을 강조한다. 항상 원문 통제권이 사용자에게 있음을 UI에 반영한다.
priority: must
pageType: detail
```

#### A-5. 히스토리

```yaml
name: 자동화 히스토리
path: /history
purpose: 생성/변환 작업 로그를 추적하고 품질 이슈를 관리한다.
keyComponents:
  - Run history table
  - Filter chips (status, model, date)
  - Error detail drawer
  - Retry action menu
  - Token/cost summary chart
  - Export logs button
userFlows:
  - 사용자가 실패한 실행 로그를 열어 원인 확인
  - 사용자가 특정 기간 비용을 보고 사용 패턴 점검
  - 사용자가 실패 로그를 재실행해 결과 복구
conceptNote: 단순 로그 화면이 아니라 운영 품질 대시보드로 설계한다. 실무 사용자가 장애를 자가 해결할 수 있어야 한다.
priority: should
pageType: list
```

#### A-6. 설정

```yaml
name: 워크스페이스 설정
path: /settings
purpose: 팀, 권한, 모델, 알림을 관리한다.
keyComponents:
  - Profile and organization form
  - Member role management table
  - AI model preference selector
  - Notification preference switches
  - API key connection panel
  - Danger zone (delete workspace)
userFlows:
  - 관리자가 멤버 권한을 editor/viewer로 변경
  - 사용자가 기본 AI 모델을 비용 우선으로 변경
  - 사용자가 알림 수신 채널을 이메일만으로 제한
conceptNote: 설정은 정보 과밀을 피하고 탭 단위로 분리한다. 위험 작업은 확인 단계를 2회 제공한다.
priority: should
pageType: form
```

#### A-7. 온보딩

```yaml
name: 온보딩 플로우
path: /onboarding
purpose: 첫 사용자에게 템플릿/목표를 수집해 초기 경험을 개인화한다.
keyComponents:
  - Welcome progress stepper
  - Use-case selection cards
  - Goal input form
  - Starter template chooser
  - Sample data preview
  - Finish and go dashboard CTA
userFlows:
  - 신규 사용자가 사용 시나리오를 선택하고 추천 템플릿 받기
  - 사용자가 목표를 입력해 개인화된 대시보드 구성
  - 온보딩 완료 후 첫 문서 생성으로 이동
conceptNote: 온보딩은 길지 않게 3~4단계로 유지하고 즉시 성과(첫 문서 생성)를 제공한다.
priority: must
pageType: form
```

---

### 3.2 예시 B — 커머스/마켓플레이스 (수제 식품 구독 박스)

#### B-1. 홈

```yaml
name: 홈
path: /
purpose: 브랜드 세계관과 구독 가치 제안을 전달하고 상품 탐색으로 유도한다.
keyComponents:
  - Seasonal hero banner
  - Curated subscription packs carousel
  - Category quick links
  - Best reviews section
  - Shipping and freshness badges
  - CTA strip for first subscription discount
userFlows:
  - 방문자가 시즌 배너 클릭 후 구독 박스 상세 진입
  - 방문자가 카테고리 링크로 취향별 상품 목록 탐색
  - 방문자가 리뷰 확인 후 장바구니 담기 진행
conceptNote: 홈은 대형몰 톤보다 큐레이션 편집숍 톤을 지향한다. 신뢰(원재료/배송)와 감성(라이프스타일) 균형이 핵심.
priority: must
pageType: landing
```

#### B-2. 상품 목록

```yaml
name: 상품 목록
path: /products
purpose: 사용자가 취향/예산/구독 주기에 맞는 상품을 빠르게 찾도록 돕는다.
keyComponents:
  - Filter sidebar (taste, price, diet)
  - Sort dropdown (popular, newest, rating)
  - Product grid cards
  - Subscription badge tags
  - Infinite scroll or pagination
  - Quick add to cart actions
userFlows:
  - 사용자가 필터를 적용해 비건/저당 상품만 탐색
  - 사용자가 정렬 변경으로 인기순 상품 비교
  - 사용자가 카드에서 바로 장바구니 담기
conceptNote: 목록은 탐색 속도가 중요하므로 필터 반응성을 우선한다. 구독 가능 상품은 배지로 즉시 구분되게 한다.
priority: must
pageType: list
```

#### B-3. 상품 상세

```yaml
name: 상품 상세
path: /products/:id
purpose: 구매 결정을 위한 정보(효능/성분/후기/배송)를 완결성 있게 제공한다.
keyComponents:
  - Product image gallery
  - Price and subscription options
  - Ingredient and nutrition panel
  - Review list with rating summary
  - Delivery policy and returns info
  - Add to cart and subscribe CTA
userFlows:
  - 사용자가 성분 정보를 확인하고 단건 구매 또는 구독 선택
  - 사용자가 리뷰 필터를 통해 유사 고민 고객 후기 확인
  - 사용자가 배송/반품 정책 검토 후 결제 이동
conceptNote: 건강 카테고리 특성상 정보 신뢰성이 핵심이다. 후기보다 성분/근거 정보를 상단에 배치한다.
priority: must
pageType: detail
```

#### B-4. 장바구니

```yaml
name: 장바구니
path: /cart
purpose: 구매 후보를 정리하고 결제 단계로 자연스럽게 전환한다.
keyComponents:
  - Cart item list
  - Quantity and cycle controls
  - Coupon input area
  - Shipping cost estimator
  - Recommended add-on products
  - Checkout CTA
userFlows:
  - 사용자가 상품 수량/구독 주기 조정 후 총액 확인
  - 사용자가 쿠폰 적용으로 할인 체감 후 결제 진행
  - 사용자가 추천 상품 추가 후 결제 이동
conceptNote: 장바구니는 이탈이 많은 구간이므로 계산 근거를 명확히 보여준다. 가격 변동 요소를 실시간 반영한다.
priority: must
pageType: detail
```

#### B-5. 결제

```yaml
name: 결제
path: /checkout
purpose: 최소 입력으로 결제를 완료하고 실패율을 줄인다.
keyComponents:
  - Shipping address form
  - Payment method selector
  - Subscription agreement section
  - Order summary panel
  - Terms consent checkbox group
  - Pay now button
userFlows:
  - 사용자가 주소 입력 후 저장된 결제수단으로 결제 완료
  - 사용자가 구독 약관 확인 후 동의하고 정기결제 시작
  - 결제 실패 시 다른 수단으로 즉시 재시도
conceptNote: 결제 단계는 시각적 화려함보다 안정성과 신뢰 언어가 중요하다. 에러 메시지는 복구 행동 중심으로 작성한다.
priority: must
pageType: form
```

#### B-6. 주문 완료

```yaml
name: 주문 완료
path: /orders/complete
purpose: 결제 성공을 확신시키고 다음 행동(배송 조회/구독 관리)으로 연결한다.
keyComponents:
  - Success confirmation hero
  - Order number and summary card
  - Estimated delivery timeline
  - Subscription next billing info
  - Continue shopping CTA
  - Manage subscription CTA
userFlows:
  - 사용자가 주문번호 확인 후 배송 조회 페이지 진입
  - 사용자가 구독 다음 결제일 확인 후 관리 페이지 이동
  - 사용자가 추가 구매를 위해 홈으로 복귀
conceptNote: 구매 직후 불안감을 낮추기 위해 확정 정보(번호/일시/금액/일정)를 상단 고정 영역에 제공한다.
priority: should
pageType: detail
```

#### B-7. 마이페이지

```yaml
name: 마이페이지
path: /me
purpose: 주문 내역, 주소, 결제수단, 선호를 통합 관리한다.
keyComponents:
  - Profile summary card
  - Recent orders list
  - Saved addresses manager
  - Payment methods panel
  - Preference tags (allergy, taste)
  - Account support center link
userFlows:
  - 사용자가 최근 주문 재구매 버튼으로 빠른 재주문
  - 사용자가 배송지 변경 후 다음 주문에 반영
  - 사용자가 선호/알레르기 정보 업데이트
conceptNote: 자주 쓰는 행동(재구매, 주소 변경)을 전면 배치한다. 설정성 메뉴는 2차 깊이로 배치한다.
priority: should
pageType: dashboard
```

#### B-8. 구독 관리

```yaml
name: 구독 관리
path: /subscription
purpose: 구독 상품, 주기, 건너뛰기, 해지를 자율적으로 관리하게 한다.
keyComponents:
  - Active subscription card
  - Billing cycle selector
  - Skip next delivery control
  - Pause and cancel actions
  - Retention offer modal
  - Subscription history timeline
userFlows:
  - 사용자가 다음 배송 건너뛰기로 즉시 만족도 유지
  - 사용자가 주기를 월 1회에서 2주 1회로 변경
  - 사용자가 해지 시 유지 혜택 제안 확인 후 결정
conceptNote: 해지 방어는 강압적 문구가 아니라 선택권/유연성 강조로 설계한다. 관리 행위는 모바일에서도 3탭 이내로 끝나야 한다.
priority: must
pageType: dashboard
```

---

### 3.3 예시 C — 커뮤니티/플랫폼 (1인 창업자 Q&A 커뮤니티)

#### C-1. 피드

```yaml
name: 피드
path: /feed
purpose: 최신 질문/답변 흐름을 제공해 반복 방문 동기를 만든다.
keyComponents:
  - Feed filter tabs (latest, hot, unanswered)
  - Post cards with engagement stats
  - Followed tags strip
  - Quick ask input
  - Recommendation side panel
  - Infinite scroll loader
userFlows:
  - 사용자가 최신 탭에서 관심 질문을 눌러 상세 진입
  - 사용자가 빠른 질문 입력으로 글쓰기 페이지 이동
  - 사용자가 태그 팔로우 후 개인화 피드 강화
conceptNote: 피드는 정보 과부하를 줄이기 위해 카드 밀도와 여백 균형을 잡는다. 미답변 질문 노출 비중을 높여 참여를 유도한다.
priority: must
pageType: list
```

#### C-2. 글쓰기

```yaml
name: 질문 작성
path: /write
purpose: 질문 품질을 높여 빠른 답변 매칭을 유도한다.
keyComponents:
  - Rich editor for question body
  - Title quality checker
  - Tag selector with suggestions
  - Context checklist (goal, budget, timeline)
  - Draft autosave indicator
  - Submit button with guidelines
userFlows:
  - 사용자가 제목 품질 점수를 보며 질문을 구체화
  - 사용자가 관련 태그를 선택해 노출 정확도 향상
  - 사용자가 초안 저장 후 나중에 제출
conceptNote: 글쓰기 UX는 '작성 편의'보다 '답변 가능성 향상'에 초점을 둔다. 작성 가이드를 실시간 힌트로 제공한다.
priority: must
pageType: form
```

#### C-3. 글 상세

```yaml
name: 질문 상세
path: /posts/:id
purpose: 질문 맥락과 답변 토론을 명확히 보여주고 문제 해결을 완결한다.
keyComponents:
  - Question header and metadata
  - Answer thread list
  - Accepted answer badge
  - Inline comment area
  - Related questions module
  - Upvote/bookmark controls
userFlows:
  - 사용자가 답변을 읽고 도움이 된 답변 채택
  - 사용자가 코멘트로 추가 맥락 요청
  - 사용자가 연관 질문으로 지식 탐색 확장
conceptNote: 상세 화면은 토론 흐름의 가독성이 핵심이다. 정답 채택과 업데이트 이력의 신뢰성을 강조한다.
priority: must
pageType: detail
```

#### C-4. 프로필

```yaml
name: 사용자 프로필
path: /users/:id
purpose: 전문성/기여 이력을 보여줘 커뮤니티 신뢰를 형성한다.
keyComponents:
  - Profile header (bio, badge)
  - Contribution statistics
  - Recent answers list
  - Follow button
  - Expertise tags
  - Contact/social links
userFlows:
  - 사용자가 전문가 답변자의 프로필 확인 후 팔로우
  - 사용자가 기여 통계로 신뢰도 판단
  - 사용자가 최근 답변을 탐색해 추가 인사이트 획득
conceptNote: 프로필은 SNS형 과시보다 문제 해결 실적 중심으로 구성한다. 배지는 활동보다 품질 지표 중심으로 설계한다.
priority: should
pageType: detail
```

#### C-5. 검색

```yaml
name: 통합 검색
path: /search
purpose: 질문/답변/태그를 빠르게 찾고 중복 질문 작성을 줄인다.
keyComponents:
  - Search input with autosuggest
  - Result type tabs (posts, tags, users)
  - Advanced filters (date, solved, score)
  - Highlighted keyword snippets
  - Save search shortcut
  - Empty-state recommendation
userFlows:
  - 사용자가 검색어 입력 후 자동완성으로 빠르게 진입
  - 사용자가 solved 필터로 해결된 질문만 탐색
  - 사용자가 검색 저장 후 반복 조회 효율화
conceptNote: 검색은 글쓰기 이전 단계와 연결해 중복 질문을 예방해야 한다. 결과 품질 피드백 루프를 수집한다.
priority: must
pageType: list
```

#### C-6. 알림

```yaml
name: 알림 센터
path: /notifications
purpose: 답변/멘션/팔로우 업데이트를 통합해 재방문 루프를 만든다.
keyComponents:
  - Notification timeline list
  - Read/unread filters
  - Batch mark-as-read action
  - Notification type settings link
  - Deep-link CTA per notification
  - Weekly digest signup
userFlows:
  - 사용자가 미확인 알림만 필터링해 빠르게 처리
  - 사용자가 특정 알림 클릭으로 질문 상세 바로 이동
  - 사용자가 주간 다이제스트 구독 설정
conceptNote: 알림은 양보다 중요도 우선 정렬이 필요하다. 사용자 피로를 막기 위해 배치 읽음 처리 UX를 기본 제공한다.
priority: should
pageType: dashboard
```

#### C-7. 태그별 모음

```yaml
name: 태그 허브
path: /tags/:slug
purpose: 특정 주제의 지식을 큐레이션해 탐색 깊이를 높인다.
keyComponents:
  - Tag hero header
  - Top questions list
  - New questions list
  - Related tags sidebar
  - Expert contributors module
  - Follow tag CTA
userFlows:
  - 사용자가 태그 허브에서 상위 질문 우선 학습
  - 사용자가 관련 태그로 탐색 영역 확장
  - 사용자가 태그 팔로우 후 피드 개인화 강화
conceptNote: 태그 허브는 검색 결과보다 맥락이 풍부해야 한다. 입문자와 숙련자가 모두 읽을 수 있는 큐레이션 균형이 필요하다.
priority: could
pageType: list
```

---

## 섹션 4. DB 스키마 설계 (`apps/api/src/db/schema.ts`)

아래 코드는 기존 Drizzle 스타일(테이블 선언, `references`, `defaultNow`)을 따른다.

```typescript
import {
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { projects } from './schema';

export const planningPages = pgTable('planning_pages', {
  id: uuid('id').primaryKey().defaultRandom(),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 100 }).notNull(),
  path: varchar('path', { length: 100 }).notNull(),
  purpose: text('purpose').notNull().default(''),
  keyComponents: jsonb('key_components').notNull().default([]),
  userFlows: jsonb('user_flows').notNull().default([]),
  conceptNote: text('concept_note').notNull().default(''),
  priority: varchar('priority', { length: 10 }).notNull().default('should'),
  pageType: varchar('page_type', { length: 20 }).notNull().default('etc'),
  order: integer('order').notNull().default(0),
  generatedBy: varchar('generated_by', { length: 100 }).notNull().default(''),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});
```

### 4.1 설계 포인트

- `projectId`는 `projects.id`를 참조하며 cascade 삭제를 사용한다.
- `keyComponents`, `userFlows`는 JSON 배열로 저장해 유연성을 확보한다.
- `order` 컬럼으로 UI 순서를 보장한다.
- `generatedBy`로 `ai`/`manual` 출처를 관리한다.

### 4.2 권장 인덱스

```typescript
import { index } from 'drizzle-orm/pg-core';

export const planningPagesProjectIdx = index('planning_pages_project_idx').on(planningPages.projectId);
export const planningPagesProjectOrderIdx = index('planning_pages_project_order_idx').on(
  planningPages.projectId,
  planningPages.order,
);
```

---

## 섹션 5. Zod 스키마 (`packages/core`)

### 5.1 `packages/core/src/schemas/planning.ts`

```typescript
import { z } from 'zod';

export const PlanningPrioritySchema = z.enum(['must', 'should', 'could']);

export const PlanningPageTypeSchema = z.enum([
  'landing',
  'dashboard',
  'list',
  'detail',
  'form',
  'auth',
  'etc',
]);

export const PlanningPageSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1).max(100),
  path: z
    .string()
    .min(1)
    .max(100)
    .regex(/^\/.*$/, 'path must start with "/"'),
  purpose: z.string().min(1),
  keyComponents: z.array(z.string().min(1)).min(1),
  userFlows: z.array(z.string().min(1)).min(1),
  conceptNote: z.string().min(1),
  priority: PlanningPrioritySchema.default('should'),
  pageType: PlanningPageTypeSchema.default('etc'),
  order: z.number().int().nonnegative().default(0),
  generatedBy: z.string().min(1).default('ai'),
  createdAt: z.string().datetime().optional(),
});

export const CreatePlanningPagesSchema = z.object({
  pages: z.array(PlanningPageSchema).min(1),
});

export type PlanningPriority = z.infer<typeof PlanningPrioritySchema>;
export type PlanningPageType = z.infer<typeof PlanningPageTypeSchema>;
export type PlanningPage = z.infer<typeof PlanningPageSchema>;
export type CreatePlanningPagesInput = z.infer<typeof CreatePlanningPagesSchema>;
```

### 5.2 `packages/core/src/index.ts` export 예시

```typescript
export * from './schemas/planning';
```

### 5.3 설계 포인트

- `path`는 `/` 시작 강제
- 배열 필드는 빈 값 허용하지 않아 최소 품질 보장
- API 저장 시 `CreatePlanningPagesSchema`로 body validation 수행

---

## 섹션 6. AI 에이전트 설계 (`packages/agents`)

기존 `product-spec-agent.ts` 패턴(입력 타입, `execute`, JSON 파싱, fallback)을 동일하게 따른다.

### 6.1 파일: `packages/agents/src/agents/planning-agent.ts`

```typescript
import { google } from '@ai-sdk/google';
import {
  AGENT_TYPES,
  AI_MODELS,
  type PlanningPage,
  PlanningPageSchema,
} from '@service-god/core';
import { z } from 'zod';
import { BaseAgent } from '../base-agent.js';
import type { AgentInput, AgentOutput } from '../types.js';

export interface PlanningInput extends AgentInput {
  payload: {
    productSummary: string;
    targetUsers: string[];
    coreFeatures: string[];
    serviceType?: string;
  };
}

export interface PlanningOutput {
  pages: PlanningPage[];
  siteStructure: string;
}

const PlanningOutputSchema = z.object({
  pages: z.array(PlanningPageSchema.omit({ createdAt: true })).min(1),
  siteStructure: z.string().min(1),
});

export class PlanningAgent extends BaseAgent<PlanningInput, PlanningOutput> {
  readonly agentType = AGENT_TYPES.PLANNING;

  constructor() {
    super({
      model: AI_MODELS.GEMINI,
      systemPrompt: `You are a service planning IA agent.
Turn product intent into page-level plans that are implementation-ready.

Rules:
- Return JSON only.
- Include practical and realistic pages.
- Ensure each page has purpose, keyComponents, userFlows, conceptNote.
- Prioritize MVP pages with must/should/could.
- Paths must be URL-safe and start with '/'.`,
    });
  }

  async execute(input: PlanningInput): Promise<AgentOutput<PlanningOutput>> {
    const start = Date.now();

    const userPrompt = `다음 제품 정보를 기반으로 서비스 페이지 기획안을 생성하세요.

제품 요약:
${input.payload.productSummary}

타겟 사용자:
${input.payload.targetUsers.map((user) => `- ${user}`).join('\n')}

핵심 기능:
${input.payload.coreFeatures.map((feature) => `- ${feature}`).join('\n')}

서비스 유형(선택):
${input.payload.serviceType ?? 'not specified'}

요구사항:
- 페이지는 최소 6개 이상
- 각 페이지는 keyComponents 5개 이상
- 각 페이지는 userFlows 3개 이상

응답 형식 (JSON only):
{
  "siteStructure": "한 줄 IA 설명",
  "pages": [
    {
      "name": "페이지명",
      "path": "/path",
      "purpose": "한 줄 목적",
      "keyComponents": ["컴포넌트1", "컴포넌트2"],
      "userFlows": ["흐름1", "흐름2", "흐름3"],
      "conceptNote": "기획 메모",
      "priority": "must",
      "pageType": "dashboard",
      "order": 0,
      "generatedBy": "ai"
    }
  ]
}`;

    const emptyData: PlanningOutput = {
      pages: [],
      siteStructure: '',
    };

    try {
      const model = google(AI_MODELS.GEMINI);
      const result = await this.callLLM(userPrompt, model);

      let parsedData: PlanningOutput;

      try {
        const json: unknown = JSON.parse(result.text);
        const validated = PlanningOutputSchema.parse(json);
        parsedData = {
          siteStructure: validated.siteStructure,
          pages: validated.pages.map((page, index) => ({
            ...page,
            order: page.order ?? index,
            generatedBy: page.generatedBy ?? 'ai',
          })),
        };
      } catch (parseError) {
        return {
          success: false,
          data: emptyData,
          error: `JSON parsing failed: ${parseError instanceof Error ? parseError.message : 'unknown'}`,
          execution: {
            projectId: input.projectId,
            agentType: this.agentType,
            model: this.config.model,
            input: input.payload,
            output: emptyData,
            tokenUsage: {
              prompt: result.usage.promptTokens,
              completion: result.usage.completionTokens,
              total: result.usage.totalTokens,
            },
            durationMs: Date.now() - start,
          },
        };
      }

      return {
        success: true,
        data: parsedData,
        execution: {
          projectId: input.projectId,
          agentType: this.agentType,
          model: this.config.model,
          input: input.payload,
          output: parsedData,
          tokenUsage: {
            prompt: result.usage.promptTokens,
            completion: result.usage.completionTokens,
            total: result.usage.totalTokens,
          },
          durationMs: Date.now() - start,
        },
      };
    } catch (error) {
      return {
        success: false,
        data: emptyData,
        error: `LLM call failed: ${error instanceof Error ? error.message : 'unknown'}`,
        execution: {
          projectId: input.projectId,
          agentType: this.agentType,
          model: this.config.model,
          input: input.payload,
          output: emptyData,
          tokenUsage: { prompt: 0, completion: 0, total: 0 },
          durationMs: Date.now() - start,
        },
      };
    }
  }
}
```

### 6.2 `packages/core/src/constants/index.ts` 추가 예시

```typescript
export const AGENT_TYPES = {
  BRAINSTORM: 'brainstorm-agent',
  PRODUCT_SPEC: 'product-spec-agent',
  PLANNING: 'planning-agent',
  MARKETING: 'marketing-agent',
  PRICING: 'pricing-agent',
  EXPORT: 'export-agent',
} as const;
```

### 6.3 `packages/agents/src/index.ts` export 예시

```typescript
export * from './agents/planning-agent';
```

---

## 섹션 7. API 라우트 설계 (`apps/api/src/routes/`)

기존 `spec.ts`, `marketing.ts`, `agents.ts`의 패턴(소유권 검증, body validation, 명확한 에러 코드)을 따른다.

### 7.1 파일: `apps/api/src/routes/planning.ts`

```typescript
import { CreatePlanningPagesSchema, type PlanningPage } from '@service-god/core';
import { and, asc, eq } from 'drizzle-orm';
import { Hono } from 'hono';
import { db } from '../db/index.js';
import { planningPages, projects } from '../db/schema.js';
import { type AuthVariables, requireAuth } from '../middleware/auth.js';

export const planningRouter = new Hono<{ Variables: AuthVariables }>();

planningRouter.use('*', requireAuth);

async function verifyProject(projectId: string, userId: string) {
  const [project] = await db.select().from(projects).where(eq(projects.id, projectId));
  if (!project) return { ok: false as const, status: 404 as const, error: 'Project not found' };
  if (project.userId !== userId) return { ok: false as const, status: 403 as const, error: 'Forbidden' };
  return { ok: true as const };
}

planningRouter.get('/:id/planning', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');

  const check = await verifyProject(projectId, userId);
  if (!check.ok) {
    return c.json({ error: check.error }, check.status);
  }

  const rows = await db
    .select()
    .from(planningPages)
    .where(eq(planningPages.projectId, projectId))
    .orderBy(asc(planningPages.order), asc(planningPages.createdAt));

  return c.json(rows, 200);
});

planningRouter.post('/:id/planning', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');

  const check = await verifyProject(projectId, userId);
  if (!check.ok) {
    return c.json({ error: check.error }, check.status);
  }

  const body = await c.req.json<unknown>();
  const parsed = CreatePlanningPagesSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: 'Invalid request body', details: parsed.error.flatten() }, 400);
  }

  await db.delete(planningPages).where(eq(planningPages.projectId, projectId));

  const payload: PlanningPage[] = parsed.data.pages;

  if (payload.length === 0) {
    return c.json([], 200);
  }

  const inserted = await db
    .insert(planningPages)
    .values(
      payload.map((page, index) => ({
        projectId,
        name: page.name,
        path: page.path,
        purpose: page.purpose,
        keyComponents: page.keyComponents,
        userFlows: page.userFlows,
        conceptNote: page.conceptNote,
        priority: page.priority,
        pageType: page.pageType,
        order: page.order ?? index,
        generatedBy: page.generatedBy ?? 'manual',
      })),
    )
    .returning();

  return c.json(inserted, 201);
});

planningRouter.delete('/:id/planning/:pageId', async (c) => {
  const projectId = c.req.param('id');
  const pageId = c.req.param('pageId');
  const userId = c.get('userId');

  const check = await verifyProject(projectId, userId);
  if (!check.ok) {
    return c.json({ error: check.error }, check.status);
  }

  const deleted = await db
    .delete(planningPages)
    .where(and(eq(planningPages.id, pageId), eq(planningPages.projectId, projectId)))
    .returning({ id: planningPages.id });

  if (deleted.length === 0) {
    return c.json({ error: 'Planning page not found' }, 404);
  }

  return c.json({ success: true, id: deleted[0].id }, 200);
});
```

### 7.2 `apps/api/src/routes/agents.ts` 추가분

```typescript
import { PlanningAgent, type PlanningInput } from '@service-god/agents';

agentsRouter.post('/:id/planning/generate', async (c) => {
  const projectId = c.req.param('id');
  const userId = c.get('userId');
  const check = await verifyProjectOwnership(projectId, userId);

  if ('error' in check) {
    return c.json({ error: check.error }, check.status);
  }

  const body = await c.req.json<PlanningInput['payload']>();
  const agent = new PlanningAgent();
  const result = await agent.execute({
    projectId,
    payload: {
      productSummary: body.productSummary,
      targetUsers: body.targetUsers,
      coreFeatures: body.coreFeatures,
      ...(body.serviceType ? { serviceType: body.serviceType } : {}),
    },
  });

  await logAgentExecution(result.execution);

  if (!result.success) {
    if (isQuotaError(result.error)) {
      return c.json(
        { success: false, error: 'AI 요청 한도를 초과했습니다. 잠시 후 다시 시도해 주세요.' },
        429,
      );
    }

    return c.json({ success: false, error: result.error }, 500);
  }

  return c.json({ success: true, data: result.data }, 200);
});
```

### 7.3 요청/응답 계약

#### `GET /api/projects/:id/planning`

- 200: `PlanningPage[]`
- 404: `{ error: 'Project not found' }`
- 403: `{ error: 'Forbidden' }`

#### `POST /api/projects/:id/planning`

- Request body:

```json
{
  "pages": [
    {
      "name": "대시보드",
      "path": "/dashboard",
      "purpose": "핵심 상태 요약",
      "keyComponents": ["KPI 카드", "최근 활동"],
      "userFlows": ["로그인 후 상태 확인"],
      "conceptNote": "행동 유도 중심",
      "priority": "must",
      "pageType": "dashboard",
      "order": 0,
      "generatedBy": "ai"
    }
  ]
}
```

- 201: 저장된 `PlanningPage[]`
- 400: validation 오류

#### `DELETE /api/projects/:id/planning/:pageId`

- 200: `{ success: true, id: string }`
- 404: `{ error: 'Planning page not found' }`

#### `POST /api/projects/:id/planning/generate`

- Request body:

```json
{
  "productSummary": "AI 문서 자동화 툴",
  "targetUsers": ["1인 창업자", "운영 매니저"],
  "coreFeatures": ["템플릿", "자동 요약", "버전 관리"],
  "serviceType": "saas"
}
```

- 200: `{ success: true, data: { siteStructure, pages } }`
- 429: quota/rate limit
- 500: agent error

---

## 섹션 8. 프론트엔드 UI 설계 (`apps/web/src/app/project/[id]/planning/page.tsx`)

기존 `spec/page.tsx`, `marketing/page.tsx`의 클라이언트 페이지 패턴을 따른다.

### 8.1 화면 구조

- 상단 헤더:
  - 라벨: `Step 3 of 6`
  - 제목: `서비스 기획`
  - 버튼: `AI 기획 생성`
- 좌측 입력 카드:
  - 제품 요약
  - 타겟 사용자
  - 핵심 기능
- 우측/하단 결과:
  - 기획 페이지 카드 목록
  - `must`, `should`, `could` 그룹으로 나눠 표시 가능

### 8.2 상태 모델

```typescript
const [planningPages, setPlanningPages] = useState<PlanningPage[]>([]);
const [isLoading, setIsLoading] = useState(true);
const [isGenerating, setIsGenerating] = useState(false);
const [error, setError] = useState<string | null>(null);
```

### 8.3 파일 예시: `apps/web/src/app/project/[id]/planning/page.tsx`

```tsx
'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api-client';
import type { BrainstormEntry, PlanningPage, ProductSpec, Project } from '@service-god/core';
import { Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  derivePlanningInput,
  extractPlanningResult,
  extractSpecResult,
  type SpecResult,
} from '../wizard-data';

const PRIORITY_KR: Record<'must' | 'should' | 'could', string> = {
  must: 'Must',
  should: 'Should',
  could: 'Could',
};

export default function PlanningPageView() {
  const { id: projectId } = useParams<{ id: string }>();

  const [project, setProject] = useState<Project | null>(null);
  const [brainstormEntries, setBrainstormEntries] = useState<BrainstormEntry[]>([]);
  const [productSpec, setProductSpec] = useState<ProductSpec | null>(null);
  const [planningPages, setPlanningPages] = useState<PlanningPage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const [loadedProject, loadedEntries, loadedPages] = await Promise.all([
          apiClient.get<Project>(`/api/projects/${projectId}`),
          apiClient.get<BrainstormEntry[]>(`/api/projects/${projectId}/brainstorm`),
          apiClient.get<PlanningPage[]>(`/api/projects/${projectId}/planning`),
        ]);

        setProject(loadedProject);
        setBrainstormEntries(loadedEntries.sort((a, b) => a.order - b.order));
        setPlanningPages(extractPlanningResult(loadedPages));

        try {
          const loadedSpec = await apiClient.get<ProductSpec>(`/api/projects/${projectId}/spec`);
          setProductSpec(loadedSpec);
        } catch {
          setProductSpec(null);
        }
      } catch (loadError) {
        setError(loadError instanceof Error ? loadError.message : '기획 데이터를 불러오지 못했습니다.');
      }

      setIsLoading(false);
    };

    void loadData();
  }, [projectId]);

  const spec = useMemo<SpecResult['spec'] | null>(() => extractSpecResult(productSpec), [productSpec]);
  const planningInput = useMemo(
    () => derivePlanningInput(spec, brainstormEntries),
    [brainstormEntries, spec],
  );

  const grouped = useMemo(() => {
    return {
      must: planningPages.filter((page) => page.priority === 'must'),
      should: planningPages.filter((page) => page.priority === 'should'),
      could: planningPages.filter((page) => page.priority === 'could'),
    };
  }, [planningPages]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const generated = await apiClient.post<{ success: boolean; data: { pages: PlanningPage[] } }>(
        `/api/projects/${projectId}/planning/generate`,
        planningInput,
      );

      const pages = generated.data.pages;

      const saved = await apiClient.post<PlanningPage[]>(`/api/projects/${projectId}/planning`, {
        pages,
      });

      setPlanningPages(extractPlanningResult(saved));
    } catch (generateError) {
      setError(generateError instanceof Error ? generateError.message : '기획 생성에 실패했습니다.');
    }

    setIsGenerating(false);
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Step 3 of 6</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">서비스 기획</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            제품정의 결과를 페이지 단위로 분해해 구현 가능한 기획안으로 확장합니다.
          </p>
        </div>
        <Button disabled={isGenerating || isLoading} onClick={handleGenerate}>
          {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          AI 기획 생성
        </Button>
      </div>

      {error ? (
        <Card className="border-rose-200 bg-rose-50 text-rose-700">
          <CardContent className="p-4 text-sm">{error}</CardContent>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-xl">입력 데이터</CardTitle>
            <CardDescription>제품정의에서 자동 추출한 컨텍스트입니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">프로젝트</p>
              <p className="mt-1 text-sm text-muted-foreground">{project?.title ?? '로딩 중...'}</p>
            </div>
            <div>
              <p className="text-sm font-medium">제품 요약</p>
              <p className="mt-1 text-sm text-muted-foreground">{planningInput.productSummary}</p>
            </div>
            <div>
              <p className="text-sm font-medium">핵심 기능</p>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                {planningInput.coreFeatures.map((feature) => (
                  <li key={feature}>- {feature}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <Card className="border-slate-200">
            <CardContent className="flex min-h-80 items-center justify-center text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 불러오는 중...
            </CardContent>
          </Card>
        ) : planningPages.length > 0 ? (
          <div className="space-y-6">
            {(['must', 'should', 'could'] as const).map((priority) => (
              <div key={priority} className="space-y-3">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  {PRIORITY_KR[priority]}
                </h2>
                <div className="grid gap-4">
                  {grouped[priority].map((page) => (
                    <Card key={`${page.path}-${page.name}`} className="border-slate-200">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                          <span>{page.name}</span>
                          <Badge variant="secondary">{page.path}</Badge>
                          <Badge>{page.priority}</Badge>
                        </CardTitle>
                        <CardDescription>{page.purpose}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4 text-sm">
                        <div>
                          <p className="font-medium">주요 컴포넌트</p>
                          <ul className="mt-1 space-y-1 text-muted-foreground">
                            {page.keyComponents.map((component) => (
                              <li key={component}>- {component}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-medium">사용자 흐름</p>
                          <ul className="mt-1 space-y-1 text-muted-foreground">
                            {page.userFlows.map((flow) => (
                              <li key={flow}>- {flow}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-medium">컨셉 메모</p>
                          <p className="mt-1 text-muted-foreground">{page.conceptNote}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Card className="border-dashed">
            <CardContent className="flex min-h-80 items-center justify-center text-center text-sm text-muted-foreground">
              AI 기획 생성을 실행하면 페이지별 기획안이 여기에 표시됩니다.
            </CardContent>
          </Card>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Button asChild variant="outline">
          <Link href={`/project/${projectId}/spec`}>이전</Link>
        </Button>
        <Button asChild>
          <Link href={`/project/${projectId}/marketing`}>다음 단계</Link>
        </Button>
      </div>
    </section>
  );
}
```

### 8.4 `wizard-data.ts` helper 추가 설계

```typescript
import type { BrainstormEntry } from '@service-god/core';
import type { PlanningPage } from '@service-god/core';

export function extractPlanningResult(pages: PlanningPage[]): PlanningPage[] {
  return [...pages].sort((left, right) => left.order - right.order);
}

export function derivePlanningInput(
  spec: SpecResult['spec'] | null,
  brainstormEntries: BrainstormEntry[],
): {
  productSummary: string;
  targetUsers: string[];
  coreFeatures: string[];
  serviceType?: string;
} {
  const summaryFromIdea = brainstormEntries
    .filter((entry) => entry.category === 'idea')
    .map((entry) => entry.rawText.trim())
    .filter(Boolean)
    .slice(0, 2)
    .join(' ');

  const targetUsers =
    spec?.targetUsers.length
      ? spec.targetUsers
      : brainstormEntries
          .filter((entry) => entry.category === 'target')
          .map((entry) => entry.rawText.trim())
          .filter(Boolean)
          .slice(0, 5);

  const coreFeatures =
    spec?.coreFeatures.length
      ? spec.coreFeatures
      : brainstormEntries
          .filter((entry) => entry.category === 'idea' || entry.category === 'differentiator')
          .map((entry) => entry.rawText.trim())
          .filter(Boolean)
          .slice(0, 8);

  return {
    productSummary: spec?.summary || summaryFromIdea || '서비스 요약 정보 없음',
    targetUsers: targetUsers.length > 0 ? targetUsers : ['초기 사용자'],
    coreFeatures: coreFeatures.length > 0 ? coreFeatures : ['핵심 기능 정의 필요'],
  };
}
```

---

## 섹션 9. WizardNav 업데이트

파일: `apps/web/src/components/layout/WizardNav.tsx`

### 9.1 변경 전

```typescript
const STEPS = [
  { label: '브레인스토밍', path: 'brainstorm', step: 1 },
  { label: '제품 정의', path: 'spec', step: 2 },
  { label: '마케팅', path: 'marketing', step: 3 },
  { label: '가격', path: 'pricing', step: 4 },
  { label: '내보내기', path: 'export', step: 5 },
];
```

### 9.2 변경 후

```typescript
const STEPS = [
  { label: '브레인스토밍', path: 'brainstorm', step: 1 },
  { label: '제품 정의', path: 'spec', step: 2 },
  { label: '서비스 기획', path: 'planning', step: 3 },
  { label: '마케팅', path: 'marketing', step: 4 },
  { label: '가격', path: 'pricing', step: 5 },
  { label: '내보내기', path: 'export', step: 6 },
];
```

### 9.3 링크 변경 포인트

- `spec/page.tsx`의 다음 단계 링크를 `/planning`으로 변경
- `planning/page.tsx`는 이전 `/spec`, 다음 `/marketing`
- `marketing/page.tsx`의 이전 단계 링크를 `/planning`으로 변경

---

## 섹션 10. 내보내기 통합 (`wizard-data.ts`)

`buildExportSections()`에 "서비스 기획" 섹션을 추가한다.

### 10.1 타입 확장

```typescript
export function buildExportSections(args: {
  project: Project | null;
  brainstormEntries: BrainstormEntry[];
  spec: SpecResult['spec'] | null;
  planning: PlanningPage[];
  marketing: MarketingResult['strategy'] | null;
  pricing: PricingResult['pricing'] | null;
}): ExportSection[] {
  const sections: ExportSection[] = [];
  const { project, brainstormEntries, spec, planning, marketing, pricing } = args;

  // ...기존 섹션

  if (planning.length > 0) {
    sections.push({
      title: '서비스 기획',
      content: planning
        .map((page, index) => {
          return [
            `### ${index + 1}. ${page.name} (${page.path})`,
            `- 우선순위: ${page.priority}`,
            `- 유형: ${page.pageType}`,
            `- 목적: ${page.purpose}`,
            `- 주요 컴포넌트: ${page.keyComponents.join(', ')}`,
            `- 사용자 흐름: ${page.userFlows.join(' | ')}`,
            `- 컨셉 메모: ${page.conceptNote}`,
          ].join('\n');
        })
        .join('\n\n'),
    });
  }

  // ...후속 섹션

  return sections;
}
```

### 10.2 내보내기 예시 결과

```markdown
## 서비스 기획

### 1. 홈 (/)
- 우선순위: must
- 유형: landing
- 목적: 브랜드 가치 전달 및 탐색 유도
- 주요 컴포넌트: Hero, 카테고리 링크, 리뷰 섹션, CTA 바, FAQ
- 사용자 흐름: 방문 -> 탐색 -> 장바구니
- 컨셉 메모: 신뢰성과 라이프스타일 감성 균형

### 2. 상품 목록 (/products)
- 우선순위: must
- 유형: list
- 목적: 필터 기반 빠른 탐색
- 주요 컴포넌트: 필터, 정렬, 상품 그리드, 페이징, 빠른 담기
- 사용자 흐름: 필터 -> 비교 -> 담기
- 컨셉 메모: 탐색 속도 최우선
```

---

## 섹션 11. 구현 체크리스트 (의존성 순서)

아래 순서대로 구현하면 타입/빌드 충돌을 최소화할 수 있다.

- [ ] `packages/core/src/schemas/planning.ts` — Zod 스키마
- [ ] `packages/core/src/index.ts` — export 추가
- [ ] `packages/agents/src/agents/planning-agent.ts` — AI 에이전트
- [ ] `packages/agents/src/index.ts` — export 추가
- [ ] `apps/api/src/db/schema.ts` — `planningPages` 테이블 추가
- [ ] `apps/api/src/routes/planning.ts` — CRUD 라우트
- [ ] `apps/api/src/routes/agents.ts` — generate 라우트 추가
- [ ] `apps/api/src/app.ts` — 라우터 등록
- [ ] `apps/web/src/app/project/[id]/wizard-data.ts` — 타입/헬퍼 추가
- [ ] `apps/web/src/components/layout/WizardNav.tsx` — 스텝 추가
- [ ] `apps/web/src/app/project/[id]/planning/page.tsx` — UI 구현
- [ ] DB 마이그레이션: `bun run db:push`

---

## 부록 A. 라우트 맵 제안

```text
GET    /api/projects/:id/planning
POST   /api/projects/:id/planning
DELETE /api/projects/:id/planning/:pageId
POST   /api/projects/:id/planning/generate
```

---

## 부록 B. 컴포넌트 재사용 포인트

- `Card`, `Badge`, `Button` 조합으로 spec/marketing 화면과 시각적 일관성 유지
- 우선순위 배지는 `must=강조`, `should=중간`, `could=보조` 톤을 고정
- 모바일에서 카드가 길어질 수 있으므로 `keyComponents`, `userFlows`는 기본 펼침 + 필요 시 접힘 UI 고려

---

## 부록 C. 에러 처리 가이드

### C-1. 프론트엔드

- 로딩 실패: 상단 에러 카드 노출
- 생성 실패: 기존 데이터 유지 + 에러 메시지만 교체
- 저장 실패: 생성 결과 임시 상태 유지 후 재저장 버튼 제공 가능

### C-2. 백엔드

- 잘못된 body: 400 + `details`
- 소유권 불일치: 403
- 프로젝트 없음: 404
- AI quota/rate: 429
- 기타 예외: 500

---

## 부록 D. 테스트 체크포인트

### D-1. API

- `POST /planning` body validation 성공/실패
- `DELETE /planning/:pageId` 존재/미존재 케이스
- 소유권 검증(다른 사용자 접근 차단)

### D-2. UI

- 페이지 진입 시 기존 planning 데이터 로드
- `AI 기획 생성` 클릭 시 generate -> save 체인 동작
- 우선순위 그룹 렌더링 확인

### D-3. Export

- planning 페이지 0개일 때 섹션 미노출
- planning 페이지 n개일 때 Markdown 구조 정상 생성

---

## 결론

Planning 단계 추가로 위저드 흐름은 "아이디어 정리"에서 "실제 화면 설계"까지 이어진다.

- 제품정의 결과를 페이지 단위 실행 계획으로 전환할 수 있다.
- 마케팅 단계는 페이지 구조를 기반으로 더 정확한 메시지를 만들 수 있다.
- 내보내기 문서는 단순 전략 문서가 아닌, 개발 착수 가능한 기획 문서로 격상된다.

즉, 본 설계는 서비스갓 MVP를 "생각 정리 도구"에서 "실행 가능한 제품 설계 도구"로 확장한다.
