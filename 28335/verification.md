# Regression #28335

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → candidate `dc7842391c161d4a8cb33787c94343f9bbc98cac`. macOS arm64, Node 26.15.0, focused Vitest suites and isolated Chromium evidence.

## Replay

Create task 24 with subject `00024`. Replay a TaskList row with id 24, task `#24` and status completed. Verify that the projected task keeps its title and becomes completed. Unknown numbered references remain absent.

**Before** — A completed TaskList row referring to a known task by number left the plan pending.

**After** — Plan history applies completion updates to known tasks even when the list only repeats their number.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The comparison shows real historical projection output. Tests include the explicit-title control and an unknown reference. The images are Chromium views of captured function outputs, not application screenshots. No full Electron run.

## Candidate checks

296 focused tests passed. Type checks below passed.

```sh
pnpm exec vitest run --project main src/main/utils/__tests__/taskPlanProjection.test.ts src/main/utils/__tests__/messageOutputProjection.test.ts src/main/ai/agentSession/__tests__/RootMessageProjection.test.ts src/main/data/services/__tests__/AgentSessionMessageService.test.ts
pnpm typecheck:node
```
