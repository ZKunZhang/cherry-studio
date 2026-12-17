# Regression #28267

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `1b8c8f48616902f49fb56dad4f3866e91c5f5e1b` on macOS arm64.

Return an HTTP 400 with an SSE frame containing invalid_parameter, Invalid parameter: timeout and a previousAttempt moderation code, followed by DONE. Compare the diagnosis with a control without that previous attempt. Current moderation errors still display content guidance.

**Before** — A moderation code from a previous attempt could make an HTTP 400 parameter error mentioning timeout appear as a network failure.

**After** — Chat keeps parameter error guidance when a previous attempt was blocked by moderation.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium displays text captured from ErrorBlock with a simulated HTTP response and real English strings. No full Electron session was run.

## Checks

742 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run src/shared/ai/__tests__/providerError.test.ts src/renderer/components/chat/messages/blocks/__tests__/ErrorBlock.test.tsx src/main/ai/utils/__tests__/serializeError.test.ts src/shared/utils/__tests__/errorCategory.test.ts src/shared/ai/__tests__/executionFailure.test.ts
pnpm typecheck:web
pnpm typecheck:node
```
