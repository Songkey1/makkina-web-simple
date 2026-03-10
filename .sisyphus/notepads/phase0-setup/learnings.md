# Phase 0 Setup - Learnings

## Vitest Workspace Configuration Issue

### Problem
Root `vitest.config.ts` used `defineWorkspace()` which is incompatible with `bun x vitest run`. This caused:
```
error: config must export or return an object.
```

### Solution
Updated `scripts/run-test.mjs` to:
1. Detect workspaces with test files by scanning `src/` directories
2. Extract package names from `package.json` (not directory paths)
3. Run `bun run --filter <package-name> test` for each workspace with tests

### Key Learnings
- **Bun workspace filter uses package names**, not directory paths (e.g., `@service-god/agents`, not `packages/agents`)
- **`defineWorkspace()` doesn't work with `bun x vitest run`** — must use per-workspace test scripts
- **Recursive file detection**: Use `readdirSync(dirPath, { recursive: true })` to find test files in nested directories like `src/agents/__tests__/`
- **Async spawn handling**: Use `Promise` wrapper to wait for child process exit before moving to next workspace

### Files Changed
- `scripts/run-test.mjs` — Complete rewrite to auto-detect and run tests per workspace

### Verification
✅ `bun run test` exits with code 0
✅ All 6 tests in `packages/agents` pass
✅ TypeScript typecheck passes
✅ No linting errors
