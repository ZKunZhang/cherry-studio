# Regression #28325

Baseline `0ee5fb39490cc656a638ffd8f96f22c59055009d` → candidate `f4f17ae0b67bef661890e392e28f8eadb6699c49`. macOS arm64, Node 26.15.0, focused Vitest suites and isolated Chromium evidence.

## Replay

Keep the docking hint open and press Command+F. At panel widths of 340 and 520 pixels, try early and late tab positions. Click at 25%, 75% and 93% of the input width. The baseline missed 10 of 12 hits and the candidate received all 12. Type hello, press Escape and check both Dismiss and Move tab to bottom.

**Before** — The first-use docking hint intercepted clicks on the terminal search input.

**After** — Terminal search stays clickable while the docking hint is open.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The Chromium harness used the real popover markup and TerminalFindBar with controlled workbench callbacks. It checked hit testing, focus, typing and guide controls. It did not start a PTY. This is component-level evidence. No full Electron run.

## Candidate checks

28 focused tests passed. Type checks below passed.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/agents/components/AgentRightPane/__tests__/AgentWorkbench.test.tsx src/renderer/components/terminal/__tests__/TerminalFindBar.test.tsx
pnpm typecheck:web
```
