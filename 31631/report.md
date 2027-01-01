# Regression verification for #31566

Baseline `decbb03edf88039d0dc889086cbfac0f485e8a77` with the focused regression test applied. Candidate `773585f4e3e238a7c70b08c4f4f5fa759f6b6ac7`. macOS arm64, Node 26.15.1, pnpm 12.6.0.

On the baseline, the initial delivery and reconnect each emitted a quote-only message and a partial warning. The fixed adapter emitted zero messages and a full non-delivery warning both times.

## Replay

Run `pnpm test:main src/main/ai/channels/adapters/wechat/__tests__/WeChatProtocol.test.ts src/main/ai/channels/adapters/__tests__/WeChatAdapter.test.ts src/main/ai/channels/__tests__/ChannelRuntime.test.ts`. All 79 tests passed. Fault checks caught lost quotes, dropped body text, missing file counts and rejected partial deliveries. Scoped Oxlint, Oxfmt, diff, check --plan and docs:affected completed.

## Evidence

Replay an inbound quoted image with no new text and a simulated CDN 503, then disconnect and reconnect and replay the same message. The captures show the observed receipt and delivered events from both attempts. Controls cover usable text, transcript detection, image success, partial delivery and file failures.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

## Scope

HTTP responses are fixtures at the Electron network boundary. The protocol, adapter, receipt payload and delivered events are real. No WeChat account was contacted.
