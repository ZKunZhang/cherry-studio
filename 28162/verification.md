# Regression #28162

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `e708d033e93cf85a58ba1f9eebc57ce495d361ea` on macOS arm64.

Start translating a completed reply. Check that Copy remains visible and copies the original while Regenerate stays hidden. Repeat while the original is still streaming or draining buffered text and confirm Copy stays hidden.

**Before** — Streaming an inline translation hid Copy even when the original answer was fully visible.

**After** — You can copy a completed reply while its inline translation streams.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium checks visibility on captured component DOM with production CSS. The click test verifies the copy action payload without writing to the OS clipboard. No full Electron session was run.

## Checks

172 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/components/chat/messages/frame/__tests__/MessageMenuBar.translationCopy.test.tsx src/renderer/components/chat/messages/frame/__tests__/messageMenuBarActions.test.tsx src/renderer/components/chat/messages/frame/__tests__/MessageMenuBar.deleteAffordance.test.tsx src/renderer/components/chat/messages/frame/__tests__/MessageMenuBar.exportMarkdown.test.tsx src/renderer/components/chat/messages/blocks/__tests__/MessagePartsRenderer.test.tsx src/renderer/windows/selection/action/components/__tests__/WindowFooter.test.tsx
pnpm typecheck:web
```
