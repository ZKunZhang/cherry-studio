# Regression verification · [#31563](https://github.com/CherryHQ/cherry-studio/issues/31563)

fix(agent-session): rebind verified folder Claude history after data relocation

Baseline `8549a3733a6b489cfb4fc3c3edb8dfe915be44d1` · [Tested changes](https://github.com/ZKunZhang/cherry-studio/compare/8549a3733a6b489cfb4fc3c3edb8dfe915be44d1...ee4335864d34feea0fa502592700409adc309201) at `ee4335864d34feea0fa502592700409adc309201`.

## Expected result

With the old profile disconnected and a system workspace as control, reopening SQLite must still select the original folder thread. Failed validation must leave the folder’s original metadata intact.

## Observations

276 focused main-process tests passed. The folder resume token changed from missing to the original native thread ID, both on first open and after database reopen.

| Before | After |
| --- | --- |
| ![Baseline observations](./before.png) | ![Fixed observations](./after.png) |

These screenshots show selected values captured from the regression runs. They show test output, not the packaged application. Fixture identifiers and timestamps can vary between runs.

## Reproduction

Copy the migrated SQLite database and Claude fixture history, disconnect the old profile, then run startup relocation and reopen the copy. Check the real resume selector with and without fork checkpoints. The system control still resumes. External configuration, missing or ambiguous history and rollback are covered. Removing the context update broke resume. Bypassing validation or the write transaction broke preservation assertions. The unchanged project directory is never staged for a move.

For a baseline comparison, apply the regression tests alone to the baseline and run the focused case. Use the complete branch for the passing run. The screenshots include observations collected with temporary instrumentation during development. The checked-in assertions cover the behavior.

## Checks and scope

```sh
pnpm test:main src/main/ai/agentSession/__tests__/relocateSystemWorkspaces.test.ts src/main/data/services/__tests__/AgentSessionMessageService.test.ts src/main/data/services/__tests__/AgentSessionContextService.test.ts src/main/ai/runtime/claudeCode/__tests__/claudeContext.test.ts
pnpm test:main src/main/ai/agentSession/__tests__/AgentSessionRuntimeService.test.ts -t reconcileStalePendingMessages
pnpm lint:changed --base cherryhq/main
pnpm typecheck:node
pnpm docs:check
pnpm change:scope --base cherryhq/main
pnpm docs:affected --base cherryhq/main
pnpm check --plan --base cherryhq/main
git diff --check
```

Scoped formatting and lint passed. The plan was inspected. Full-suite coverage is left to CI.

Partial repair. If system relocation already succeeded, a later launch has no old root to retry a failed folder repair. The protection on failure applies to the current startup. Repeating startup after restoring the missing file left completed messages intact but did not recover the token. Legacy pending rows can be subject to the existing crash cleanup on a later launch. No live Claude request was made.
