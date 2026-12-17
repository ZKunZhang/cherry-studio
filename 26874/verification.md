# Regression #26874

Baseline `79a49a32c1454f83fed2c7a31025d4b7bcc2383a` → tested head `1bb20a4113df12a008a3cb8989fee132f1b0d4b5` on macOS arm64.

Run the original lightweight /api/show test alone. It fails reading value from an undefined credential result, although the full file passes. The four isolated Ollama cases now pass, including the API key override and error path. The total includes 212 service tests and 37 settings tests.

**Before** — The Ollama health check test failed in isolation because a different suite initialized its credential resolver.

**After** — The Ollama probe tests supply their own credentials and cover both enabled and disabled providers.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The captures show selected Vitest output from isolated probe runs. Fetch is mocked. The reported silent failure was not reproduced and this test-only change leaves production behavior unchanged. No live Ollama instance was used. No full Electron session was run.

## Checks

249 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/settings/ProviderSettings/hooks/providerSetting/__tests__/useProviderConnectionCheck.test.tsx src/renderer/pages/settings/ProviderSettings/ConnectionSettings/__tests__/ProviderApiSetupDialog.test.tsx
pnpm exec vitest run --project main src/main/ai/__tests__/AiService.test.ts -t Ollama
pnpm exec vitest run --project main src/main/ai/__tests__/AiService.test.ts
pnpm typecheck:node
```
