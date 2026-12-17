# Regression #27944

Baseline `79a49a32c1454f83fed2c7a31025d4b7bcc2383a` → tested head `19ce181d2e8968f2ed05bdf96bffca333d8a1ec8` on macOS arm64.

Send a custom header containing U+9519 at index 7 through the DeepSeek SDK. Both generation paths reject before transport. A Latin-1 header and Chinese conversation text succeed with an injected response. The renderer tests check the English and Chinese headings.

**Before** — A provider request rejected by Headers could surface only a generic error and a ByteString conversion message.

**After** — Chat now explains which characters are invalid in request headers and suggests checking the provider API key and custom headers.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chrome captures show the en-US ErrorBlock test DOM with simple harness styling. The initial failing SDK test used the OpenAI-compatible adapter and the final tests use the native DeepSeek adapter. No live provider or packaged Windows run. The origin of the reporter’s invalid value remains unknown. No full Electron session was run.

## Checks

268 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm test:main src/main/ai/runtime/aiSdk/params/features/__tests__/providerErrorBoundary.test.ts src/main/ai/runtime/aiSdk/params/features/__tests__/contextOverflowRecovery.test.ts src/main/ai/runtime/aiSdk/retry/__tests__/createRetryableWrap.test.ts src/main/ai/utils/__tests__/serializeError.test.ts
pnpm test:renderer src/renderer/components/chat/messages/blocks/__tests__/ErrorBlock.test.tsx
pnpm typecheck:node
pnpm typecheck:web
pnpm i18n:check
```
