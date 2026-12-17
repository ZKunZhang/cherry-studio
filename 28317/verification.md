# Regression #28317

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `ddc2d3466d1fa349c006ba3c99d584a5b4b5b6d1` on macOS arm64.

Render a denied Pi write to qa-permission.txt and a long denied shell command ending in npm install -g --help. Confirm the filename is plain text, the file body is absent and the denial reason remains. Check the command preview title for the full command. Both targets were missing on the baseline.

**Before** — Denied Write and Bash rows only showed the tool name and decision.

**After** — Denied Write and Bash calls show the requested filename or command preview in chat history.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chrome rendered captured component DOM with Tailwind utilities and fixture styles at 390 and 950 pixels. The captions show the preview title attribute. No live Pi session or full MP-51 or MP-153 run was performed. No full Electron session was run.

## Checks

100 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/components/chat/messages/tools/frame/__tests__/ToolPartRenderer.test.tsx src/renderer/components/chat/messages/tools/model/__tests__/projectToolCall.test.ts src/renderer/components/chat/messages/tools/registry/__tests__/resolveToolRoute.test.ts src/renderer/components/chat/messages/tools/agent/__tests__/AgentExecutionTimeline.test.tsx
pnpm typecheck:web
```
