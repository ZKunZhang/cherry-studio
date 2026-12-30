# Regression verification for #22185

Baseline `979fc301ef5ee50b282ff75acfb4528349ac254d`  
Candidate `952d7176095041580ac47c5761b0d44f038c9f40`  
macOS arm64, Node 26.15.1, pnpm 12.6.0. Local focused checks.

## Reproduction and result

Replay the HTTP 400 message ‘At most 10 image(s) may be provided in one prompt’ from the linked discussion. Compare the heading, provider detail and settings action with an ordinary bad request.

Before — A provider rejection stating the maximum number of images per prompt showed a generic HTTP 400 heading with a link to provider settings.

After — The error card suggests reducing images in the message or history, or starting a new conversation. The provider’s original limit remains visible.

525 renderer tests passed, including generic streamed HTTP 400 errors and permission controls. Seven new regression cases failed on the baseline. Localization checks passed across all 18 catalogs.

## Replay

Run these focused tests on the candidate. To repeat the baseline failure, keep the regression tests and restore only the changed production source from the baseline in a disposable checkout.

```sh
pnpm test:renderer src/renderer/utils/__tests__/errorClassifier.test.ts src/renderer/components/chat/messages/blocks/__tests__/ErrorBlock.test.tsx src/renderer/components/chat/messages/blocks/__tests__/ErrorBlock.providerName.test.tsx
pnpm i18n:check
pnpm typecheck:web
pnpm change:scope --base 979fc301ef
pnpm docs:affected --base 979fc301ef
```

Reviewed the affected documentation and changed files. Formatting and scoped lint passed.

## Coverage

The English and Chinese screenshots replay a reported response in the real ErrorBlock with isolated host services. No live provider request or full Electron run.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
