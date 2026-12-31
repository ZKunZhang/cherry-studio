# Regression verification for #31239

Baseline `fc223e6952c62b74ab467c46955ece97a93f252e`  
Candidate `839cbb61d260015918738bceaa5e74e20f2a688d`  
macOS arm64, Node 26.15.1, Electron 45.8.2 development build, isolated profile. The Swift 6.0 toolchain could not build the unrelated Swift 6.2 speech helper. The app ran through electron-vite with the JS contracts built.

## Replay

Start a capture at 100%, dismiss it, set interface scaling to 120% through app.adjust_zoom, then capture again. Compare the overlay viewport to the logical display size. For the Electron replay, a fixed onboarding image replaced the native monitor feed, screen permission and window enumeration were stubbed for that fixture, and the real pool, IPC and overlay renderer ran on both revisions. At 100% both reported 1470 × 956.

`pnpm test:main src/main/services/screenshot/__tests__/ScreenshotOverlayService.test.ts src/main/ipc/handlers/__tests__/screenshot.test.ts src/main/services/__tests__/ScreenshotChatService.test.ts` passed 106 tests. `pnpm test:renderer src/renderer/windows/screenshot/__tests__/CaptureOverlay.test.tsx` passed 2. Both new zoom cases failed on the baseline.

## Observations

Before — After a capture window returned to the pool, setting interface scaling to 120% shrank its viewport to 1225 × 796 CSS pixels on a 1470 × 956 display. The frozen desktop was clipped.

After — A reused screenshot overlay covers all 1470 × 956 logical pixels at 120% interface scaling.

The macOS replay covers overlay clipping. Windows 11 display mode changes and native desktop capture were not tested.

### Reused overlay at 120%

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
