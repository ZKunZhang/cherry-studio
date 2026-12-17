# PR #28119 review follow-up

Reviewed revision `933a5b3a852cafb5a451a3fc7f9b66e02d7ee127`. Tested revision `a027697ea07b2e14980c1db85a3bb58711e5ce68`. The pre-fix integration commit after merging main was `0ca5c4b938ef0e55342d6944e993af5b4eb1aa6c`.

An unavailable terminal now clears the previous capacity error for the current session. The regression checks the menu accessibility state and clicks Retry to verify a second request.

The capacity error persisted before the fix. Forcing the busy state to stay set also failed the strengthened retry test. The renderer checks use simulated IPC and do not start a native terminal. A separate integration worktree with both #28119 and #28120 passed 113 tests across AgentWorkbenchResourceTabs, AgentWorkbench and TerminalCanvas, plus the web type check.

| Before correction | Verified head |
| --- | --- |
| ![Failures](./before.png) | ![Passing checks](./after.png) |

Selected Vitest output, displayed in Chrome. The earlier product captures in the PR describe the original issue.

## Verification

72 focused tests passed on the tested revision.

```sh
pnpm exec vitest run --reporter=verbose --maxWorkers=2 src/renderer/pages/agents/components/AgentRightPane/__tests__/AgentWorkbenchResourceTabs.test.tsx src/renderer/pages/agents/components/AgentRightPane/__tests__/AgentWorkbench.test.tsx
pnpm typecheck:web
pnpm i18n:check
```
