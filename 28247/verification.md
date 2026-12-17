# Regression #28247

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `2fa79b2a902b541a423e35fc5cc24364ddac90b5` on macOS arm64.

Reject chat translation with the model configuration error in English and Simplified Chinese. Check both notifications and an unrelated error.

**Before** — A disabled model surfaced the raw translate.error.not_configured key in chat.

**After** — Chat displays a localized error when the translation model is unavailable.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium shows captured toast arguments using real catalogs. The translation request was simulated. No full Electron session was run.

## Checks

40 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/home/messages/__tests__/homeMessageListAdapter.test.tsx src/renderer/utils/translate/__tests__/translateText.test.ts
pnpm typecheck:web
```
