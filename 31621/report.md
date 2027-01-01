# Regression verification · [#31621](https://github.com/CherryHQ/cherry-studio/issues/31621)

fix(paintings): carry unsent drafts when moving tabs between windows

Baseline `8549a3733a6b489cfb4fc3c3edb8dfe915be44d1` · [Tested changes](https://github.com/ZKunZhang/cherry-studio/compare/8549a3733a6b489cfb4fc3c3edb8dfe915be44d1...09a3379987e6895e20f368feb5b0b14340f04bfc) at `09a3379987e6895e20f368feb5b0b14340f04bfc`.

## Expected result

Move the same drawing tab out and back, edit it between moves, and switch pages in each window. The latest edit or explicit clear must survive without changing another tab’s draft.

## Observations

180 renderer tests and 60 main-process tests passed. The three renderer files with subsequent test cleanup typing changes passed again (17 tests). Two distinct prompt pairs and a clearing case reproduced the stale return on the baseline and retained the final value with the fix.

| Before | After |
| --- | --- |
| ![Baseline observations](./before.png) | ![Fixed observations](./after.png) |

These screenshots show selected values captured from the regression runs. They show test output, not the packaged application. Fixture identifiers and timestamps can vary between runs.

## Reproduction

Type the first prompt, revisit the page and edit it again. Detach the tab with a fresh renderer cache, edit there, revisit and return to the original cache. Repeat with a second prompt and with the final prompt cleared. The independent tab retains its original draft. Reference images travel as bytes and MIME type. Failed conversion leaves the source open. A deferred Blob read and a separately deferred detach request verify that releasing the pointer early sends no move until the destination exists. Sending an early move or using stale release coordinates broke that check. Replacing the live snapshot with the cached value, ignoring clears, replaying sent drafts or accepting an acknowledgment from a different window broke the corresponding assertions.

For a baseline comparison, apply the regression tests alone to the baseline and run the focused case. Use the complete branch for the passing run. The screenshots include observations collected with temporary instrumentation during development. The checked-in assertions cover the behavior.

## Checks and scope

```sh
pnpm test:renderer src/renderer/components/layout/__tests__/TabsProvider.paintingDraft.test.tsx src/renderer/components/layout/__tests__/useTabDrag.test.tsx src/renderer/components/layout/__tests__/AppShellTabBar.test.tsx src/renderer/components/layout/__tests__/TabsProvider.test.tsx src/renderer/components/layout/__tests__/TabsProvider.persist.test.tsx src/renderer/components/layout/__tests__/SubWindowControls.test.tsx src/renderer/windows/subWindow/__tests__/SubWindowAppShell.test.tsx src/renderer/pages/paintings/hooks/__tests__/usePaintingDraft.test.tsx src/renderer/pages/paintings/__tests__/PaintingPage.draft.test.tsx src/renderer/hooks/tab/__tests__/useMainWindowNavigation.test.tsx
pnpm test:main src/main/services/__tests__/SubWindowService.test.ts src/main/services/__tests__/mainWindowNavigation.test.ts src/main/ipc/handlers/__tests__/tab.test.ts
pnpm typecheck:node
pnpm test:renderer src/renderer/components/layout/__tests__/TabsProvider.paintingDraft.test.tsx src/renderer/components/layout/__tests__/useTabDrag.test.tsx src/renderer/pages/paintings/hooks/__tests__/usePaintingDraft.test.tsx
pnpm typecheck:web
pnpm docs:check
pnpm change:scope --base cherryhq/main
pnpm docs:affected --base cherryhq/main
pnpm check --plan --base cherryhq/main
git diff --check
```

Scoped formatting and lint passed. The plan was inspected. Full-suite coverage is left to CI.

The screenshots show DOM values from the renderer integration harness. IPC and per-window cache boundaries are simulated. Native window dragging and packaged Electron were not exercised.
