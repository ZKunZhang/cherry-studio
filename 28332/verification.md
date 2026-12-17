# Regression #28332

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → candidate `b4962ba5134e48eab5f1f5e140fee7db1ab05e46`. macOS arm64, Node 26.15.0, focused Vitest suites and isolated Chromium evidence.

## Replay

Format a 1,536-byte file in German, French and English. The first two now show 1,5 KiB and the last shows 1.5 KiB. Check exact byte grouping and the rollover to MiB.

**Before** — A German attachment tooltip combined 1.5 KiB with 1.536 B.

**After** — Attachment sizes use the selected language for both fractional binary units and exact bytes.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The formatter ran in Chromium. Renderer tests also covered composer tokens and message text. The images are Chromium views of captured function outputs, not application screenshots. No full Electron run.

## Candidate checks

141 focused tests passed. Type checks below passed.

```sh
pnpm exec vitest run --project renderer src/renderer/utils/__tests__/file.test.ts src/renderer/components/composer/__tests__/ComposerToken.test.tsx src/renderer/components/chat/messages/blocks/__tests__/MainTextBlock.test.tsx
pnpm typecheck:web
```
