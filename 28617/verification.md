Verified revision [f161cca867161047242b0a81e3eb7d1806a16833](https://github.com/ZKunZhang/cherry-studio/commit/f161cca867161047242b0a81e3eb7d1806a16833) for [#28617](https://github.com/CherryHQ/cherry-studio/issues/28617).

# Localized reserved task prompt validation

Issue [#28617](https://github.com/CherryHQ/cherry-studio/issues/28617) reports an English rejection reason inside localized scheduled task forms.

The scheduled task form now identifies the retired heartbeat sentinel before invoking its create or update callback. It displays the existing error toast with the localized action prefix and reason and allows saving after the user replaces the prompt with a task description.

## Established contract

The existing main-process guard in `AgentJobsService.assertPromptNotReserved` rejects a prompt whose trimmed value is exactly `__heartbeat__`. The renderer uses that same exact input condition. Main-process validation remains in place for IPC and MCP callers.

## Verification environment

- macOS, main baseline `947a46cdfe00639940c779a7abbc5977dd277e82`.
- `pnpm typecheck:web` passed.
- Real TaskFormDialog, PromptEditorField and UI primitives rendered with production Tailwind styles in Chromium at 1100 × 1000.
- Controlled task, conversation, workspace and channel data. Prompt-polish actions, the code editor input and workspace selection use test adapters.
- The baseline IPC request is rejected with the existing main-process diagnostic. The real useUpdateTask hook formats the resulting message. A UI Alert renders the captured toast text for evidence, using the same adapter before and after. This does not validate the native toast host or Electron.
- The capture driver changes a normal prompt to the reserved value. Before the fix, the actual update hook invokes IPC with that trimmed value and formats the rejected request. After the fix, no IPC request is issued and the form publishes the translated toast. No native Electron or live IPC persistence run was performed.

## Results

| Scenario | Baseline | Fixed |
| --- | --- | --- |
| Create task with the reserved prompt | Callback receives the forbidden prompt | Localized toast with the create or update failure prefix, callback not invoked |
| Update task with surrounding whitespace in the reserved prompt | Callback receives the forbidden prompt | Localized toast with the create or update failure prefix, callback not invoked |
| Replace reserved prompt with a normal task instruction | Save available | Save succeeds without another validation toast |
| Simplified Chinese form | English rejection reason appended to the Chinese failure prefix | Chinese failure prefix and explanation |
| French form | English rejection reason appended to the French failure prefix | French failure prefix and explanation |
| Existing backend reserved-prompt rejection | Existing guard | Existing guard passes its regression checks |

The four new create/update notification regressions in Chinese and French failed on the baseline. The final component tests and existing task hook tests pass all 23 cases. The existing AgentJobsService suite passes all 75 cases, including reserved-prompt create and update rejection. The capture harness passes its two before/after scenarios, each exercised in Chinese and French.

All 18 renderer catalogs contain the new translated key. `pnpm i18n:check` passed. Scoped Oxlint, formatting and `git diff --check` passed. `pnpm change:scope --base 947a46cdfe`, `pnpm docs:affected --base 947a46cdfe` and `pnpm check --plan --base 947a46cdfe` were inspected. All six candidate documents concern unchanged architecture, naming, i18n and testing rules, so no reference updates were required.

## Screenshots

All four screenshots were visually inspected. The before screenshots show the formatted error message in an Alert at the notification boundary. The after screenshots show the localized toast text in the same Alert at the notification boundary.

| Language | Before | After |
| --- | --- | --- |
| Simplified Chinese | ![Before in Simplified Chinese](before-zh-CN.png) | ![After in Simplified Chinese](after-zh-CN.png) |
| French | ![Before in French](before-fr-FR.png) | ![After in French](after-fr-FR.png) |

## Commands

```sh
pnpm test:renderer src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx src/renderer/hooks/agent/__tests__/useTasks.test.ts
pnpm test:main src/main/ai/agents/__tests__/AgentJobsService.test.ts
pnpm exec vitest run --config .context/verification/28617/config.ts .context/verification/28617/capture.test.tsx
pnpm i18n:check
pnpm exec oxlint --deny-warnings src/renderer/components/ScheduledTask/TaskFormDialog.tsx src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx
pnpm exec oxfmt --check src/renderer/components/ScheduledTask/TaskFormDialog.tsx src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx src/renderer/i18n/locales/*.json
pnpm change:scope --base 947a46cdfe
pnpm docs:affected --base 947a46cdfe
pnpm check --plan --base 947a46cdfe
git diff --check
```
