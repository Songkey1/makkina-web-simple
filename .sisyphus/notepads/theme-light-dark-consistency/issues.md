# Issues

- 2026-03-22: `visual-engineering` delegation failed before execution with `Model not found: google/gemini-3.1-pro`; tasks need fallback category while preserving same scope.
- 2026-03-22: Playwright MCP browser launch is currently failing with Chrome WebSocket handshake/timeouts, so hands-on UI QA may require fallback verification until the browser tool recovers.
- 2026-03-22: After cache/profile reset and MCP process restart, `skill_mcp` Playwright commands (`browser_navigate`, `browser_snapshot`) still time out, while regular Playwright test runner works. Treat as MCP integration failure, not project/browser binary failure.
- 2026-03-22: `wizard-flow.spec.ts` currently creates a project successfully but remains on `/dashboard` instead of navigating to `/project/test-id/brainstorm`; this appears to be a pre-existing dashboard routing issue, so it is not a reliable regression signal for dialog styling changes.
- 2026-03-22: Focused dashboard smoke is also blocked by auth submission/mocking instability: after filling credentials, the page remained on `/auth?email=...&password=...` instead of reaching `/dashboard`, so dashboard visual QA cannot currently rely on the lightweight mocked-login path.
