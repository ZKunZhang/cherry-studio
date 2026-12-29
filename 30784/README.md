# Regression check for #30784

Baseline `5950ac65888c56fe650e5e1b7b96127e79173980` · Candidate `9d0f83d9ad166da1aed13fa7076d8368f2b50459`

macOS arm64, Node 26.15.1, Vitest renderer project and Playwright Chromium. The comparison uses isolated production components with fixture data.

## Replay

Collapse the sidebar, hide bubble message headers and click the visible topic title. Cancel, reopen and save a new name. Repeat with Enter after remounting. The browser comparison shows the first click.

**Before** — With bubble headers hidden, clicking the visible topic title did nothing.

**After** — The title opens the existing rename dialog by mouse or keyboard with either header setting.

## Automated checks

28 tests passed across three files. Two hidden-header checks failed on the original code.

`node_modules/.bin/vitest run --project renderer src/renderer/pages/home/__tests__/Chat.test.tsx src/renderer/components/chat/shell/__tests__/ConversationIdentityCapsule.test.tsx src/renderer/pages/agents/__tests__/AgentChatWorkspaceIdentity.test.tsx`

Changed files passed `oxfmt --check`, `oxlint --deny-warnings` and `git diff --check`. Scope and documentation candidates were inspected with `pnpm change:scope --base cherry/main` and `pnpm docs:affected --base cherry/main` against the baseline above.

## Coverage limits

The browser ran Chat, the capsule and the rename dialog with a fixture shell and data hooks. The update payload was checked locally. Desktop database persistence was outside this run.

| Before | After |
| --- | --- |
| ![Before](./before-after-click.png) | ![After](./after-after-click.png) |
