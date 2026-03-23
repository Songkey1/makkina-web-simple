# Decisions

- 2026-03-22: Kept the existing semantic architecture (`next-themes` class toggle + CSS variables + Tailwind `hsl(var(--token))` mapping) and changed only dark surface token values in `apps/web/src/app/globals.css`; no `apps/web/tailwind.config.ts` mapping changes were required.
- 2026-03-22: Standardized dark adjacent surfaces by aligning `--secondary`, `--muted`, and `--sidebar-accent`, and aligning `--border`, `--input`, and `--sidebar-border` to a subtler contrast band for cohesive panel containment.
- 2026-03-22: `visual-engineering` delegation fallback was required due model availability constraints, so token cleanup proceeded under the fallback category to unblock Wave 1 dependencies.
- 2026-03-22: Dialog primitives should tint overlays from `bg-background` and render panels on semi-opaque `bg-card` with softer close-button affordances, rather than relying on a universal black scrim and plain `bg-background` content.
- 2026-03-22: Feedback dialog confirmations/errors should use the same bordered-surface language as the rest of the app, so transient states do not look like floating light patches in dark mode.
- 2026-03-22: Authenticated shell controls should prefer `sidebar-foreground` plus token-backed accent fills/borders for active and hover states; explicit white text is only justified for truly branded buttons, not navigation chrome.
- 2026-03-22: Logo contrast handling should be solved at the logo component level with a thin edge highlight and restrained shadow, so auth and sidebar consumers stay unchanged.
- 2026-03-22: Global, project, and in-flow agent error states should share one pattern: regular card surface outside, destructive tint only for icon and message panel, with action buttons left on standard button variants.
- 2026-03-22: The auth surface keeps provider-specific social button colors, but the surrounding card, tab strip, separator, checkbox row, and inline error state all move onto the same token-backed surface language.
- 2026-03-22: Dashboard status badges use semantic token families rather than bespoke per-status pastels; this preserves differentiation without creating bright chips in dark mode.
- 2026-03-22: Settings cards should all use the same softened card shell, while form feedback and selected theme states reuse the shared semantic panel language instead of raw emerald/destructive text alone.
