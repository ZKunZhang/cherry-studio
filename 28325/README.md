# Regression verification for #28325

Baseline `979fc301ef5ee50b282ff75acfb4528349ac254d`  
Candidate `beba63f759bd55e114042a1b5602f096340f56d5`  
macOS arm64, Node 26.15.1, pnpm 12.6.0. Local focused checks.

## Reproduction and result

Start with the first-use hint visible over a right-docked terminal. Open Find from its menu, click the field, type and press Escape. Repeat from the initial state with Command+F. The keyboard unit test makes the output focusable to exercise its own handler.

Before — The first-use docking hint intercepted clicks inside the terminal Find input.

After — Focusing terminal Find dismisses the docking hint. Ordinary terminal focus leaves the hint visible.

106 renderer tests and the web type check passed. The new regression failed before the fix. Chromium hit testing at 75% and 93% of the field width changed from the hint to the input at both points.

## Replay

Run these focused tests on the candidate. To repeat the baseline failure, keep the regression tests and restore only the changed production source from the baseline in a disposable checkout.

```sh
pnpm test:renderer src/renderer/pages/agents/components/AgentRightPane/__tests__/AgentWorkbenchResourceTabs.test.tsx src/renderer/pages/agents/components/AgentRightPane/__tests__/AgentWorkbench.test.tsx src/renderer/components/terminal/__tests__/TerminalFindBar.test.tsx
pnpm typecheck:web
pnpm change:scope --base 979fc301ef
pnpm docs:affected --base 979fc301ef
```

Reviewed the affected documentation and changed files. Formatting and scoped lint passed.

## Coverage

The browser replay used the real workbench group, popover, read-only terminal output and Find bar with isolated IPC and context. No native PTY or full Electron run. Existing jsdom canvas warnings were non-fatal.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
