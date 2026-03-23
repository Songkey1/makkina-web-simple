# Learnings

- 2026-03-22: Dark-mode detached-surface feeling was driven more by elevated neutral tokens (`--muted`, `--border`, `--input`, `--sidebar-accent`, `--sidebar-border`) than by component styles; retuning shared tokens in `apps/web/src/app/globals.css` corrected multiple `/auth` and product surfaces without touching route/component code.
- 2026-03-22: Keeping `--card`/`--popover` only moderately above `--background` preserves depth while avoiding light-panel contrast artifacts in dark mode.
- 2026-03-22: `visual-engineering` delegation fallback was needed because of model availability issues (`Model not found`), so this pass used the fallback execution category while preserving the same token-only scope.
- 2026-03-22: Playwright core itself is healthy in this repo when executed from `apps/web` (`bun run --filter @service-god/web test:e2e -- --list` and single-test run both pass), so browser automation failures are isolated to the MCP Playwright bridge layer.
- 2026-03-22: `PLAYWRIGHT_BASE_URL=http://localhost:3000` avoids `webServer` orchestration ambiguity and is the most reliable local QA path while MCP is unstable.
- 2026-03-22: Dialog overlays look less detached when the scrim uses `bg-background` tint + blur/brightness instead of a hard `bg-black/80`; pairing that with a slightly translucent `bg-card` panel preserves depth in both themes.
- 2026-03-22: Feedback modal states read more consistently when success and error messaging use bordered semantic panels instead of bare text or low-contrast muted fills.
- 2026-03-22: Sidebar interactions stay more balanced across themes when active/hover states use `sidebar-foreground` on token-backed accent surfaces instead of forcing `text-white`.
- 2026-03-22: The Makinna lettermark stays readable in both auth cards and dark sidebars with a very light edge highlight plus subtle depth shadow; that integrates the mark without redesigning the gradient badge.
- 2026-03-22: Error cards feel more consistent in dark mode when the destructive state lives inside a normal card shell and only the icon/message panel use `destructive` tinting; full-page rose backgrounds were the main source of white/pink glare.
- 2026-03-22: Auth tabs and inline validation feel more cohesive when the segmented control sits on a muted shell and the active tab uses `bg-card` + subtle border instead of a flat bright chip; provider brand buttons can stay unchanged if the surrounding card chrome is balanced.
- 2026-03-22: Dashboard status chips can stay readable in both themes by mapping workflow states onto semantic tokens (`secondary`, `primary`, `accent`, `card`) instead of pastel light-mode palettes.
- 2026-03-22: Settings pages become much calmer in dark mode when success/error messages use the same bordered semantic panel pattern as auth and error states, and when selected theme pills read as filled surfaces rather than thin outlined chips.
