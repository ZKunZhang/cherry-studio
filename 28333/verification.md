# Regression #28333

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `c9d8731bde3a11cfdb89fff68b00bef1eeb06042` on macOS arm64.

Hover a 786-character path for a 9,900,000-byte file in a 960 × 600 viewport. The top moved from −78 to 123 px and height from 597 to 396 px. Wheel scrolling reached the end. Eight Chromium cases included short paths, a centered trigger and a 640 px window.

**Before** — A long attachment tooltip started 78 px above a 960 × 600 window.

**After** — Long attachment tooltips stay within the window and scroll to reveal the full path.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium ran FileComposerToken and the production tooltip styles with supplied metadata. File selection and upload were outside the harness. No full Electron session was run.

## Checks

107 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm test:renderer src/renderer/components/composer/__tests__/ComposerToken.test.tsx src/renderer/utils/__tests__/file.test.ts
pnpm typecheck:web
```
