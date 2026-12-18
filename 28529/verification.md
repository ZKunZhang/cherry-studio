# Scheduled run history language

Baseline `947a46cdfe00639940c779a7abbc5977dd277e82` and candidate `74676f59b32a4c9d6559c8fe95c747088b2248f7`.

Render a failed run from Tuesday, December 15 in English. Change the i18next language to Simplified Chinese while keeping the list mounted. The status switches to 失败 on both revisions. The baseline heading stays in English. The candidate heading changes to 12月15日周二. The same regression check covers Recent runs and the task detail list.

| Before | After |
| --- | --- |
| ![English heading](before.png) | ![Chinese heading](after.png) |

The capture uses a synthetic run at local noon on December 15, 2026. Chromium renders the actual TaskRunList DOM from the renderer test with production theme CSS at 480 × 140. This verifies the component, not Electron language preferences or persistence.

`pnpm test:renderer src/renderer/pages/agents/components/__tests__/{ScheduledTaskRuns,ScheduledTaskConversation}.test.tsx src/renderer/pages/agents/__tests__/{ScheduledTasksPage,ScheduledTasksPage.endStates}.test.tsx` passed 29 tests. Both new language-switch cases failed against the baseline.
