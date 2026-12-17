# Regression #28216

Baseline `dd2e67ddd6b86d951c8a61f85ce827476a68f7c6` → tested head `0ce9058c16aa7674f41d215b4d28782ff944fec8` on macOS arm64.

Clear the saved Anthropic URL on a custom provider with an OpenAI default. Save, reopen and restore a URL. Verify the empty row cannot be promoted, the default host is shown as a placeholder and a restored URL can be selected and saved. Check that configured IAM endpoints without an explicit host remain selectable.

**Before** — A saved secondary chat endpoint could still be selected as default after its URL was cleared, but saving then failed validation.

**After** — Cleared secondary chat endpoints no longer offer Set as default for URL-based providers. Saved custom endpoints show the fallback host.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chrome displays captured drawer row DOM with English catalog strings and fixture styles. The component test reopens with the captured update payload. Provider mutation is mocked and no Windows SQLite reload was run. No full Electron session was run.

## Checks

55 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run src/renderer/pages/settings/ProviderSettings/ConnectionSettings/__tests__/ProviderCustomHeaderDrawer.test.tsx src/renderer/pages/settings/ProviderSettings/ConnectionSettings/__tests__/ProviderCustomHeaderDrawer.helpers.test.ts src/renderer/pages/settings/ProviderSettings/ConnectionSettings/__tests__/ApiHost.test.tsx src/renderer/pages/settings/ProviderSettings/utils/__tests__/providerImageEndpoints.test.ts src/shared/utils/__tests__/providerTopology.test.ts src/main/ai/utils/__tests__/provider.test.ts
pnpm typecheck:web
```
