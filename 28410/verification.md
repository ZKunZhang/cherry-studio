# Regression #28410

Baseline `28ebd7981d34d9b7ea1bd9163d9a44940ec745f5` → tested head `5388232a1b6407e9d522d5a1de692c40e34e99ae` on macOS arm64.

Start with chat on Auto Router. Adopt it for translation only, pause the name lookup, then switch translation away. The withdrawn case records zero model notices and the retained case records one. Both keep the activation message.

**Before** — When chat already used the target model, reverting a translation-only switch could still produce a model notice.

**After** — The switch notification is suppressed if all defaults changed by this activation have since been replaced.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chrome screenshots replay the recorded model notice calls through ToastViewport. The hook tests use mocked IPC and model lookup. The captions show the test inputs and event count. The main helper and IPC handler also have focused coverage. No full Electron session was run.

## Checks

25 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/windows/main/hooks/__tests__/useCherryCloudSubscriptionReminder.test.tsx --project main src/main/services/cherryCloud/__tests__/defaultModelAdoption.test.ts src/main/ipc/handlers/__tests__/cherryCloud.test.ts --reporter verbose
pnpm typecheck:node
pnpm typecheck:web
```
