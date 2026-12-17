# Regression #28300

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `be30e6234804adfbc1078a3c3f5e90c97db849b1` on macOS arm64.

Load the catalog, start a refresh, then transition through connecting to error. Resolve the old request and reopen the tab. Retry with a fresh catalog. Tests cover both prompts and resources.

**Before** — The Prompts tab presented stale entries as available after an MCP server restart failed.

**After** — MCP settings clear stale prompts and resources after a failed restart and reload them on recovery.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium renders the component test DOM with simulated IPC, runtime status and neutral styles. No live MCP connection was used. No full Electron session was run.

## Checks

26 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/extensions/mcp/__tests__/McpSettings.test.tsx src/renderer/pages/extensions/mcp/__tests__/McpInstructions.test.tsx src/renderer/pages/extensions/mcp/__tests__/McpSkill.test.tsx
pnpm typecheck:web
```
