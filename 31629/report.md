# Regression verification for #31590

Baseline `decbb03edf88039d0dc889086cbfac0f485e8a77` with the focused regression test applied. Candidate `5031904c92d552673bc61a495994a33a342bee99`. macOS arm64, Node 26.15.1, pnpm 12.6.0.

Three assertions failed with the old mapping. All 1,428 tests across four gateway suites passed after correction. The real Claude Agent SDK stopped adding the authentication prefix for both reported responses.

## Replay

Run `pnpm test:main src/main/features/apiGateway/__tests__/errors.http.test.ts src/main/features/apiGateway/__tests__/proxyStream.parse.test.ts src/main/features/apiGateway/__tests__/proxyStream.stream.test.ts src/main/features/apiGateway/__tests__/objectStream.startup.test.ts`. In the HTTP suite, the OpenAI-compatible SDK receives the provider fixture and the gateway emits HTTP, stream and object errors. Restoring the original fallback reproduced all three failures. Scoped Oxlint, Oxfmt, diff, docs:affected and check --plan completed. After building missing workspace packages, pnpm typecheck:node and the four suites together passed.

## Evidence

Return HTTP 403 with an untyped model-unavailable message, then with AMD denied access to this model. Feed the gateway error envelope to a loopback /v1/messages endpoint and consume it with the Claude Agent SDK. The captures show the SDK result and gateway error type from that probe. Explicit permission_error remained unchanged.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

## Scope

Provider responses were served over loopback. The SDK replay exercised error handling without a live account or a model generation. The diagnostics dispatcher was already corrected upstream in #31551.
