# Regression #28409

Baseline `28ebd7981d34d9b7ea1bd9163d9a44940ec745f5` → tested head `d6e6f90924726c7990f21ac9069445428fa07ce8` on macOS arm64.

Use U+200B as the name for a model with ID auto. Verify English and Chinese fallback text, plus a visible name containing joiners and a joined emoji.

**Before** — A zero-width space passed the blank-name check, leaving the switch notice without a visible model.

**After** — Model switch notifications use the model ID when the display name contains only invisible characters.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chrome screenshots replay the recorded model notice calls through ToastViewport. The hook tests use mocked IPC and model lookup. The captions show the test inputs and event count. No full Electron session was run.

## Checks

25 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/windows/main/hooks/__tests__/useCherryCloudSubscriptionReminder.test.tsx src/renderer/hooks/__tests__/useCherryCloudReceipt.test.ts --reporter=verbose
pnpm typecheck:web
```
