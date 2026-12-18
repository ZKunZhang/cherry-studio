Verified revision [e3b1b79577f884cf7191227bab1c2aa8bef264d6](https://github.com/ZKunZhang/cherry-studio/commit/e3b1b79577f884cf7191227bab1c2aa8bef264d6) for [#28615](https://github.com/CherryHQ/cherry-studio/issues/28615).

# Distinguishable scheduled task conversation targets

Issue #28615 is reproduced against main `63c76c84aef7aed0be4e2b614dc453232521eab7`. Two conversations named Daily summary previously had identical visible and accessible labels. The picker now appends the canonical working directory when loaded conversations share the same displayed name. Unique names keep their existing label. The selected session ID remains the binding value.

The endpoint was traced through `src/main/data/api/handlers/agentSessions.ts` and `AgentSessionService.listByCursor`, which returns `rowToSession` results carrying the joined workspace and optional environment entities. The existing `getSessionWorkingDirectory` helper resolves an environment path when present, otherwise the workspace path. The patch reuses this helper and counts displayed names in a single pass. Empty directory values produce no annotation.

## Verification

The new regression failed on the baseline because neither option had a directory in its accessible name. After the patch, all 13 tests in the directly affected form, deletion and schedule parser files pass. The regression verifies both North and South options before selection, saves the South session ID with its workspace source, and reopens the form to confirm the selected directory remains visible. Its South fixture has a distinct environment path to guard the existing canonical-directory rule.

`pnpm typecheck:web`, scoped Oxlint with warnings denied, scoped formatting and `git diff --check` passed. The explicit change scope and check plan were inspected against `63c76c84ae`. The five affected reference candidates were reviewed. Naming, renderer architecture and frontend testing contracts remain accurate, so no documentation change is required. No new translated UI string is introduced.

```sh
pnpm test:renderer src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx src/renderer/components/ScheduledTask/__tests__/BoundConversationDelete.test.tsx src/renderer/components/ScheduledTask/__tests__/scheduleForm.test.ts
pnpm typecheck:web
pnpm exec oxlint --deny-warnings src/renderer/components/ScheduledTask/TaskFormDialog.tsx src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx
pnpm exec oxfmt --check src/renderer/components/ScheduledTask/TaskFormDialog.tsx src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx
pnpm change:scope --base 63c76c84ae
pnpm docs:affected --base 63c76c84ae
pnpm check --plan --base 63c76c84ae
```

## Browser evidence

Chromium renders the production picker extracted verbatim from baseline and candidate source, the real Radix Select and production Tailwind theme. Query results are a controlled fixture with North and South workspaces and an ordinary Inbox entry. The working-directory helper is also extracted verbatim to avoid pulling unrelated runtime schema dependencies into the isolated fixture. At 1000 by 680 pixels, browser checks verify the baseline duplicate labels, both candidate accessible names, selection of South returning `south`, and ordinary Inbox selection returning `normal`. Neither scene reports browser page errors. Both screenshots were visually inspected.

| Before | After |
| --- | --- |
| ![Identical conversation labels](before.png) | ![Directory labels distinguish North and South](after.png) |

Replay the retained fixture with `node .context/verification/28615/server.mjs`, then `node .context/verification/28615/capture.cjs`. The owned browser and fixture server were stopped after capture. This evidence covers Chromium component behavior and controlled data. Full Electron, native persistence and real IPC were not exercised. The already-existing first-page limit is handled separately in #28612.
