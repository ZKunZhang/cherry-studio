Verified revision [f36d39a6b33f1aaf3c209f8f1f00a2fe4e90b760](https://github.com/ZKunZhang/cherry-studio/commit/f36d39a6b33f1aaf3c209f8f1f00a2fe4e90b760) for [#28613](https://github.com/CherryHQ/cherry-studio/issues/28613).

# Archived conversation validation in an open task form

Issue [#28613](https://github.com/CherryHQ/cherry-studio/issues/28613) was reproduced against main `63c76c84aef7aed0be4e2b614dc453232521eab7`. The candidate changes the scheduled task form and its direct tests, with one translated message in all 18 renderer catalogs.

The existing conversation picker did not subscribe to conversation changes. After archiving a conversation elsewhere in the application, its cached option could still be selected. A selected stale binding reached the save callback and produced a service error containing the session UUID.

The picker now refreshes its list when conversation data changes. A separate detail read validates the chosen conversation without relying on the first list page. Saving waits for that read and subsequent refreshes. An unavailable conversation keeps its binding ID until the user explicitly chooses another conversation or the new-conversation option. The form shows a translated explanation and a Retry button. A temporary read failure can recover through that button.

## Established execution path

`AgentSessionService` publishes `/agent-sessions` membership changes when conversations are archived. `GET /agent-sessions/:sessionId` calls `getConversationById`, which calls `readById` with the conversation scope. The query also filters `sessions.deletedAt IS NULL`. Archived conversations therefore disappear from both the list and the selected-conversation read. No endpoint or persistence changes are introduced.

## Verification

- The final form tests use the actual `useQuery` and `useDataChange` hooks with the unified DataApiService fixture, isolated SWR caches and real Select primitives. The fixture matches the concrete path `/agent-sessions/conversation-c` used by the production fetcher.
- Four new regressions fail against the baseline. The two existing tests pass there. On the candidate, all six form tests and ten affected consumer tests pass, for 16 tests total.
- Coverage includes removal of an unselected archived option, a selected conversation becoming unavailable, preventing a write with that stale binding, explicit replacement with a new-conversation binding, recovery from a temporary detail-read failure through Retry, and waiting for the initial detail read before enabling Save.
- `pnpm typecheck:web`, scoped Oxlint with warnings denied, changed-file formatting and `git diff --check` passed.
- `pnpm i18n:check` passed after translating the new key in every supported locale.
- Scope, affected-document candidates and the affected-check plan were inspected against `63c76c84ae`. The six candidate references cover naming, architecture, renderer layering, i18n and testing rules. Their guidance remains accurate, so no reference edits were needed. The complete renderer suite was not run.

## Screenshots

Both screenshots use the same task, conversation and archive notification. The baseline retains Conversation C after the notification. The candidate removes the stale option, preserves the binding in form state and shows the unavailable explanation with Retry. Both images were opened and visually inspected.

| Before | After |
| --- | --- |
| ![Stale archived conversation remains selected](before.png) | ![Unavailable conversation is rejected with a recovery action](after.png) |

The real TaskFormDialog and Select primitives were rendered in the repository test environment. Their resulting DOM was rendered in Chromium with production Tailwind and theme styles at 1100 × 1000. Workspace and prompt-editor dependencies use existing test boundaries. The browser captures demonstrate the visible form state after the archive event. The automated component tests independently exercise selection, save prevention and Retry behavior.

These are controlled component and hook scenarios. Native Electron, real IPC transport, SQLite persistence and an archive action through the desktop were not exercised. The refusal message says the selected conversation is unavailable and does not classify temporary read failures as confirmed archives.

## Replay

```sh
pnpm test:renderer src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx src/renderer/components/ScheduledTask/__tests__/BoundConversationDelete.test.tsx src/renderer/components/ScheduledTask/__tests__/scheduleForm.test.ts
pnpm typecheck:web
pnpm i18n:check
pnpm exec oxlint --deny-warnings src/renderer/components/ScheduledTask/TaskFormDialog.tsx src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx
pnpm exec oxfmt --check src/renderer/components/ScheduledTask/TaskFormDialog.tsx src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx src/renderer/i18n/locales/*.json
pnpm change:scope --base 63c76c84ae
pnpm docs:affected --base 63c76c84ae
pnpm check --plan --base 63c76c84ae
pnpm exec vitest run --config .context/verification/28613/config.ts .context/verification/28613/capture.test.tsx
node .context/verification/28613/capture.cjs
git diff --check
```
