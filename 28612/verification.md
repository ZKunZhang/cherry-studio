Verified revision [e2382edb303a1ebe325f97b8c8cfb64e2eff5b00](https://github.com/ZKunZhang/cherry-studio/commit/e2382edb303a1ebe325f97b8c8cfb64e2eff5b00) for [#28612](https://github.com/CherryHQ/cherry-studio/issues/28612).

# Existing conversations beyond the first page

Issue #28612 was reproduced against main `947a46cdfe00639940c779a7abbc5977dd277e82`. Only the task conversation picker and its regression tests change.

The picker previously read one 200-item response and discarded `nextCursor`. It now uses the existing cursor pagination hook. Reaching the list end by scrolling or keyboard loads the next page. A saved target outside the loaded pages is resolved by following cursors until found or exhausted. Errors stop automatic loading and expose Retry without changing the binding.

The endpoint contract was traced from `src/main/data/api/handlers/agentSessions.ts` GET to `AgentSessionService.listByCursor`. The service supports `limit` and `cursor`, filters by Agent and active visibility, and returns `items` with `nextCursor`. Production cursor-hook tests cover the existing pagination behavior.

## Regression checks

The five form tests use the real pagination hook with the repository DataApiService fixture. They cover workspace rebinding, isolation after changing Agent, selecting and saving conversation 201, failed-page retry without changing the selection, and restoring a saved conversation 201 in a fresh SWR cache without opening the menu. On the baseline, the three new regressions fail and the two existing tests pass. On the patch, all five pass.

The following scoped commands passed.

```sh
pnpm test:renderer src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx src/renderer/components/ScheduledTask/__tests__/BoundConversationDelete.test.tsx src/renderer/components/ScheduledTask/__tests__/scheduleForm.test.ts
# 15 tests passed
pnpm test:renderer src/renderer/data/hooks/__tests__/useDataApi.test.ts
# 84 tests passed
pnpm exec oxlint --deny-warnings src/renderer/components/ScheduledTask/TaskFormDialog.tsx src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx
pnpm exec oxfmt --check src/renderer/components/ScheduledTask/TaskFormDialog.tsx src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx
git diff --check
pnpm change:scope --base 947a46cdfe
pnpm docs:affected --base 947a46cdfe
pnpm check --plan --base 947a46cdfe
```

The five documentation candidates were reviewed. Naming conventions, architecture overview, renderer architecture, frontend testing rules, and testing overview remain accurate. No documentation edit is required. The check planner was inspected without executing a full suite. `pnpm typecheck:web` passed.

## Browser evidence

Chromium rendered the exact baseline and patched picker JSX with the production Radix Select and Tailwind theme at 1000×760. The fixture provides 201 active sessions split into a 200-item page and a final one-item page. Pagination hooks and data are isolated browser adapters. These screenshots verify actual Select layout, intersection visibility, keyboard scrolling, selected labels, and interaction. The automated form tests independently exercise the real cursor hook.

At the end of the baseline list there are 201 options including New conversation. The patched list has 202 options including New conversation, and selecting Conversation 201 returns `session-201`. Pressing End also produces 202 options on the patch. No browser page errors were observed.

| Scenario | Before | After |
| --- | --- | --- |
| List end | ![Stops at 200](before.png) | ![Conversation 201](after.png) |
| Reopen with session 201 bound | ![Empty label](before-cold.png) | ![Restored selection](after-cold.png) |

The fresh form resolves the saved label without scrolling or opening the menu.

All four screenshots were visually inspected. The fixtures exercise a production component in Chromium. Native Electron and a real persisted task reopened through the desktop were not exercised.
