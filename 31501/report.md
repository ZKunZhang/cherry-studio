# Regression verification · [#31501](https://github.com/CherryHQ/cherry-studio/issues/31501)

fix(plugin-installer): preserve enablement across interrupted Git migration

Baseline `8549a3733a6b489cfb4fc3c3edb8dfe915be44d1` · [Tested changes](https://github.com/ZKunZhang/cherry-studio/compare/8549a3733a6b489cfb4fc3c3edb8dfe915be44d1...45593046f2e032e1c01a0693c8e3c506d178374e) at `45593046f2e032e1c01a0693c8e3c506d178374e`.

## Expected result

Interrupt preparation, close and reopen SQLite, and start a fresh plugin manager. Git must activate and serve an RPC. Explicit disable and uninstall must survive a restart.

## Observations

218 tests across three main-process files passed. The reopened manager previously left Git dormant. It now activates the fixture and serves the expected release RPC.

| Before | After |
| --- | --- |
| ![Baseline observations](./before.png) | ![Fixed observations](./after.png) |

These screenshots show selected values captured from the regression runs. They show test output, not the packaged application. Fixture identifiers and timestamps can vary between runs.

## Reproduction

Start with enabled builtin.vcs. The test uses a signed fixture package and a migrated WAL database, stops the manager during preparation, closes the database and rebuilds the services. The manual enable control succeeds on both builds. Restoring the disabled migration value broke recovery. Forcing enablement broke the disable case. Ignoring the retired flag broke the uninstall case. Each fault was removed. The public catalog and packaged Electron lifecycle were not exercised.

For a baseline comparison, apply the regression tests alone to the baseline and run the focused case. Use the complete branch for the passing run. The screenshots include observations collected with temporary instrumentation during development. The checked-in assertions cover the behavior.

## Checks and scope

```sh
pnpm test:main src/main/features/plugins/__tests__/PluginManagerService.test.ts src/main/features/plugins/__tests__/officialTrust.test.ts src/main/services/plugins/__tests__/PluginRegistryService.test.ts
pnpm exec oxlint --deny-warnings src/main/features/plugins/package/official/OfficialInstaller.ts src/main/features/plugins/__tests__/PluginManagerService.test.ts
pnpm change:scope --base cherryhq/main
pnpm docs:affected --base cherryhq/main
pnpm check --plan --base cherryhq/main
git diff --check
```

Scoped formatting and lint passed. The plan was inspected. Full-suite coverage is left to CI.

This prevents new interrupted migrations. Users already affected by an older build still need to enable Git manually, since the saved rows cannot distinguish that state from a deliberate disable.
