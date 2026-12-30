# Regression verification for #31126

Baseline `979fc301ef5ee50b282ff75acfb4528349ac254d`  
Candidate `a2f346c7763710aa0b8148e94b3708eac3a594b7`  
macOS arm64, Node 26.15.1, pnpm 12.6.0. Local focused checks.

## Reproduction and result

Replay the reported HTTP 400 invalid_request_error for kimi-k3.1-pro-cloud with 模型不存在 in the message. Check the heading, underlying detail and settings action in Chinese and English.

Before — A Chinese 模型不存在 rejection produced a generic HTTP 400 heading and an unknown application failure.

After — The error card identifies an unavailable model, preserves the provider detail and links to provider settings. Native diagnostics classify the rejection as a provider model error.

All 1,124 focused tests passed. Six regression cases failed on the baseline and all eleven targeted cases passed after the fix. Authentication, server and unrelated field errors kept their diagnoses.

## Replay

Run these focused tests on the candidate. To repeat the baseline failure, keep the regression tests and restore only the changed production source from the baseline in a disposable checkout.

```sh
node node_modules/vitest/vitest.mjs run --project shared src/shared/utils/__tests__/errorCategory.test.ts src/shared/utils/__tests__/errorCategoryServiceTier.test.ts src/shared/ai/__tests__/executionFailure.test.ts
node node_modules/vitest/vitest.mjs run --project main src/main/ai/agentSession/__tests__/nativeSubmission.test.ts src/main/ai/runtime/aiSdk/__tests__/failureFacts.test.ts
node node_modules/vitest/vitest.mjs run --project renderer src/renderer/components/chat/messages/blocks/__tests__/ErrorBlock.test.tsx src/renderer/utils/__tests__/errorClassifier.test.ts
pnpm change:scope --base 979fc301ef
pnpm docs:affected --base 979fc301ef
```

Reviewed the affected documentation and changed files. Formatting and scoped lint passed.

## Coverage

Playwright rendered the real ErrorBlock in isolation with host services substituted. No live provider or full Electron run.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
