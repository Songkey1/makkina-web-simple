# Theme Light/Dark Consistency Plan

## TL;DR

> **Quick Summary**: Audit and fix theme inconsistencies across `/auth` and authenticated product surfaces by standardizing shared tokens, removing hardcoded light-only styling, and aligning page-level states with the existing `next-themes` + CSS-variable system.
>
> **Deliverables**:
> - Consistent dark/light behavior across auth, dashboard, settings, and wizard pages
> - Shared primitives and shell surfaces updated to use semantic theme tokens
> - Page-level badges, alerts, empty states, and previews adjusted to avoid detached white/light surfaces in dark mode
>
> **Estimated Effort**: Medium
> **Parallel Execution**: YES - 3 waves
> **Critical Path**: T1 -> T3 -> T10 -> T12 -> F1-F4

---

## Context

### Original Request
The user noted that after logging in, dark mode contains several surfaces that feel too white or visually detached, and asked for both light and dark versions to be checked from a design perspective.

### Interview Summary
**Key Discussions**:
- Scope includes `/auth` plus authenticated product surfaces.
- Scope excludes the landing page because it follows a separate hardcoded dark visual system.
- The desired outcome is a concrete implementation work plan, not audit notes only.
- Automated tests are explicitly out of scope for this plan.

**Research Findings**:
- Theme architecture is already in place through `next-themes`, CSS custom properties, and Tailwind semantic tokens.
- The most likely mismatch sources are shared primitives, shell components, alert/error styling, and page-level hardcoded color classes.
- Wizard pages contain multiple hardcoded light-palette badges, previews, and status surfaces that can feel mismatched in dark mode.

### Metis Review
**Identified Gaps** (addressed manually because Metis returned no substantive output):
- Guardrail added: preserve existing visual identity; do not redesign the product.
- Scope lock added: landing page and unrelated marketing surfaces stay out.
- Acceptance criteria expanded: every task requires explicit light and dark QA scenarios with concrete routes and assertions.
- Edge-case coverage added: dialogs, error cards, empty states, fixed-position feedback UI, selected/hover states, and generated-color surfaces.

---

## Work Objectives

### Core Objective
Make the authenticated experience and auth screen visually coherent in both light and dark modes by removing theme-breaking hardcoded styles and applying the existing semantic token system consistently.

### Concrete Deliverables
- Updated theme token and semantic surface rules in `apps/web/src/app/globals.css`
- Shared component fixes across dialogs, shell navigation, logo treatment, and error/feedback surfaces
- Page-level theme consistency fixes in `/auth`, `/dashboard`, `/settings`, and all wizard routes under `apps/web/src/app/project/[id]/`

### Definition of Done
- [ ] `bun run --filter @service-god/web lint` passes
- [ ] `bun run --filter @service-god/web typecheck` passes
- [ ] Manual agent-executed QA confirms all scoped routes are usable and visually coherent in both light and dark modes

### Must Have
- Preserve current route structure, flows, and component composition
- Use semantic theme tokens or token-backed utility classes for scoped surfaces
- Cover normal, error, empty, dialog, and selected/hover states in both themes
- Keep auth and product surfaces visually consistent with the existing Makinna visual language

### Must NOT Have (Guardrails)
- Do not redesign the landing page or other public marketing surfaces
- Do not introduce new theme modes, token systems, or large-scale brand changes
- Do not add automated tests in this plan
- Do not replace intentional provider-brand colors for social sign-in buttons unless required for accessibility/usability
- Do not change core product behavior, routing, auth flows, or API contracts

---

## Verification Strategy

> **ZERO HUMAN INTERVENTION** — all verification is agent-executed.

### Test Decision
- **Infrastructure exists**: YES
- **Automated tests**: None (user choice)
- **Framework**: none for this plan

### QA Policy
Every task must include agent-executed QA scenarios with concrete routes, theme toggles, selectors or visible text, and evidence saved under `.sisyphus/evidence/`.

- **Frontend/UI**: Use Playwright — navigate, toggle theme, inspect target surfaces, assert visible classes/text/contrast-safe appearance, capture screenshots
- **Fallback for route checks**: Use browser plus DOM assertions instead of human visual review
- **Evidence**: one screenshot per scenario at minimum, plus notes on pass/fail observations when relevant

---

## Execution Strategy

### Parallel Execution Waves

```text
Wave 1 (Foundation + shared primitives)
├── T1: Theme token and surface contract cleanup
├── T2: Dialog and feedback overlay theming
├── T3: Sidebar, theme toggle, and shell interaction theming
├── T4: Logo and brand-mark contrast handling
└── T5: Error and alert surface normalization

Wave 2 (Page-level fixes, maximum parallelism)
├── T6: Auth page theme consistency
├── T7: Dashboard cards, dialog, badges, and empty states
├── T8: Settings page theme selector and status messaging
├── T9: Brainstorm + spec route consistency
├── T10: Planning route previews and metadata chips
├── T11: Branding route generated-color and selection states
└── T12: Marketing + pricing + export route consistency

Wave 3 (Cross-route integration pass)
├── T13: Shell/layout consistency pass across dashboard and project layouts
├── T14: Final scoped visual sweep for auth + all authenticated routes
└── T15: Evidence packaging and implementation-ready handoff cleanup

Wave FINAL (Parallel review)
├── F1: Plan compliance audit
├── F2: Code quality review
├── F3: Real manual QA
└── F4: Scope fidelity check
```

**Critical Path**: T1 -> T3 -> T10 -> T13 -> T14 -> F1-F4

### Dependency Matrix

- **T1**: Blocked By — None | Blocks — T2, T3, T5, T6, T7, T8, T9, T10, T11, T12, T13
- **T2**: Blocked By — T1 | Blocks — T7, T13, T14
- **T3**: Blocked By — T1 | Blocks — T8, T10, T13, T14
- **T4**: Blocked By — None | Blocks — T6, T13, T14
- **T5**: Blocked By — T1 | Blocks — T9, T12, T14
- **T6**: Blocked By — T1, T4 | Blocks — T14
- **T7**: Blocked By — T1, T2 | Blocks — T14
- **T8**: Blocked By — T1, T3 | Blocks — T14
- **T9**: Blocked By — T1, T5 | Blocks — T14
- **T10**: Blocked By — T1, T3 | Blocks — T13, T14
- **T11**: Blocked By — T1 | Blocks — T14
- **T12**: Blocked By — T1, T5 | Blocks — T14
- **T13**: Blocked By — T1, T2, T3, T4, T10 | Blocks — T14, T15
- **T14**: Blocked By — T2, T3, T4, T5, T6, T7, T8, T9, T10, T11, T12, T13 | Blocks — T15, F1, F3, F4
- **T15**: Blocked By — T13, T14 | Blocks — F1, F3, F4
- **F1**: Blocked By — T14, T15 | Blocks — completion
- **F2**: Blocked By — T14 | Blocks — completion
- **F3**: Blocked By — T14, T15 | Blocks — completion
- **F4**: Blocked By — T14, T15 | Blocks — completion

### Agent Dispatch Summary

- **Wave 1**: T1 `deep`, T2 `quick`, T3 `quick`, T4 `quick`, T5 `unspecified-high`
- **Wave 2**: T6 `visual-engineering`, T7 `quick`, T8 `quick`, T9 `unspecified-high`, T10 `visual-engineering`, T11 `visual-engineering`, T12 `unspecified-high`
- **Wave 3**: T13 `visual-engineering`, T14 `deep`, T15 `writing`
- **Final**: F1 `oracle`, F2 `unspecified-high`, F3 `unspecified-high`, F4 `deep`

---

## TODOs

- [x] T1. Theme token and surface contract cleanup

  **What to do**:
  - Audit the existing token pairs in `apps/web/src/app/globals.css` and adjust only the scoped surface variables that make dark cards, muted panels, borders, and interactive layers feel too close to pure white/light.
  - Preserve the existing `next-themes` + Tailwind semantic model while making token intent clearer for cards, muted backgrounds, borders, rings, and sidebar surfaces.
  - Confirm that shared token changes still match `apps/web/tailwind.config.ts` semantic color names and do not require new design primitives.

  **Must NOT do**:
  - Do not add a new theme mode or rewrite the Tailwind theme architecture.
  - Do not touch landing-page-specific colors.

  **Recommended Agent Profile**:
  - **Category**: `deep` — token changes affect many downstream surfaces and need system-level judgment.
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `playwright`: needed for QA, not for the actual token edit.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: T2, T3, T5, T6, T7, T8, T9, T10, T11, T12, T13
  - **Blocked By**: None

  **References**:
  - `apps/web/src/app/globals.css:6` - Root theme token definitions for light mode.
  - `apps/web/src/app/globals.css:48` - Dark-mode token definitions that likely drive detached light surfaces.
  - `apps/web/tailwind.config.ts:9` - Semantic token mapping consumed by components.
  - `apps/web/src/components/ui/card.tsx:10` - Canonical token-backed card styling the rest of the app should align with.
  - `apps/web/src/app/layout.tsx:38` - Confirms the provider uses class-based theme switching globally.

  **Acceptance Criteria**:
  - [ ] Scoped token values remain semantic and are still referenced through existing Tailwind color names.
  - [ ] `apps/web/src/app/globals.css` contains no landing-page-specific overrides for this work.
  - [ ] `bun run --filter @service-god/web lint` passes after token updates.

  **QA Scenarios**:
  ```text
  Scenario: Shared card and panel surfaces feel coherent in dark mode
    Tool: Playwright
    Preconditions: Dev server running; authenticated user can reach /dashboard and /settings
    Steps:
      1. Open /settings in dark mode by selecting the dark theme button on the page.
      2. Inspect the profile card, theme card, and password card surfaces.
      3. Assert no card appears pure white or brighter than the page background by obvious visual contrast mismatch.
    Expected Result: Cards read as dark themed surfaces with readable foreground text and visible borders.
    Failure Indicators: Any card looks white/off-theme or border separation disappears.
    Evidence: .sisyphus/evidence/task-t1-dark-shared-surfaces.png

  Scenario: Shared surfaces remain clean in light mode
    Tool: Playwright
    Preconditions: Same session, switch theme to light on /settings
    Steps:
      1. Select the light theme button.
      2. Recheck the same cards and border layers.
      3. Assert text remains readable and surfaces do not become muddy or too dark.
    Expected Result: Light cards and panels remain crisp and consistent.
    Evidence: .sisyphus/evidence/task-t1-light-shared-surfaces.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): normalize shared theme tokens`
  - Files: `apps/web/src/app/globals.css`, `apps/web/tailwind.config.ts`
  - Pre-commit: `bun run --filter @service-god/web lint`

- [x] T2. Dialog and feedback overlay theming

  **What to do**:
  - Replace theme-breaking overlay/background treatment in `apps/web/src/components/ui/dialog.tsx` with token-aware styling.
  - Ensure the fixed feedback dialog in `apps/web/src/components/ui/feedback-button.tsx` inherits the corrected dialog surface, success state, and error messaging without white haze in dark mode.
  - Verify dialog content, close button, and footer actions remain readable in both themes.

  **Must NOT do**:
  - Do not change dialog behavior, focus handling, or open/close flow.
  - Do not redesign button copy or feedback interaction.

  **Recommended Agent Profile**:
  - **Category**: `quick` — localized primitive/surface cleanup.
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `playwright`: use for QA only.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: T7, T13, T14
  - **Blocked By**: T1

  **References**:
  - `apps/web/src/components/ui/dialog.tsx:20` - Current hardcoded black overlay that bypasses theme nuance.
  - `apps/web/src/components/ui/dialog.tsx:38` - Dialog content already uses `bg-background`, so overlay and surrounding treatment should match it.
  - `apps/web/src/components/ui/feedback-button.tsx:68` - High-visibility dialog consumer that should reveal primitive problems quickly.
  - `apps/web/src/app/dashboard/page.tsx:148` - Create-project dialog is another real consumer to validate.

  **Acceptance Criteria**:
  - [ ] Scoped dialogs no longer rely on a single hardcoded light/dark overlay treatment.
  - [ ] Feedback dialog and create-project dialog remain readable and feel integrated in both themes.
  - [ ] `bun run --filter @service-god/web typecheck` passes.

  **QA Scenarios**:
  ```text
  Scenario: Create-project dialog is theme-safe in dark mode
    Tool: Playwright
    Preconditions: Logged in on /dashboard; dark theme enabled
    Steps:
      1. Click the first button named "새 프로젝트".
      2. Observe overlay, dialog panel, title, textarea, and primary action.
      3. Assert the overlay dims background without making the dialog panel look disconnected or washed out.
    Expected Result: Overlay and panel feel consistent with dark mode and inputs remain readable.
    Failure Indicators: Overlay is too harsh, panel feels white, or footer/action contrast is poor.
    Evidence: .sisyphus/evidence/task-t2-dashboard-dialog-dark.png

  Scenario: Feedback dialog remains clean in light mode
    Tool: Playwright
    Preconditions: Logged in on /dashboard; light theme enabled
    Steps:
      1. Click the fixed button named "피드백".
      2. Fill the textarea with "theme audit check".
      3. Assert dialog panel, muted success/error areas, and footer button remain visually balanced.
    Expected Result: Dialog surfaces look native to light mode with no muddy overlay artifacts.
    Evidence: .sisyphus/evidence/task-t2-feedback-dialog-light.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): align dialog and feedback surfaces`
  - Files: `apps/web/src/components/ui/dialog.tsx`, `apps/web/src/components/ui/feedback-button.tsx`
  - Pre-commit: `bun run --filter @service-god/web typecheck`

- [x] T3. Sidebar, theme toggle, and shell interaction theming

  **What to do**:
  - Refine sidebar active/hover/icon states so dark mode does not depend on raw `text-white` and light mode does not lose contrast.
  - Make `ThemeToggle` and shell interaction states visually consistent with sidebar tokens.
  - Ensure the shared dashboard/project shells feel consistent when moving between `/dashboard`, `/settings`, and wizard routes.

  **Must NOT do**:
  - Do not change navigation structure or route destinations.
  - Do not remove the fixed feedback button from dashboard shell.

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: helpful but not required for a scoped shell polish task.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: T8, T10, T13, T14
  - **Blocked By**: T1

  **References**:
  - `apps/web/src/components/layout/Sidebar.tsx:32` - Sidebar frame and token usage.
  - `apps/web/src/components/layout/Sidebar.tsx:45` - Active/hover states currently hardcode `text-white`.
  - `apps/web/src/components/ThemeToggle.tsx:43` - Toggle hover state already ties into sidebar tokens.
  - `apps/web/src/app/dashboard/layout.tsx:8` - Dashboard shell composition.
  - `apps/web/src/app/project/[id]/layout.tsx:12` - Project shell composition with sidebar + wizard nav.

  **Acceptance Criteria**:
  - [ ] Sidebar active, hover, and icon states read clearly in both themes.
  - [ ] Theme toggle remains discoverable and consistent inside the sidebar footer.
  - [ ] Shell transitions between dashboard/settings/project pages feel visually continuous.

  **QA Scenarios**:
  ```text
  Scenario: Sidebar navigation works visually in dark mode
    Tool: Playwright
    Preconditions: Logged in; dark theme enabled
    Steps:
      1. Visit /dashboard, then click "설정", then return to "대시보드".
      2. Hover the nav links and the sign-out icon.
      3. Assert active and hover states remain readable and not overly bright.
    Expected Result: Navigation feedback is clear with theme-safe foreground and accent contrast.
    Evidence: .sisyphus/evidence/task-t3-sidebar-dark.png

  Scenario: Sidebar remains readable in light mode
    Tool: Playwright
    Preconditions: Logged in; switch to light mode in /settings
    Steps:
      1. Navigate between /settings and /dashboard.
      2. Hover nav items and theme toggle.
      3. Assert the sidebar does not become low-contrast or visually detached from content.
    Expected Result: Sidebar and content shell feel intentionally connected in light mode.
    Evidence: .sisyphus/evidence/task-t3-sidebar-light.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): polish shell navigation states`
  - Files: `apps/web/src/components/layout/Sidebar.tsx`, `apps/web/src/components/ThemeToggle.tsx`
  - Pre-commit: `bun run --filter @service-god/web lint`

- [x] T4. Logo and brand-mark contrast handling

  **What to do**:
  - Review `apps/web/src/components/MakinnaLogo.tsx` and ensure the logo remains legible and visually balanced against both light and dark surrounding surfaces.
  - Keep the brand gradient while avoiding situations where a fixed white glyph or container treatment feels too stark against nearby cards, nav bars, or auth panels.
  - Validate logo usage in auth and sidebar contexts after adjustment.

  **Must NOT do**:
  - Do not redesign the Makinna mark.
  - Do not change typography, copy, or layout around the logo.

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: optional, but this is still a tight single-component pass.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: T6, T13, T14
  - **Blocked By**: None

  **References**:
  - `apps/web/src/components/MakinnaLogo.tsx:8` - Brand gradient source.
  - `apps/web/src/components/MakinnaLogo.tsx:12` - Fixed white text color that may need contrast review.
  - `apps/web/src/app/auth/page.tsx:172` - Auth page brand placement.
  - `apps/web/src/components/layout/Sidebar.tsx:34` - Sidebar brand placement.

  **Acceptance Criteria**:
  - [ ] Logo remains readable on auth and sidebar surfaces in both themes.
  - [ ] Brand mark still looks like the same product identity.

  **QA Scenarios**:
  ```text
  Scenario: Auth logo stays balanced in light mode
    Tool: Playwright
    Preconditions: Visit /auth with light theme active
    Steps:
      1. Open /auth.
      2. Inspect the centered logo above the auth tabs.
      3. Assert the mark is readable and does not look harsher than adjacent card surfaces.
    Expected Result: Logo reads as deliberate brand accent, not a detached bright block.
    Evidence: .sisyphus/evidence/task-t4-auth-logo-light.png

  Scenario: Sidebar logo stays balanced in dark mode
    Tool: Playwright
    Preconditions: Logged in with dark theme active
    Steps:
      1. Visit /dashboard.
      2. Inspect the sidebar header logo and wordmark.
      3. Assert the logo remains crisp without overpowering nearby sidebar text.
    Expected Result: Sidebar branding is legible and cohesive in dark mode.
    Evidence: .sisyphus/evidence/task-t4-sidebar-logo-dark.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): tune brand mark contrast`
  - Files: `apps/web/src/components/MakinnaLogo.tsx`
  - Pre-commit: `bun run --filter @service-god/web typecheck`

- [x] T5. Error and alert surface normalization

  **What to do**:
  - Replace hardcoded light-only rose treatment in shared error surfaces with theme-safe alert styling while preserving semantic error emphasis.
  - Normalize error card appearance across global error, project error, and agent-error components.
  - Preserve readable error hierarchy, icon prominence, and action buttons in both themes.

  **Must NOT do**:
  - Do not remove semantic error emphasis.
  - Do not change reset/retry/home behaviors.

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `playwright`: QA only.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: T9, T12, T14
  - **Blocked By**: T1

  **References**:
  - `apps/web/src/app/error.tsx:28` - Global error card with hardcoded rose palette.
  - `apps/web/src/app/project/[id]/error.tsx:29` - Project-scoped error surface with similar treatment.
  - `apps/web/src/components/ui/agent-error.tsx:23` - Reusable in-flow agent error card.
  - `apps/web/src/components/ui/card.tsx:10` - Base card styling to keep the normalized variant aligned.

  **Acceptance Criteria**:
  - [ ] Error surfaces remain clearly destructive in light and dark modes.
  - [ ] No scoped error card relies on `bg-white/80` or equivalent detached light treatment.
  - [ ] Lint and typecheck continue to pass.

  **QA Scenarios**:
  ```text
  Scenario: Agent error card is readable in dark mode
    Tool: Playwright
    Preconditions: Logged in; navigate to a route where an error state can be forced or mocked during manual QA
    Steps:
      1. Open a scoped page that renders the agent error card.
      2. Switch to dark mode.
      3. Assert icon background, card body, and message panel all remain readable without white glare.
    Expected Result: Error state is prominent but integrated with dark theme.
    Evidence: .sisyphus/evidence/task-t5-agent-error-dark.png

  Scenario: Global/project error card is readable in light mode
    Tool: Playwright
    Preconditions: Trigger a scoped error boundary in light mode
    Steps:
      1. Open the error boundary screen.
      2. Inspect title, body, error message panel, and retry button.
      3. Assert the message panel is clearly destructive without overpowering the page.
    Expected Result: Error UI remains readable and balanced in light mode.
    Evidence: .sisyphus/evidence/task-t5-error-light.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): normalize error surface styling`
  - Files: `apps/web/src/app/error.tsx`, `apps/web/src/app/project/[id]/error.tsx`, `apps/web/src/components/ui/agent-error.tsx`
  - Pre-commit: `bun run --filter @service-god/web lint && bun run --filter @service-god/web typecheck`

- [x] T6. Auth page theme consistency

  **What to do**:
  - Refine auth card, tab switcher, form affordances, separator, inline error text, and remembered-checkbox row to feel deliberate in both themes.
  - Keep provider-branded social buttons recognizable while ensuring they coexist with surrounding theme-aware surfaces.
  - Remove any auth-area treatment that makes the card or active tab feel like a floating white patch in dark mode.

  **Must NOT do**:
  - Do not change auth endpoints, form validation logic, or provider list.
  - Do not recolor provider brand buttons in a way that breaks recognition.

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`playwright`]
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: useful, but Playwright-backed verification matters more here.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T14
  - **Blocked By**: T1, T4

  **References**:
  - `apps/web/src/app/auth/page.tsx:168` - Main auth card structure.
  - `apps/web/src/app/auth/page.tsx:177` - Tab switcher styling that can look too white in dark mode.
  - `apps/web/src/app/auth/page.tsx:297` - Inline error messaging to keep consistent with scoped alert language.
  - `apps/web/src/app/auth/page.tsx:317` - Separator and supporting text surfaces.
  - `apps/web/src/components/MakinnaLogo.tsx:1` - Brand mark used at the top of auth.

  **Acceptance Criteria**:
  - [ ] `/auth` remains fully usable in both login and signup tabs.
  - [ ] Active tab and auth card no longer feel detached in dark mode.
  - [ ] Provider buttons remain identifiable while fitting the surrounding surface system.

  **QA Scenarios**:
  ```text
  Scenario: Login tab looks cohesive in dark mode
    Tool: Playwright
    Preconditions: Open /auth; dark theme active
    Steps:
      1. Inspect card container, tab strip, email/password inputs, separator, and login button.
      2. Click the "회원가입" tab and back to "로그인".
      3. Assert active/inactive tabs remain readable and the card does not appear as a bright detached slab.
    Expected Result: Auth card and tabs feel integrated with dark mode.
    Evidence: .sisyphus/evidence/task-t6-auth-dark-tabs.png

  Scenario: Signup and provider row remain clean in light mode
    Tool: Playwright
    Preconditions: Open /auth; light theme active
    Steps:
      1. Click the "회원가입" tab.
      2. Inspect name/email/password inputs, divider, and social provider buttons.
      3. Assert provider buttons remain recognizable and surrounding text/surfaces remain balanced.
    Expected Result: Mixed theme-aware and provider-brand surfaces feel intentional, not visually noisy.
    Evidence: .sisyphus/evidence/task-t6-auth-light-signup.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): polish auth surface consistency`
  - Files: `apps/web/src/app/auth/page.tsx`
  - Pre-commit: `bun run --filter @service-god/web lint`

- [ ] T7. Dashboard cards, dialog, badges, and empty states

  **What to do**:
  - Replace dashboard status badge colors with theme-safe or dark-compatible treatments.
  - Ensure project cards, empty state card, loading state, and create-project dialog all read consistently in both themes.
  - Keep status differentiation clear without relying on overly pale light-mode-only fills.

  **Must NOT do**:
  - Do not change project creation flow or routing.
  - Do not change project status semantics.

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: [`playwright`]
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: not necessary for this scoped page pass.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T14
  - **Blocked By**: T1, T2

  **References**:
  - `apps/web/src/app/dashboard/page.tsx:23` - Status badge class mapping with hardcoded light palette.
  - `apps/web/src/app/dashboard/page.tsx:69` - Project card container styling.
  - `apps/web/src/app/dashboard/page.tsx:133` - Create-project dialog consumer.
  - `apps/web/src/app/dashboard/page.tsx:179` - Empty state card treatment.

  **Acceptance Criteria**:
  - [ ] Dashboard cards, badges, loading state, empty state, and dialog all look intentional in light and dark modes.
  - [ ] Status badges remain distinguishable without washed-out or detached chips.

  **QA Scenarios**:
  ```text
  Scenario: Dashboard project grid reads well in dark mode
    Tool: Playwright
    Preconditions: Logged in; project list available; dark theme active
    Steps:
      1. Open /dashboard.
      2. Inspect at least one project card, its status badge, title, description, and menu icon.
      3. Assert badges remain legible and cards do not show light-only chip styling.
    Expected Result: Cards and badges feel native to dark mode.
    Evidence: .sisyphus/evidence/task-t7-dashboard-dark-grid.png

  Scenario: Empty state and dialog stay balanced in light mode
    Tool: Playwright
    Preconditions: Logged in to an account with zero projects or mock empty state; light theme active
    Steps:
      1. Open /dashboard empty state.
      2. Click "새 프로젝트" and inspect dialog.
      3. Assert dashed card, dialog, and primary CTA maintain consistent light-mode hierarchy.
    Expected Result: Empty state feels intentional and dialog blends with the dashboard theme system.
    Evidence: .sisyphus/evidence/task-t7-dashboard-light-empty.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): align dashboard page surfaces`
  - Files: `apps/web/src/app/dashboard/page.tsx`
  - Pre-commit: `bun run --filter @service-god/web typecheck`

- [ ] T8. Settings page theme selector and status messaging

  **What to do**:
  - Polish settings cards, read-only email field, theme selector pills, success/error text, and account actions for clear hierarchy in both themes.
  - Ensure the theme selector clearly communicates selected state in light and dark modes without relying on a faint light-only highlight.
  - Normalize success message styling that currently uses raw emerald text.

  **Must NOT do**:
  - Do not change settings behavior, session loading flow, or API requests.
  - Do not remove the current system/light/dark options.

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: [`playwright`]
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: not required for a contained settings pass.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T14
  - **Blocked By**: T1, T3

  **References**:
  - `apps/web/src/app/settings/page.tsx:205` - Profile card.
  - `apps/web/src/app/settings/page.tsx:257` - Theme selector card and button states.
  - `apps/web/src/app/settings/page.tsx:243` - Success message using hardcoded emerald text.
  - `apps/web/src/app/settings/page.tsx:362` - Plan info card and outline button treatment.

  **Acceptance Criteria**:
  - [ ] Selected theme state is obvious in both modes.
  - [ ] Profile/password success and error messages fit the shared theme system.
  - [ ] Disabled/outline controls remain legible.

  **QA Scenarios**:
  ```text
  Scenario: Theme picker is clear in dark mode
    Tool: Playwright
    Preconditions: Logged in on /settings; dark theme active
    Steps:
      1. Inspect the system, light, and dark theme buttons.
      2. Click each option once.
      3. Assert the selected state is visually stronger than unselected states and remains readable.
    Expected Result: Theme selection is obvious and consistent in dark mode.
    Evidence: .sisyphus/evidence/task-t8-settings-dark-theme-picker.png

  Scenario: Status messaging stays balanced in light mode
    Tool: Playwright
    Preconditions: Logged in on /settings; light theme active
    Steps:
      1. Trigger a profile save or password validation error.
      2. Inspect success/error copy and surrounding form fields.
      3. Assert message styles read clearly without neon or low-contrast text.
    Expected Result: Status messaging fits the form hierarchy in light mode.
    Evidence: .sisyphus/evidence/task-t8-settings-light-status.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): improve settings state clarity`
  - Files: `apps/web/src/app/settings/page.tsx`
  - Pre-commit: `bun run --filter @service-god/web lint`

- [ ] T9. Brainstorm and spec route consistency

  **What to do**:
  - Normalize hardcoded category badges, error cards, dashed empty states, summary cards, and inverted summary surfaces across brainstorm and spec pages.
  - Preserve category/status meaning while making badges and information cards feel theme-native in dark mode.
  - Keep the “summary” emphasis on spec page without making it look like a harsh inverted block.

  **Must NOT do**:
  - Do not alter brainstorm/spec data flow or AI generation logic.
  - Do not change category names or section structure.

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
  - **Skills**: [`playwright`]
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: not necessary for a tightly scoped route pair.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T14
  - **Blocked By**: T1, T5

  **References**:
  - `apps/web/src/app/project/[id]/brainstorm/page.tsx:19` - Category map with hardcoded light-palette classes.
  - `apps/web/src/app/project/[id]/brainstorm/page.tsx:144` - Dashed summary card that sets page tone.
  - `apps/web/src/app/project/[id]/brainstorm/page.tsx:156` - Error card pattern to normalize.
  - `apps/web/src/app/project/[id]/spec/page.tsx:129` - Error card treatment.
  - `apps/web/src/app/project/[id]/spec/page.tsx:169` - Inverted summary card that needs dark-mode review.
  - `apps/web/src/app/project/[id]/spec/page.tsx:207` - Empty-state dashed card.

  **Acceptance Criteria**:
  - [ ] Brainstorm chips, stat cards, recent-analysis cards, and spec summary/empty states all feel coherent in light and dark modes.
  - [ ] No hardcoded light-only badge treatment remains on these two routes.

  **QA Scenarios**:
  ```text
  Scenario: Brainstorm chips and recent analysis stay balanced in dark mode
    Tool: Playwright
    Preconditions: Logged in; a project exists; dark theme active; open /project/test-id/brainstorm or a real project route
    Steps:
      1. Inspect category status cards, recent analysis badges, and the dashed project summary card.
      2. Trigger or view at least one recent analysis item.
      3. Assert badges and bordered cards do not use washed-out light chips against dark backgrounds.
    Expected Result: Information density stays clear without detached pale highlights.
    Evidence: .sisyphus/evidence/task-t9-brainstorm-dark.png

  Scenario: Spec summary and empty/list states stay clean in light mode
    Tool: Playwright
    Preconditions: Light theme active; open the spec route
    Steps:
      1. Inspect the summary card, section cards, and any empty-state card if present.
      2. Assert summary emphasis remains intentional and section cards stay readable.
      3. Check prev/next buttons for consistent surrounding contrast.
    Expected Result: Summary emphasis is strong but not visually jarring in light mode.
    Evidence: .sisyphus/evidence/task-t9-spec-light.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): align brainstorm and spec surfaces`
  - Files: `apps/web/src/app/project/[id]/brainstorm/page.tsx`, `apps/web/src/app/project/[id]/spec/page.tsx`
  - Pre-commit: `bun run --filter @service-god/web typecheck`

- [ ] T10. Planning route previews and metadata chips

  **What to do**:
  - Replace hardcoded light-palette priority chips, page-type chips, and component pills with theme-safe variants.
  - Rework wireframe preview SVG fills or surrounding containers so previews remain legible in dark mode without looking like embedded light screenshots.
  - Keep planning route information density and step-navigation rhythm intact.

  **Must NOT do**:
  - Do not change planning data, route order, or expansion behavior.
  - Do not turn the previews into a new design system exercise.

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`playwright`]
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: helpful but secondary to route-specific cleanup and verification.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T13, T14
  - **Blocked By**: T1, T3

  **References**:
  - `apps/web/src/app/project/[id]/planning/page.tsx:33` - Priority color map with hardcoded light classes.
  - `apps/web/src/app/project/[id]/planning/page.tsx:49` - Component pill palette.
  - `apps/web/src/app/project/[id]/planning/page.tsx:65` - Wireframe preview SVG implementation with many fixed fills.
  - `apps/web/src/app/project/[id]/planning/page.tsx:234` - Page-type chip currently hardcoded blue.
  - `apps/web/src/components/layout/WizardNav.tsx:23` - Wizard navigation that visually neighbors this page.

  **Acceptance Criteria**:
  - [ ] Planning metadata chips remain distinguishable in both themes.
  - [ ] Wireframe previews remain readable and no longer feel like pasted light-mode thumbnails in dark mode.

  **QA Scenarios**:
  ```text
  Scenario: Planning previews stay legible in dark mode
    Tool: Playwright
    Preconditions: Logged in; dark theme active; open planning route
    Steps:
      1. Expand at least one planning page card.
      2. Inspect wireframe preview, priority chip, page-type chip, and component pills.
      3. Assert previews remain readable without glaring light blocks.
    Expected Result: Preview cards feel integrated with dark mode while still communicating structure.
    Evidence: .sisyphus/evidence/task-t10-planning-dark.png

  Scenario: Planning metadata stays clean in light mode
    Tool: Playwright
    Preconditions: Light theme active; planning route open
    Steps:
      1. Inspect collapsed and expanded planning cards.
      2. Verify chips and dividers remain readable.
      3. Assert no chip loses contrast or hierarchy in light mode.
    Expected Result: Planning route stays information-rich but visually calm.
    Evidence: .sisyphus/evidence/task-t10-planning-light.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): fix planning route visual balance`
  - Files: `apps/web/src/app/project/[id]/planning/page.tsx`
  - Pre-commit: `bun run --filter @service-god/web lint`

- [ ] T11. Branding route generated-color and selection states

  **What to do**:
  - Normalize branding route error cards, selected-name buttons, tagline highlight card, and generated palette presentation for both themes.
  - Preserve actual generated brand colors while ensuring the surrounding card chrome, text, and swatch presentation remain readable in dark mode.
  - Keep selected/unselected name cards distinct without relying on light-only fills.

  **Must NOT do**:
  - Do not modify generated branding content or API payloads.
  - Do not alter actual palette hex values produced by AI.

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`playwright`]
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: optional but not essential for this route-local pass.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T14
  - **Blocked By**: T1

  **References**:
  - `apps/web/src/app/project/[id]/branding/page.tsx:147` - Error card styling to normalize.
  - `apps/web/src/app/project/[id]/branding/page.tsx:201` - Selectable brand-name cards with current selected-state styling.
  - `apps/web/src/app/project/[id]/branding/page.tsx:227` - Tagline card using light-only emerald styling.
  - `apps/web/src/app/project/[id]/branding/page.tsx:296` - Generated palette swatch background color application.

  **Acceptance Criteria**:
  - [ ] Generated swatches remain true to generated colors while text and surrounding chrome stay readable.
  - [ ] Selected branding options remain obvious in both themes.
  - [ ] The tagline card feels intentional rather than a bright pasted panel in dark mode.

  **QA Scenarios**:
  ```text
  Scenario: Branding cards feel coherent in dark mode
    Tool: Playwright
    Preconditions: Logged in; branding data present; dark theme active
    Steps:
      1. Open the branding route.
      2. Inspect selected/unselected name cards, tagline card, value badges, and color swatches.
      3. Assert generated swatches remain readable and surrounding cards are theme-safe.
    Expected Result: Route preserves generated brand information without dark-mode clashes.
    Evidence: .sisyphus/evidence/task-t11-branding-dark.png

  Scenario: Branding selection clarity holds in light mode
    Tool: Playwright
    Preconditions: Light theme active; branding route open
    Steps:
      1. Click at least one alternate brand name card.
      2. Inspect selected ring/border/background treatment.
      3. Assert the selected state is obvious but not overpowering.
    Expected Result: Card selection remains clear and polished in light mode.
    Evidence: .sisyphus/evidence/task-t11-branding-light-selection.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): polish branding route states`
  - Files: `apps/web/src/app/project/[id]/branding/page.tsx`
  - Pre-commit: `bun run --filter @service-god/web typecheck`

- [ ] T12. Marketing, pricing, and export route consistency

  **What to do**:
  - Normalize hardcoded highlight cards, error cards, selected export-format rows, rationale panels, and textarea/output surfaces across the last three wizard steps.
  - Preserve emphasis for positioning/pricing/export selection without leaving bright or inverted blocks that feel detached in dark mode.
  - Ensure copy/download actions and final-step cards maintain clear affordance in both themes.

  **Must NOT do**:
  - Do not change generation logic, export formats, or download/copy behavior.
  - Do not change pricing tier content or marketing copy semantics.

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
  - **Skills**: [`playwright`]
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: route grouping is more important than design exploration here.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: T14
  - **Blocked By**: T1, T5

  **References**:
  - `apps/web/src/app/project/[id]/marketing/page.tsx:162` - Error card.
  - `apps/web/src/app/project/[id]/marketing/page.tsx:202` - Positioning card using light emerald highlight.
  - `apps/web/src/app/project/[id]/pricing/page.tsx:140` - Error card.
  - `apps/web/src/app/project/[id]/pricing/page.tsx:193` - Rationale card using `bg-muted` that should be checked against dark mode.
  - `apps/web/src/app/project/[id]/export/page.tsx:188` - Error card.
  - `apps/web/src/app/project/[id]/export/page.tsx:204` - Selected export-format card that currently inverts to foreground/background.

  **Acceptance Criteria**:
  - [ ] Marketing, pricing, and export routes look coherent in both themes.
  - [ ] Selected export-format rows remain obvious without becoming visually harsh.
  - [ ] Output preview and action buttons remain readable and usable in both modes.

  **QA Scenarios**:
  ```text
  Scenario: Final wizard routes stay coherent in dark mode
    Tool: Playwright
    Preconditions: Logged in; dark theme active; marketing/pricing/export routes available
    Steps:
      1. Open marketing, pricing, and export routes in sequence.
      2. Inspect the highlighted strategy/pricing cards and selected export format row.
      3. Assert none of these surfaces appear as detached light slabs in dark mode.
    Expected Result: Final-step emphasis remains strong but theme-safe.
    Evidence: .sisyphus/evidence/task-t12-final-routes-dark.png

  Scenario: Export interactions remain readable in light mode
    Tool: Playwright
    Preconditions: Light theme active; export route open with generated content
    Steps:
      1. Switch between Markdown, JSON, and HTML options.
      2. Click "문서 생성" and inspect the preview/output area.
      3. Assert selected state, preview area, and copy/download buttons remain visually clear.
    Expected Result: Export route stays readable and interaction-ready in light mode.
    Evidence: .sisyphus/evidence/task-t12-export-light.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): align final wizard route surfaces`
  - Files: `apps/web/src/app/project/[id]/marketing/page.tsx`, `apps/web/src/app/project/[id]/pricing/page.tsx`, `apps/web/src/app/project/[id]/export/page.tsx`
  - Pre-commit: `bun run --filter @service-god/web lint && bun run --filter @service-god/web typecheck`

- [ ] T13. Shell and cross-route transition consistency pass

  **What to do**:
  - Review how dashboard and project shells frame page content after the Wave 1/2 fixes land.
  - Ensure sidebar, wizard nav, page paddings, fixed feedback button, and scrolling containers feel visually continuous rather than stitched together from mismatched theme layers.
  - Clean up any remaining shell-level contrast issues that only appear when moving between routes.

  **Must NOT do**:
  - Do not change route structure, scrolling behavior, or shell composition.
  - Do not pull landing page or unrelated public layouts into scope.

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`playwright`]
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: useful but not essential for a polish pass constrained by existing shell structure.

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3
  - **Blocks**: T14, T15
  - **Blocked By**: T1, T2, T3, T4, T10

  **References**:
  - `apps/web/src/app/dashboard/layout.tsx:8` - Dashboard shell.
  - `apps/web/src/app/project/[id]/layout.tsx:12` - Project shell with wizard navigation.
  - `apps/web/src/components/layout/Sidebar.tsx:32` - Shared shell rail.
  - `apps/web/src/components/layout/WizardNav.tsx:23` - Sub-navigation bar sitting directly above project content.
  - `apps/web/src/components/ui/feedback-button.tsx:70` - Fixed floating action that must not look out of place after route/theme changes.

  **Acceptance Criteria**:
  - [ ] Moving between dashboard, settings, and wizard pages feels visually continuous in both themes.
  - [ ] Wizard nav and sidebar no longer fight with page content surfaces.
  - [ ] Fixed feedback button feels intentional in both themes.

  **QA Scenarios**:
  ```text
  Scenario: Route transitions feel continuous in dark mode
    Tool: Playwright
    Preconditions: Logged in; dark theme active
    Steps:
      1. Navigate /dashboard -> /settings -> /project/<id>/brainstorm -> /project/<id>/planning.
      2. Capture a screenshot after each route settles.
      3. Assert shell chrome, nav layers, and page backgrounds feel consistent.
    Expected Result: No route transition introduces a jarring surface reset or detached white panel.
    Evidence: .sisyphus/evidence/task-t13-shell-dark.png

  Scenario: Floating feedback action stays integrated in light mode
    Tool: Playwright
    Preconditions: Logged in; light theme active
    Steps:
      1. Visit /dashboard and /project/<id>/export.
      2. Inspect the fixed feedback button against page content.
      3. Assert the floating action has adequate contrast without overpowering the page.
    Expected Result: The fixed CTA feels like a native part of the shell in light mode.
    Evidence: .sisyphus/evidence/task-t13-shell-light-feedback.png
  ```

  **Commit**: YES
  - Message: `refactor(theme): unify authenticated shell transitions`
  - Files: `apps/web/src/app/dashboard/layout.tsx`, `apps/web/src/app/project/[id]/layout.tsx`, `apps/web/src/components/layout/WizardNav.tsx`, `apps/web/src/components/ui/feedback-button.tsx`
  - Pre-commit: `bun run --filter @service-god/web typecheck`

- [ ] T14. Full scoped visual sweep for auth and authenticated routes

  **What to do**:
  - Perform a final in-scope pass over `/auth`, `/dashboard`, `/settings`, and all wizard steps to catch residual hardcoded classes or visual mismatches left after route-specific edits.
  - Use a targeted search over scoped files for hardcoded light-only classes and patch only genuine remaining issues.
  - Confirm selected, hover, loading, empty, error, and generated-content states are all represented in the final evidence set.

  **Must NOT do**:
  - Do not broaden scope to the landing page.
  - Do not reopen finished tasks by redesigning already acceptable surfaces.

  **Recommended Agent Profile**:
  - **Category**: `deep`
  - **Skills**: [`playwright`]
  - **Skills Evaluated but Omitted**:
    - `frontend-ui-ux`: this is a disciplined sweep, not an open-ended redesign.

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Sequential
  - **Blocks**: T15, F1, F3, F4
  - **Blocked By**: T2, T3, T4, T5, T6, T7, T8, T9, T10, T11, T12, T13

  **References**:
  - `apps/web/src/app/auth/page.tsx:168` - Auth baseline.
  - `apps/web/src/app/dashboard/page.tsx:212` - Dashboard baseline.
  - `apps/web/src/app/settings/page.tsx:195` - Settings baseline.
  - `apps/web/src/app/project/[id]/brainstorm/page.tsx:134` - Wizard baseline start.
  - `apps/web/src/app/project/[id]/export/page.tsx:177` - Wizard baseline end.
  - `apps/web/src/components/ui/dialog.tsx:20` - Shared overlay that must remain consistent throughout the sweep.

  **Acceptance Criteria**:
  - [ ] Scoped search finds no unjustified hardcoded light-only classes in the final touched surfaces.
  - [ ] Evidence exists for every in-scope route in both light and dark modes.
  - [ ] Landing page remains untouched.

  **QA Scenarios**:
  ```text
  Scenario: Dark-mode route sweep passes across all scoped pages
    Tool: Playwright
    Preconditions: Logged in where needed; dark theme active
    Steps:
      1. Visit /auth, /dashboard, /settings, and each wizard route in order.
      2. Capture one settled screenshot per route.
      3. Assert there are no obvious detached light-only panels, chips, or alerts on any route.
    Expected Result: All scoped pages feel like one coherent dark-mode product.
    Evidence: .sisyphus/evidence/task-t14-dark-route-sweep/

  Scenario: Light-mode route sweep passes across all scoped pages
    Tool: Playwright
    Preconditions: Repeat route sweep with light theme active
    Steps:
      1. Revisit the same scoped routes.
      2. Capture one settled screenshot per route.
      3. Assert no route looks muddy, low-contrast, or overcorrected after dark-mode fixes.
    Expected Result: All scoped pages still feel intentional in light mode.
    Evidence: .sisyphus/evidence/task-t14-light-route-sweep/
  ```

  **Commit**: YES
  - Message: `chore(theme): complete scoped light dark sweep`
  - Files: `apps/web/src/app/auth/page.tsx`, `apps/web/src/app/dashboard/page.tsx`, `apps/web/src/app/settings/page.tsx`, `apps/web/src/app/project/[id]/*`, `apps/web/src/components/**/*`
  - Pre-commit: `bun run --filter @service-god/web lint && bun run --filter @service-god/web typecheck`

- [ ] T15. Evidence packaging and implementation handoff cleanup

  **What to do**:
  - Consolidate screenshots and route notes under `.sisyphus/evidence/` so the final verification wave can audit the full scope quickly.
  - Ensure each prior task’s evidence naming matches the plan and remove duplicate or ambiguous captures.
  - Record any intentional exceptions that remain in scope (for example, provider-branded social buttons or generated palette swatches that intentionally keep source colors).

  **Must NOT do**:
  - Do not create new product-facing behavior.
  - Do not use this task to hide unresolved visual issues; fix those in T14 first.

  **Recommended Agent Profile**:
  - **Category**: `writing`
  - **Skills**: `[]`
  - **Skills Evaluated but Omitted**:
    - `playwright`: captures are produced earlier; this task organizes and documents them.

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Sequential
  - **Blocks**: F1, F3, F4
  - **Blocked By**: T13, T14

  **References**:
  - `.sisyphus/plans/theme-light-dark-consistency.md` - Evidence naming and route expectations are defined here.
  - `apps/web/src/app/auth/page.tsx:359` - Provider-branded button surfaces that may remain intentionally branded.
  - `apps/web/src/app/project/[id]/branding/page.tsx:296` - Generated swatches that may remain intentionally source-colored.

  **Acceptance Criteria**:
  - [ ] Every task has at least one named evidence artifact present or explicitly documented as intentionally not applicable.
  - [ ] Any intentional exceptions are documented in a short handoff note for the final reviewers.

  **QA Scenarios**:
  ```text
  Scenario: Evidence set is complete and unambiguous
    Tool: Bash
    Preconditions: All prior route screenshots captured
    Steps:
      1. List files under .sisyphus/evidence.
      2. Match them against task IDs T1-T14.
      3. Confirm each task has the expected screenshot or folder.
    Expected Result: Reviewers can trace each evidence file back to a single task and scenario.
    Evidence: .sisyphus/evidence/task-t15-evidence-index.txt

  Scenario: Intentional exceptions are documented
    Tool: Bash
    Preconditions: Any provider-brand or generated-color exceptions remain after T14
    Steps:
      1. Create a short markdown note naming each intentional exception.
      2. Reference the owning file and rationale.
      3. Verify no unresolved issue is misclassified as intentional.
    Expected Result: Final reviewers can distinguish deliberate exceptions from misses.
    Evidence: .sisyphus/evidence/task-t15-exceptions.md
  ```

  **Commit**: NO
  - Message: `n/a`
  - Files: `.sisyphus/evidence/*`
  - Pre-commit: `n/a`

---

## Final Verification Wave

> 4 review agents run in parallel after all implementation tasks complete.

- [ ] F1. **Plan Compliance Audit** — `oracle`
  Verify every scoped route and shared surface named in this plan. Confirm landing page files remain untouched unless explicitly justified. Check evidence files exist for light and dark scenarios per task.
  Output: `Must Have [N/N] | Must NOT Have [N/N] | Tasks [N/N] | VERDICT`

- [ ] F2. **Code Quality Review** — `unspecified-high`
  Run web lint and typecheck, review changed files for hardcoded light-only classes, ad hoc hex usage in scoped pages, dead styles, and inconsistent semantic token usage.
  Output: `Lint [PASS/FAIL] | Typecheck [PASS/FAIL] | Theme issues [N] | VERDICT`

- [ ] F3. **Real Manual QA** — `unspecified-high`
  Execute all planned auth/product route scenarios in both light and dark modes, including dialogs, fixed feedback button, empty states, errors, and wizard navigation. Save screenshots to `.sisyphus/evidence/final-qa/`.
  Output: `Routes [N/N] | Themes [light+dark] | Edge cases [N tested] | VERDICT`

- [ ] F4. **Scope Fidelity Check** — `deep`
  Compare actual diff against scoped files and guardrails. Reject if landing page or unrelated public surfaces were changed, or if behavioral flows were altered instead of themed.
  Output: `Tasks [N/N compliant] | Scope creep [CLEAN/N issues] | VERDICT`

---

## Commit Strategy

- **Commit 1**: `refactor(theme): normalize shared dark and light surfaces` — T1-T5 after web lint + typecheck
- **Commit 2**: `refactor(theme): align auth and dashboard product pages` — T6-T8 after route QA screenshots
- **Commit 3**: `refactor(theme): polish wizard route theme consistency` — T9-T12 after wizard QA screenshots
- **Commit 4**: `chore(theme): finalize scoped consistency sweep` — T13-T15 after final scoped QA evidence

---

## Success Criteria

### Verification Commands
```bash
bun run --filter @service-god/web lint
bun run --filter @service-god/web typecheck
```

### Final Checklist
- [ ] All scoped routes render coherently in light mode
- [ ] All scoped routes render coherently in dark mode
- [ ] Shared overlays, cards, chips, alerts, and navigation surfaces use theme-safe styling
- [ ] No detached white/light-only panels remain in scoped dark-mode screens unless intentionally provider-branded
- [ ] Landing page remains out of scope and unchanged
