# Regression verification · [#31472](https://github.com/CherryHQ/cherry-studio/issues/31472)

fix(trash): preserve custom profiles during scheduled agent purge

Baseline `8549a3733a6b489cfb4fc3c3edb8dfe915be44d1` · [Tested changes](https://github.com/ZKunZhang/cherry-studio/compare/8549a3733a6b489cfb4fc3c3edb8dfe915be44d1...92b8192513fdac344b07b2b52408a124545ff227) at `92b8192513fdac344b07b2b52408a124545ff227`.

## Expected result

Archive the base alone, expire its retention period and run the scheduled job. The profile row, instructions, SOUL.md and memory must survive. Restoring the base must restore access.

## Observations

64 tests across six main-process files passed. With a 30-day cutoff, the baseline reported one purge but removed both rows and both files. The fix reported zero and retained both rows and files.

| Before | After |
| --- | --- |
| ![Baseline observations](./before.png) | ![Fixed observations](./after.png) |

These screenshots show selected values captured from the regression runs. They show test output, not the packaged application. Fixture identifiers and timestamps can vary between runs.

## Reproduction

Run the integration test with 7- and 30-day retention. It uses production migrations, the real job handler, lifecycle service, orphan sweep and temporary files. Preferences, runtime hooks and unrelated infrastructure use test doubles. The independent control remains active. Additional cases cover recent archived profiles, batch size one, unrelated expired agents and Empty Archive. Reintroducing unconditional cascading made all five regression cases fail on missing rows or incorrect purge counts. Restoring the fix passed the suite.

For a baseline comparison, apply the regression tests alone to the baseline and run the focused case. Use the complete branch for the passing run. The screenshots include observations collected with temporary instrumentation during development. The checked-in assertions cover the behavior.

## Checks and scope

```sh
pnpm test:main src/main/services/trash/__tests__/customProfileRetention.integration.test.ts src/main/services/trash/__tests__/trashPurgeJobHandler.test.ts src/main/services/trash/__tests__/trashPurgeRecovery.integration.test.ts src/main/services/trash/__tests__/ConversationOwnerDeletion.integration.test.ts src/main/services/trash/__tests__/agentOrphanSweep.test.ts src/main/data/services/__tests__/AgentService.customLocal.test.ts
pnpm lint:changed --base cherryhq/main
pnpm typecheck:node
pnpm docs:check
pnpm change:scope --base cherryhq/main
pnpm docs:affected --base cherryhq/main
pnpm check --plan --base cherryhq/main
git diff --check
```

Scoped formatting and lint passed. The plan was inspected. Full-suite coverage is left to CI.

Explicit low-level cascade APIs are unchanged. The automated job no longer opts in. No live ACP or Electron process was used.
