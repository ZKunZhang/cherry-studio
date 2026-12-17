# Regression #28327, #28324

Baseline `0ee5fb39490cc656a638ffd8f96f22c59055009d` → candidate `aa1abf5e84c1251d5fcef315cef760778d60eb3c`. macOS arm64, Node 26.15.0, focused Vitest suites and isolated Chromium evidence.

## Replay

Open and close a retained workspace selector. From Files, click plus and press B. Repeat with a switch back to Files and Delete before B. Both paths now select a browser tab in the renderer test.

**Before** — A closed selector could leave focus on the plus button or on the document after deleting Files. B then did nothing.

**After** — The workbench launcher accepts keyboard shortcuts after opening a new tab or closing Files onto it. Visible selectors retain focus.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium exercised the real launcher and retained selector with a controlled workbench context. It observed the Browser request. The Delete path and tab selection were checked in jsdom. This is component-level evidence. No full Electron run.

## Candidate checks

53 focused tests passed. Type checks below passed.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/agents/components/AgentRightPane/__tests__/AgentWorkbenchResourceTabs.test.tsx src/renderer/components/__tests__/RightPaneTabs.test.tsx
pnpm typecheck:web
```
