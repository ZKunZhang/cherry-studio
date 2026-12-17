# Regression #28326

Baseline `0ee5fb39490cc656a638ffd8f96f22c59055009d` → candidate `fc738a4144cd0cf1186a1d706b8893eac22dbb03`. macOS arm64, Node 26.15.0, focused Vitest suites and isolated Chromium evidence.

## Replay

Archive a codebuddy-code agent saved as Codebuddy Code or CodeBuddy Code. Open Settings → Archive → Agents. Both show WorkBuddy Code. A custom name and an unrelated agent keep their saved labels.

**Before** — The Agents archive displayed Codebuddy Code after the confirmation had used WorkBuddy Code.

**After** — Archived agents use the same preset display name as the directory and retain custom names.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium rendered DOM from the real archive components using fixture rows. Database persistence and the separate All view were outside this check. This is component-level evidence. No full Electron run.

## Candidate checks

126 focused tests passed. Type checks below passed.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/settings/ArchiveSettings/__tests__/ArchiveDomainSections.test.tsx src/renderer/pages/localAgents/components/__tests__/LocalAgentDirectory.test.tsx src/renderer/utils/__tests__/agent.test.ts
pnpm typecheck:web
```
