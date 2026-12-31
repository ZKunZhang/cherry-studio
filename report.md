# Regression verification for #31267

Baseline `fc223e6952c62b74ab467c46955ece97a93f252e`  
Candidate `5be4bd6c5ec98ab9c516de43547ef41ada398565`  
macOS arm64, Node 26.15.1, Electron 45.8.2 development build, isolated profile. The Swift 6.0 toolchain could not build the unrelated Swift 6.2 speech helper. The app ran through electron-vite with the JS contracts built.

## Replay

Open Settings → Local Models → Discover. Replay a Qwen3.5 4B catalog with Q4_0 ready and recommended Q4_K_M in download_failed state. Inspect the row, the recommended variant and the installed variant in Local. The Electron fixture supplies the catalog and cached status with isolated model IDs. On both revisions Local exposes Use model for Q4_0.

`pnpm test:renderer src/renderer/pages/settings/DependenciesSettings/__tests__/LocalModelsSection.test.tsx` passed 71 tests. `pnpm test:renderer src/renderer/hooks/__tests__/useLocalModel.test.ts` passed 7. The new regression failed on the baseline. It also checks download progress, remounting and the state after removing the installed variant.

## Observations

Before — A failed download of the recommended Q4_K_M variant replaced the Ready status of a model series with an installed Q4_0 variant.

After — Discover keeps the series Ready and the failed variant still offers Retry in its details.

The replay exercises the renderer with fixture status. No model weights were downloaded and no inference was run.

### Discover series status

| Before | After |
| --- | --- |
| ![Before](./before/discover.png) | ![After](./after/discover.png) |

### Failed variant still offers Retry

| Before | After |
| --- | --- |
| ![Before](./before/failed-variant.png) | ![After](./after/failed-variant.png) |
