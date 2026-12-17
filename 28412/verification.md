# Regression #28412

Baseline `28ebd7981d34d9b7ea1bd9163d9a44940ec745f5` → tested head `82d452b88c3b9dfbdd571addd1d73b806e897f93` on macOS arm64.

Open an IELTS template with a long prompt and no description. Check the localized button text, copy the entire prompt, and verify feedback. Also check the card tooltip, whitespace-only descriptions, and the original description when one exists.

**Before** — A template with only instructions offered Copy description even though it copied the full prompt.

**After** — Marketplace agent cards and details show Copy instructions when there is no description.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chrome shows the English dialog DOM captured from the component tests using a synthetic prompt and harness styling. English and Chinese tests read the test clipboard. No full Electron session was run.

## Checks

27 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/marketplace/__tests__/MarketplaceTemplateCopy.test.tsx src/renderer/pages/marketplace/__tests__/MarketplaceTemplates.test.tsx src/renderer/pages/marketplace/__tests__/marketplaceTemplateCatalog.test.ts
pnpm exec vitest run --project renderer src/renderer/pages/marketplace/__tests__/MarketplacePage.test.tsx src/renderer/hooks/__tests__/useTemporaryValue.test.ts
pnpm typecheck:web
pnpm i18n:check
```
