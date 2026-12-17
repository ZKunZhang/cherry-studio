# Regression #28413

Baseline `28ebd7981d34d9b7ea1bd9163d9a44940ec745f5` → tested head `417f52ed563540447fb3127d3265664c82fc2827` on macOS arm64.

Show a 2714-character unbroken model ID at 1440×889 and 360×889. Before the change the bottom was at 1314 and 1834 pixels respectively. Afterward it was at 839 in both windows. Tab and End reached the final characters while Close stayed visible. Short notifications retained their 420×54 and 328×54 sizes.

**Before** — A 2714-character model ID extended the notification below the window with no way to view the tail.

**After** — Long notifications scroll within the window so the end of the message and the close button stay accessible.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The narrow screenshots use the actual ToastViewport in standalone Chrome with the UI theme and Tailwind CSS. The keyboard check used a persistent test toast. No full Electron session was run.

## Checks

43 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm test:pkg:ui packages/ui/src/components/primitives/__tests__/toast.test.tsx
pnpm changeset:check --base 28ebd7981d34d9b7ea1bd9163d9a44940ec745f5
pnpm docs:check
pnpm test:renderer src/renderer/services/__tests__/toast.test.ts src/renderer/windows/main/hooks/__tests__/useCherryCloudSubscriptionReminder.test.tsx
```
