# Avatar emoji selection cancellation

Baseline `947a46cdfe00639940c779a7abbc5977dd277e82` and candidate `c5382b9056798a848e8773d8a934348d1de45d1c` were exercised with the same Chromium scenario on macOS, Node 26.15.0, a 900 × 700 viewport, English, and the light theme.

The standard Electron launch was attempted with an isolated profile. It stopped before launching because the Apple speech helper requires Swift tools 6.2.0 while this machine has 6.0.3. These captures therefore show a browser component fixture. It loads the unchanged production `UserProfileEditor`, Radix menu/popover, lazy `EmojiPicker`, English catalog, and production Tailwind/theme styles. Preferences, avatar storage, IPC, image cropping, and logger are isolated fixture adapters. No persisted avatar upload or Electron integration is claimed.

## Replay and result

The following steps use the same synthetic profile in separate browser contexts.

1. Open the avatar menu and choose Emoji Picker with Enter. Wait for its actual Search input, which warms the lazy picker, then close it with Escape.
2. Reopen the avatar menu. Focus Emoji Picker, press Enter, and immediately press Escape while its real 100 ms CSS exit animation is active.
3. Wait one second and inspect whether the Search input reappeared.

Baseline reopened the picker after cancellation. Candidate kept it closed and returned focus to the avatar. The script asserts both outcomes. The exact observations are in `observations.json`. Both captures include a pointer-inert, accessibility-hidden key annotation.

| Before | After |
| --- | --- |
| ![Picker reopens](before.png) | ![Picker stays closed](after.png) |
| [Before recording](before.webm) | [After recording](after.webm) |

`pnpm test:renderer src/renderer/components/__tests__/UserProfileEditor.test.tsx src/renderer/pages/settings/__tests__/ProfileSettings.test.tsx` passed all 12 tests.

The screenshots and a frame from each recording were visually inspected. They contain only the synthetic Demo user fixture. No private profile, token, conversation, or local path appears in the captures.

## Cleanup and coverage

No Electron PID or CDP target was created. The task-owned Vite server and browser contexts were stopped after capture. The scratch fixture is untracked and the candidate source and commit were left unchanged. Native Electron behavior remains unverified because of the Swift prerequisite.
