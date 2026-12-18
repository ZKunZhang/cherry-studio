Verified revision [859ba01520597f44eba6df7b699e9c018de30237](https://github.com/ZKunZhang/cherry-studio/commit/859ba01520597f44eba6df7b699e9c018de30237) for [#28614](https://github.com/CherryHQ/cherry-studio/issues/28614).

# Scheduled run history beyond 500 entries

Issue [#28614](https://github.com/CherryHQ/cherry-studio/issues/28614) is reproduced against main `947a46cdfe`.

The recent run list previously widened a single request until its 500-entry cap and then removed Show more, although the API reported 501 matching audit records. The hook now requests successive 50-entry offset pages. Show more remains available at entry 500 and disappears after entry 501. The existing backend page limit is unchanged.

## Screenshots

These screenshots show the actual TaskRunList component, real Button primitive and production Tailwind styles. Each fixture contains 501 completed audit entries. The viewport is scrolled to the end of the list.

| Baseline at 500 | Fixed at 500 | Fixed after loading 501 |
| --- | --- | --- |
| ![The baseline omits Show more at entry 500](before.png) | ![Show more remains available at entry 500](after.png) | ![Entry 501 is loaded and Show more disappears](after-complete.png) |

## Verification

- The rewritten regression fails on the baseline because Show more is unavailable at 500. The former test that required truncation was replaced.
- `pnpm test:renderer src/renderer/hooks/agent/__tests__/useTaskRuns.test.ts src/renderer/pages/agents/components/__tests__/ScheduledTaskRuns.test.tsx` passed 17 tests. Coverage includes 501 unique records, exactly one request per page while appending, task changes, retry after a failed later page, refreshing all loaded pages after a new run shifts boundaries, and a focused old run remaining last until its natural page is loaded.
- Two capture scenarios passed using the baseline and patched hooks with the real UI component. Static rendered DOM was opened in Chromium for the screenshots. The capture adapter serves page-based data through the existing DataApiService spy boundary and isolated SWR wrapper.
- `pnpm typecheck:web` passed.
- Changed TypeScript files passed `pnpm exec oxlint --deny-warnings` and Oxfmt. Changed documentation passed formatting and `pnpm docs:check`. `git diff --check` passed.
- `pnpm check --plan --base 947a46cdfe` selected the renderer test project. The complete project suite was not run.
- `pnpm docs:affected --base 947a46cdfe` candidates were reviewed. The owning scheduled-tasks-page document now states that loading continues until all matching runs are visible. Its English, Chinese and pairing record were updated. Architecture, naming and testing references remain accurate.

## Evidence and limits

The endpoint contract was traced through `src/main/data/api/handlers/agents.ts`, its query schema and `AgentTaskRunService.listAll`. The service applies SQL limit and offset, returns a total count, and appends an out-of-window focused run only to the first page. The renderer preserves that appended run without duplicate rows when its normal page arrives.

This is a component and hook regression. It does not claim an end-to-end Electron run against a persisted 501-record database. The Chromium screenshots use captured component DOM and controlled API fixtures. Native Electron, IPC transport and SQLite were not exercised by the captures. SWR handles caching and page fetching, while DataApiService remains the retry boundary.
