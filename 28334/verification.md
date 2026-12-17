# Regression #28334

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → candidate `7a631219ad961db8669352b17384ed582b4807ba`. macOS arm64, Node 26.15.0, focused Vitest suites and isolated Chromium evidence.

## Replay

Replay TaskCreate with ID 24, subject `#420`, description `Check source-order outcome`, then complete it with TaskUpdate. Check the title in the projected plan and repeat with a TaskList snapshot. An unknown task reference alone must still create no entry.

**Before** — Plan history could replace the explicit title `#420` with its description.

**After** — Plan history preserves explicit numeric task titles that start with a hash.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The comparison shows the actual historical projection for TaskCreate and TaskUpdate. The focused tests cover TaskList and downstream projections. The images are Chromium views of captured function outputs, not application screenshots. No full Electron run.

## Candidate checks

295 focused tests passed. Type checks below passed.

```sh
pnpm exec vitest run --project main src/main/utils/__tests__/taskPlanProjection.test.ts src/main/utils/__tests__/messageOutputProjection.test.ts src/main/ai/agentSession/__tests__/RootMessageProjection.test.ts src/main/data/services/__tests__/AgentSessionMessageService.test.ts
pnpm typecheck:node
```
