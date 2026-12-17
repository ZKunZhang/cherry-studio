# Regression #27938

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `b60217f61037b69175151181ed095b95dcbcb70f` on macOS arm64.

Open a 59,843-character result and scroll to the end. The first page holds 50,000 characters. Next reveals the remaining 9,843 including END_OF_RESULT. Check Previous, deferred text, structured results and an emoji crossing the page boundary.

**Before** — WebSearch history discarded the tail of long text results from the expanded card.

**After** — Long WebSearch results now offer Next and Previous controls to read the full saved text.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium renders captured component DOM with fixture styles. Deferred reads use simulated IPC. No full Electron session was run.

## Checks

58 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/components/chat/messages/tools/webSearch/__tests__/MessageWebSearch.test.tsx src/renderer/components/chat/messages/tools/frame/__tests__/ToolPartRenderer.test.tsx
pnpm typecheck:web
```
