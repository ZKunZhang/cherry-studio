# Regression verification for #31113

Baseline `979fc301ef5ee50b282ff75acfb4528349ac254d`  
Candidate `4f611e8bc4ecb80213a1305bb77052ae8c03ade8`  
macOS arm64, Node 26.15.1, pnpm 12.6.0. Local focused checks.

## Reproduction and result

Replay an HTTP 413 rate_limit_exceeded response for 15,112 requested tokens against 8,000 TPM with a Groq billing link. Compare the heading with and without the URL and check genuine balance errors.

Before — Groq token-limit errors sent users to recharge because the upgrade URL contained billing.

After — An explicit rate limit with a billing link receives rate-limit guidance and retains the provider’s advice to reduce the message size.

All 1,124 focused tests passed. Six classification and UI cases plus a native serialization case failed before the fix. All eight reported token counts now select rate_limit in the fixture replay.

## Replay

Run these focused tests on the candidate. To repeat the baseline failure, keep the regression tests and restore only the changed production source from the baseline in a disposable checkout.

```sh
pnpm exec vitest run --project shared --project renderer src/shared/utils/__tests__/errorCategory.test.ts src/shared/utils/__tests__/errorCategoryServiceTier.test.ts src/renderer/components/chat/messages/blocks/__tests__/ErrorBlock.test.tsx src/renderer/utils/__tests__/errorClassifier.test.ts src/renderer/utils/__tests__/errorDiagnosis.test.ts
pnpm exec vitest run --project main src/main/ai/agentSession/__tests__/nativeSubmission.test.ts
pnpm change:scope --base 979fc301ef
pnpm docs:affected --base 979fc301ef
```

Reviewed the affected documentation and changed files. Formatting and scoped lint passed.

## Coverage

Fixtures reconstruct the reported response semantics. Playwright rendered the production ErrorBlock in isolation. No live Groq or full Electron run. Generic rate-limit advice and main-process reporting policy are unchanged.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
