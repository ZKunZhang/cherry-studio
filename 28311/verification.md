# Regression #28311

Baseline `0ee5fb39490cc656a638ffd8f96f22c59055009d` → candidate `612ea363a918d733de6d90fb002875c9f52629c7`. macOS arm64, Node 26.15.0, focused Vitest suites and isolated Chromium evidence.

## Replay

Copy two Inline UI Visitors metrics with value 1,250 and delta 4%, one up and one down. Compare the plain text.

**Before** — Up and down metrics both copied as `Visitors: 1,250 (4%)`.

**After** — Copied metrics retain the displayed direction using ↑, ↓ or →. Unsigned changes without a trend stay unchanged.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium displays the two real projection outputs in a comparison harness. The renderer test exercises Copy. The OS clipboard was not read. This is component-level evidence. No full Electron run.

## Candidate checks

74 focused tests passed. Type checks below passed.

```sh
pnpm test:renderer src/renderer/components/chat/messages/frame/__tests__/messageMenuBarActions.test.tsx src/renderer/components/chat/messages/tools/genUi/__tests__/MessageGenUi.test.tsx
pnpm typecheck:web
```
