# Regression #28402

Baseline `79a49a32c1454f83fed2c7a31025d4b7bcc2383a` → tested head `5cbdac86d98698191330c6e5a6cd6cc89aa0b520` on macOS arm64.

Capture POST /v1/chat/completions with the real OpenRouter SDK and a local HTTP server. Check both option builders with none, high, xhigh and default. Verify that an explicit custom effort and exclude flag win. Three regression cases failed on the original code.

**Before** — Requests from a custom provider using the OpenRouter adapter could leak a generated reasoningEffort field at the top level.

**After** — Custom OpenRouter requests now send the selected reasoning effort under reasoning.effort and preserve explicit custom overrides.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

This addresses problem 2 of #28402 only. History replay without reasoning_details and Pi thinking-level selection remain separate questions. The captures show test results with a local SSE fixture. No remote inference or cache behavior was measured. No full Electron session was run.

## Checks

430 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project main src/main/ai/provider/__tests__/openrouterReasoning.test.ts src/main/ai/utils/__tests__/options.test.ts src/main/features/apiGateway/adapters/__tests__/providerOptionsMapper.test.ts src/main/ai/runtime/aiSdk/params/__tests__/buildAgentParams.test.ts src/main/features/apiGateway/adapters/__tests__/OpenAiMessageConverter.test.ts
pnpm typecheck:node
```
