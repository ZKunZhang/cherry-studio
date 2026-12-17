# PR #28120 review follow-up

Reviewed revision `3e0f2233aae03085490709e32bed3cd03af84150`. Tested revision `640d1f8bfee9380d193c6f6728d3c7985895121f`. The pre-fix integration commit after merging main was `6c696fe80879e5df57a7af1907dc3f5e456e5582`.

The final terminal grid remains scrollable after exit and reopening without repeatedly requesting a projection from the released host. New terminal activates the fresh shell in the originating right or bottom dock and keeps the ended tab.

The reduced viewport previously kept the running frame instead of displaying FINAL_19. Restoring direct creation left the ended tab active. The regressions check final text, scroll transforms, bounded requests and both docks with simulated IPC. jsdom emitted canvas-context warnings. No native shell or pixel rendering was verified. A separate integration worktree with both #28119 and #28120 passed 113 tests across AgentWorkbenchResourceTabs, AgentWorkbench and TerminalCanvas, plus the web type check.

| Before correction | Verified head |
| --- | --- |
| ![Failures](./before.png) | ![Passing checks](./after.png) |

Selected Vitest output, displayed in Chrome. The earlier product captures in the PR describe the original issue.

## Verification

122 focused tests passed on the tested revision.

```sh
pnpm exec vitest run --reporter=verbose --maxWorkers=2 src/renderer/pages/agents/components/AgentRightPane/__tests__/AgentWorkbenchResourceTabs.test.tsx src/renderer/pages/agents/components/AgentRightPane/__tests__/AgentWorkbench.test.tsx src/renderer/components/terminal/__tests__/TerminalBlockControls.test.tsx src/renderer/components/terminal/__tests__/TerminalContextMenu.test.tsx src/renderer/components/terminal/__tests__/TerminalFindBar.test.tsx src/renderer/components/terminal/__tests__/TerminalCanvas.test.tsx
pnpm typecheck:web
pnpm i18n:check
```
