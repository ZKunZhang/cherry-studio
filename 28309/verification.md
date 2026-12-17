# Regression #28309

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `ea4082ceb9c306a6ccb38d48d0829bc1a1bca2e5` on macOS arm64.

Give two MCP servers a missing_lookup tool with unresolved schema references. Check that the warning distinguishes the two servers, ordinary names remain intact and a valid MCP tool retains its transport ID.

**Before** — Gemini schema warnings identified skipped MCP tools by hashed transport aliases.

**After** — Gemini warnings identify skipped MCP tools by server and original tool name.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium shows the captured notification payload. The Google SDK request was intercepted locally. No live Gemini API call was made. No full Electron session was run.

## Checks

485 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project main src/main/ai/runtime/aiSdk/params/features/__tests__/toolSchemaCompatibility.test.ts src/main/ai/runtime/aiSdk/params/__tests__/buildAgentParams.test.ts src/main/ai/tools/adapters/aiSdk/mcp/__tests__/mcpTools.metadata.test.ts
pnpm typecheck:node
```
