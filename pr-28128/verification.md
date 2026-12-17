# PR #28128 review follow-up

Reviewed revision `d501ed2f8f54047912ea5925beae0bd7b4fffc6d`. Tested revision `dbe8ab54060fb1902bdd2d10b1107638345866c2`.

The regression uses two controlled sets of offer prices. It no longer pins a changing generated catalog. Each offer retains its input, output and cache-read prices while the omitted cache-write rate stays unknown.

Negative control on the candidate: temporarily restoring the ordinary price merge made both cases inherit the base rate of 2 instead of null. Both passed after restoring the service. This revision only changes the test. It does not query a live pricing endpoint.

| Negative control | Verified head |
| --- | --- |
| ![Failures](./before.png) | ![Passing checks](./after.png) |

Selected Vitest output, displayed in Chrome. The earlier product captures in the PR describe the original issue.

## Verification

404 focused tests passed on the tested revision.

```sh
pnpm exec vitest run --reporter=verbose --maxWorkers=2 src/main/data/services/__tests__/ProviderRegistryService.test.ts src/main/data/services/__tests__/modelMerger.test.ts src/main/data/services/__tests__/ModelService.test.ts src/renderer/pages/settings/ProviderSettings/BillingSettings/__tests__/ProviderBillingDrawer.test.tsx src/shared/utils/__tests__/providerBillingDefaults.test.ts src/shared/utils/__tests__/usagePricing.test.ts src/main/ai/provider/__tests__/kimiK31.test.ts src/main/ai/__tests__/providerBilling.integration.test.ts
pnpm typecheck:node
pnpm docs:check
```
