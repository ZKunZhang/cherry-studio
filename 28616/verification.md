Verified revision [3608e552b06d70dc74bc569779556dff9c40a8ac](https://github.com/ZKunZhang/cherry-studio/commit/3608e552b06d70dc74bc569779556dff9c40a8ac) for [#28616](https://github.com/CherryHQ/cherry-studio/issues/28616).

# Scheduled-task conversation title containment

A 254-character conversation title previously expanded the existing-conversation list beyond the application viewport. The picker now uses the trigger width and wraps long titles, including unbroken names, so the full title can be read and selected.

## Revision and scope

Baseline is `947a46cdfe00639940c779a7abbc5977dd277e82`. The production change only affects the conversation picker's content width and item wrapping. A renderer regression test was added at the start of the existing TaskFormDialog test group. No data, validation, query or selection logic changes.

## Reproduction and results

The fixture runs the unchanged `TaskConversationPicker` function extracted from the production file, with the actual shared Select primitives and production Tailwind/theme CSS. The data hook supplies a long conversation and an ordinary conversation. The standalone shell fixes the picker container to 512px, shrinking inside a narrow viewport. This isolates the browser layout boundary from application startup.

The title is `Long conversation ` followed by 232 W characters and ` END`, totaling 254 characters, within the reported 255-character limit. Both versions use the same title, theme, window size and selection actions. The browser script asserts that the baseline list extends past the viewport and that the candidate list and text stay inside it. It selects the long conversation and then Daily summary, checking the selected session IDs after each action.

| Viewport | Before list width | After list width | After full title |
| --- | --- | --- | --- |
| 1440 × 900 | 3267.375px | 462px | 156px tall, last END visible |
| 480 × 900 | 3267.375px | 382px | 196px tall, last END visible |

All four selection runs passed. The baseline text right edge is 3240.375px. Candidate text right edges are 911.641px and 392.359px respectively, within each list. Chromium page errors were checked and none occurred.

| Viewport | Before | After |
| --- | --- | --- |
| 1440px | ![Baseline long title](before.png) | ![Wrapped long title](after.png) |
| 480px | ![Baseline narrow window](before-480.png) | ![Wrapped title in narrow window](after-480.png) |

All four screenshots were opened and visually inspected. The screenshots contain synthetic conversation names.

## Validation and replay

The two directly affected test files pass all 9 cases. The new committed regression uses a maximum-length 255-character unbroken title, verifies the full accessible text, requires trigger-width containment and wrapping, selects it and checks the saved session ID. The same test fails on the baseline because the containment constraint is absent. jsdom does not measure layout, so its class assertions guard the explicit layout constraints while the Chromium captures above measure actual text and viewport bounds. The screenshots use the separate 254-character title described above. `pnpm typecheck:web` also passes. Oxlint with warnings denied, changed-file formatting and git diff checks pass. `pnpm check --plan --base 947a46cdfe` selects the renderer test project. The five documentation candidates from `docs:affected` were semantically inspected and need no change for this local presentation fix.

```sh
pnpm test:renderer src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx src/renderer/components/ScheduledTask/__tests__/scheduleForm.test.ts
pnpm typecheck:web
pnpm exec oxlint --deny-warnings src/renderer/components/ScheduledTask/TaskFormDialog.tsx src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx
pnpm exec oxfmt --check src/renderer/components/ScheduledTask/TaskFormDialog.tsx src/renderer/components/ScheduledTask/__tests__/TaskFormDialog.test.tsx
pnpm check --plan --base 947a46cdfe
pnpm docs:affected --base 947a46cdfe
pnpm change:scope --base 947a46cdfe
python3 .context/verification/28616/setup.py
node .context/verification/28616/server.mjs
# In another terminal with the fixture server ready
SIDE=before node .context/verification/28616/capture.cjs
SIDE=after node .context/verification/28616/capture.cjs
SIDE=before WIDTH=480 node .context/verification/28616/capture.cjs
SIDE=after WIDTH=480 node .context/verification/28616/capture.cjs
```

Environment is macOS arm64, repository Playwright Chromium, Node 26.15.0 and pnpm 12.6.0. The new worktree required `pnpm install --offline --ignore-scripts` and `pnpm build:agent-runtimes` before tests could resolve workspace CLI exports. The initial test invocation failed during configuration because those generated exports were missing, then passed after the build. Web type checking additionally required building the remote-protocol and gen-ui-protocol workspace packages to generate their exported declarations. Vite was restarted after updating the extracted candidate so the browser loaded the current source.

This is Chromium component evidence with substituted query data. Full Electron dialog layout, backend session persistence and native application zoom were not exercised. The retained capture script measures the actual layout. The committed renderer test guards the layout constraints and selection persistence without claiming jsdom geometry evidence. All owned Chromium and fixture-server processes were stopped after capture.
