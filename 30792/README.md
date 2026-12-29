# Regression check for #30792

Baseline `5950ac65888c56fe650e5e1b7b96127e79173980` · Candidate `3eda70c4c33ffda5e14a0f1479f4cfa22e80cc3f`

macOS arm64, Node 26.15.1, Vitest renderer project and Playwright Chromium. The comparison uses isolated production components with fixture data.

## Replay

Start with one default-workspace task and no custom projects. Hide Default workspace, switch from Time to Project, then hover the heading. Check that the hint and create action remain visible.

**Before** — Filtering out the last task left the Project section empty with no explanation.

**After** — The expanded Project section shows No tasks while keeping Create project available.

## Automated checks

222 tests passed across two files. Both new cases failed on the baseline.

 `node node_modules/vitest/vitest.mjs run --project renderer src/renderer/pages/agents/components/sessions/__tests__/Sessions.test.tsx src/renderer/components/chat/resourceList/base/__tests__/ResourceList.test.tsx`

Changed files passed `oxfmt --check`, `oxlint --deny-warnings` and `git diff --check`. Scope and documentation candidates were inspected with `pnpm change:scope --base cherry/main` and `pnpm docs:affected --base cherry/main` against the baseline above.

## Coverage limits

The browser uses the real virtual resource list with fixture grouping controls. The Sessions tests cover the create dialog. No packaged Electron session was used.

| Before | After |
| --- | --- |
| ![Before](./before-project.png) | ![After](./after-project.png) |
