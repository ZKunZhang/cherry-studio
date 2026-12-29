# Verification for #26145

Baseline `618dbc80c2ba4a67e63ff10c63f6bd3350dae7e9` · PR head `c9bd0d41307dd9ff4eb77af34384bda3473a10eb`

## Scenario

Open each manager with one long filename and one short name. Tab from the first row checkbox. Focus now reaches the clipped name (412 px in 230 px), revealing its full text before Restore.

**Before** — Tab skipped clipped filenames in the local, S3 and WebDAV backup lists. Only pointer users could reveal the full name.

**After** — A clipped name receives keyboard focus and displays the full filename. Escape dismisses the tooltip. Short names add no tab stop.

## Checks

Three focus assertions failed on main. All 11 renderer tests passed across tooltip, selection and restore. Chromium also checked reverse Tab, hover, Escape and row actions.

```sh
node_modules/.bin/vitest run --project renderer src/renderer/components/__tests__/BackupManagers.tooltip.test.tsx
node_modules/.bin/vitest run --project renderer src/renderer/components/__tests__/BackupManagers.tooltip.test.tsx src/renderer/components/__tests__/BackupManagers.selection.test.tsx src/renderer/components/__tests__/BackupManagers.restore.test.tsx
```

The changed files passed Oxfmt, Oxlint with warnings denied, and `git diff --check`. Type checks ran with `node_modules/.bin/tsrs --noEmit --fast -p tsconfig.web.json --composite false`. The scope, validation plan and documentation candidates were checked against the baseline.

## Environment and coverage

macOS arm64, Node 26.15.1. Chromium used real components with fixture preload and service responses. No live storage, packaged Electron or screen reader was used.

| Before | After |
| --- | --- |
| ![Before](./local-before-keyboard.png) | ![After](./local-after-keyboard.png) |

| Before | After |
| --- | --- |
| ![Before](./s3-before-keyboard.png) | ![After](./s3-after-keyboard.png) |

| Before | After |
| --- | --- |
| ![Before](./webdav-before-keyboard.png) | ![After](./webdav-after-keyboard.png) |
