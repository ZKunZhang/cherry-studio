# Verification for #25724

Baseline `618dbc80c2ba4a67e63ff10c63f6bd3350dae7e9` · PR head `1fc9f31766e09392de8b36a1107f2e5e602eae9a`

## Scenario

With beta selected in a 15-folder history, press Enter then ArrowDown on Recent folders. Focus now reaches gamma. End scrolls to the final remove button. Left then Enter selects that folder.

**Before** — Opening recent folders focused the first entry. Arrow keys did not navigate the list and removing a row could lose focus.

**After** — The current directory gets initial focus. Arrow keys move between folders and their remove buttons. Selection restores focus to the trigger and deletion keeps focus on a surviving action.

## Checks

Two new regressions failed on main. All 9 renderer tests passed across the panel and local agent dialog.

```sh
node_modules/.bin/vitest run --project renderer src/renderer/components/localAgent/__tests__/TerminalConfigPanel.test.tsx src/renderer/pages/localAgents/components/__tests__/LocalAgentTerminalDialog.test.tsx
```

The changed files passed Oxfmt, Oxlint with warnings denied, and `git diff --check`. Type checks ran with `node_modules/.bin/tsrs --noEmit --fast -p tsconfig.web.json --composite false`. The scope, validation plan and documentation candidates were checked against the baseline.

## Environment and coverage

macOS arm64, Node 26.15.1. Chromium exercised the real panel with fixture directories. Consumer tests use mocked preferences. Disk persistence, Electron and screen readers were not exercised.

| Before | After |
| --- | --- |
| ![Before](./before-arrow-down.png) | ![After](./after-arrow-down.png) |
