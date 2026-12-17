# Regression #27988

Baseline `79a49a32c1454f83fed2c7a31025d4b7bcc2383a` → tested head `8aac50f9411b7cffa214a63b6c8c037cddfa34c2` on macOS arm64.

Use a Previous error: Pi gateway refusal followed by Current failure: and a Codex login prompt or a key error. Check direct API errors and retry wrappers. Reverse the order of fault types and verify that current parameter errors, connection resets and relayed downstream errors keep HTTP 400 guidance.

**Before** — A previous Pi routing refusal could hide the current API key or Codex sign-in error in a labelled HTTP 400 diagnostic.

**After** — Chat directs users to the current provider when a previous Pi refusal precedes an explicitly labelled sign-in or API key failure.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chrome displays the actual ErrorBlock component output with simplified styling. The diagnostic fixtures follow the issue descriptions. Exact upstream logs and a live account were unavailable. No full Electron session was run.

## Checks

482 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/utils/__tests__/errorClassifier.test.ts src/renderer/components/chat/messages/blocks/__tests__/ErrorBlock.test.tsx src/renderer/utils/message/__tests__/providerQuotaError.test.ts src/renderer/pages/settings/ProviderSettings/utils/__tests__/providerModelSetup.test.ts src/renderer/utils/__tests__/errorDiagnosis.test.ts
pnpm typecheck:web
```
