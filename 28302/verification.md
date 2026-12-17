# Regression #28302

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `2ee6086acd10dda594f2f5eb1870af881a23a0b4` on macOS arm64.

Refresh an existing catalog after restart with a successful resource list and failed template request. Check initial load, activation, resource failure and out-of-order responses.

**Before** — A template query failure cleared successfully fetched MCP resources.

**After** — MCP resources remain visible when the server fails to list resource templates.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium shows the resource test DOM with simulated IPC and runtime state. Separate wire tests exercise the protocol handler. No live restart was performed. No full Electron session was run.

## Checks

42 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/extensions/mcp/__tests__/McpSettings.test.tsx
pnpm exec vitest run --project main src/main/ai/mcp/connections/__tests__/McpCatalogWire.test.ts
pnpm typecheck:web
```
