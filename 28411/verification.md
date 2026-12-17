# Regression #28411

Baseline `28ebd7981d34d9b7ea1bd9163d9a44940ec745f5` → tested head `1749d365c32ca70dd93fdfea40fdbef2a27abcc9` on macOS arm64.

Pause adoption or model lookup, deliver a signed-out receipt and resolve the pending work. Neither case emits the late model notice. The suite also covers a delayed activation fallback and refreshing within one account.

**Before** — An account could sign out while a model lookup was pending and still see the previous session’s switch notice.

**After** — Pending subscription notifications are discarded when their account session ends.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chrome screenshots replay the recorded model notice calls through ToastViewport. The hook tests use mocked IPC and model lookup. The captions show the test inputs and event count. No full Electron session was run.

## Checks

25 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/windows/main/hooks/__tests__/useCherryCloudSubscriptionReminder.test.tsx src/renderer/hooks/__tests__/useCherryCloudReceipt.test.ts src/renderer/hooks/__tests__/useCherryAccountSession.test.ts --reporter=verbose
pnpm typecheck:web
```
