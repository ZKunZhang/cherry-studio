# Regression #28246

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `57b7ae80647413d460b8110cd73242e40f1c3d84` on macOS arm64.

Start with a translated reply and reject the retry before output or after one chunk. Inspect the final saved parts. Also check Stop and successful replacement.

**Before** — A rejected retry removed the previous translation from the saved message.

**After** — Chat keeps the previous translation when retranslation fails.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium shows captured ChatWrite arguments. Translation and writes were simulated. No SQLite reload or live provider was exercised. No full Electron session was run.

## Checks

145 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/home/messages/__tests__/homeMessageListAdapter.test.tsx src/renderer/utils/translate/__tests__/translateText.test.ts src/renderer/components/chat/messages/blocks/__tests__/MessageTranslate.test.tsx src/renderer/components/chat/messages/frame/__tests__/messageMenuBarActions.test.tsx
pnpm exec vitest run --project renderer src/renderer/pages/home/hooks/__tests__/useChatWriteActions.test.tsx
pnpm typecheck:web
pnpm docs:check
```
