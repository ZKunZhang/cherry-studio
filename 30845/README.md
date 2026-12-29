# Regression check for #30845

Baseline `5950ac65888c56fe650e5e1b7b96127e79173980` · Candidate `388e426a2dafbe70db78119f996a26286ccae1d9`

macOS arm64, Node 26.15.1, Vitest renderer project and Playwright Chromium. The comparison uses isolated production components with fixture data.

## Replay

Narrow an Agent chat until controls show icons. Hover the model and workspace separately. Repeat with a missing working directory and with a wide bar.

**Before** — The narrow Agent top bar hid the selected model and workspace labels. Hovering a warning showed only the warning.

**After** — Hovering the collapsed controls reveals the model and provider or the workspace name, including any workspace warning.

## Automated checks

255 renderer tests passed across six files. All five new hover checks failed on the original component.

`node_modules/.bin/vitest run --project renderer src/renderer/hooks/__tests__/useOverflowIconOnly.test.tsx src/renderer/components/OpenTarget/__tests__/OpenTargetButton.test.tsx src/renderer/components/composer/variants/__tests__/AgentComposer.test.tsx src/renderer/components/chat/shell/__tests__/ConversationTopBarPortal.test.tsx src/renderer/components/composer/variants/agent/__tests__/AgentConversationControls.test.tsx src/renderer/components/composer/variants/agent/__tests__/LocalAgentModelControl.test.tsx`

 Renderer type check passed with `node_modules/.bin/tsrs --noEmit --fast -p tsconfig.web.json --composite false`.

Changed files passed `oxfmt --check`, `oxlint --deny-warnings` and `git diff --check`. Scope and documentation candidates were inspected with `pnpm change:scope --base cherry/main` and `pnpm docs:affected --base cherry/main` against the baseline above.

## Coverage limits

Chromium exercised the production Agent controls with fixture data on macOS. The packaged Windows app was outside this run.

| Before | After |
| --- | --- |
| ![Before](./baseline/selectable-model.png) | ![After](./candidate/selectable-model.png) |

| Before | After |
| --- | --- |
| ![Before](./baseline/locked-warning-workspace.png) | ![After](./candidate/locked-warning-workspace.png) |
