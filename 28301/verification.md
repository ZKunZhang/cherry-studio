# Regression #28301

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `8bf4405e5d0bc9625020fe830b4d62096f33916d` on macOS arm64.

Keep a version 8 resource open, close its observation, then refresh the resource catalog with version 9 at the same URI. Confirm automatic refresh and subsequent updates. Check unsupported subscriptions and late reads as well.

**Before** — An expanded MCP preview kept showing the previous body after restart and stopped receiving updates.

**After** — Expanded MCP resource previews refresh and resume live updates after a server restart.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium renders the tested preview DOM with simulated IPC. No external MCP server was used. No full Electron session was run.

## Checks

21 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/extensions/mcp/__tests__/McpResourcePreview.test.tsx src/renderer/pages/extensions/mcp/__tests__/McpSettings.test.tsx
pnpm typecheck:web
```
