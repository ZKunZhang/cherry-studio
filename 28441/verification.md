# Selection action back-to-bottom control

Baseline `947a46cdfe00639940c779a7abbc5977dd277e82` and candidate `613b1e88974414d8ff0679d312fb4e04d36fff48` were exercised with the same long synthetic explanation in Chromium on macOS, Node 26.15.0, light theme and English. The candidate changes only `ActionWindow.tsx`, replacing its `bottom-8` wrapper offset with `bottom-5`. `StreamFollow` already adds `bottom-3`, so the combined offset is the footer's 32px height.

The fixture imports the actual ActionWindow, StreamFollow, WindowFooter and UI primitives, with production Tailwind and theme. A synthetic long result replaces model generation. Window initialization, preferences, platform selection, toast and IPC have local adapters. There is no external model request or native window.

## Scenario and result

The native minimum 300×200 window at 200% zoom has an equivalent renderer viewport of 150×100 CSS pixels. The fixture checks that size, then 300×200 CSS pixels for 100%, then repeats 150×100. Device scale factor 2 supplies legible screenshot pixels without changing CSS geometry. This models the available renderer area and does not verify Electron's native zoom IPC.

At 150×100 the baseline button spans y=23..51 while its clipping ancestor begins at y=27. The topmost pixel misses the button. The candidate button spans y=35..63 and the footer begins at y=63, so the control is fully above the footer. Its upper edge and center both receive pointer hits. Clicking each position reaches the true bottom of the scroll container. The 300×200 case and repeated 150×100 case also pass. The baseline fails the upper-edge hit in each small viewport.

| At the equivalent 200% viewport | Before | After |
| --- | --- | --- |
| Same long explanation, scrolled upward | ![Clipped top of button](before-150.png) | ![Complete button above footer](after-150.png) |

| At the equivalent 100% viewport | Before | After |
| --- | --- | --- |
| Same explanation | ![Original position](before-300.png) | ![Control above footer](after-300.png) |

All four screenshots were opened and inspected. They contain synthetic text only.

## Replay and checks

From the worktree, use Node 26.15.0 and the locked dependencies.

```sh
pnpm test:renderer src/renderer/windows/selection/action/__tests__/ActionWindow.test.tsx src/renderer/components/StreamText/__tests__/StreamText.test.tsx
pnpm exec oxlint --deny-warnings src/renderer/windows/selection/action/ActionWindow.tsx
pnpm exec oxfmt --check src/renderer/windows/selection/action/ActionWindow.tsx
pnpm docs:affected --base 947a46cdfe
```

Both test files passed all 10 tests. The browser capture assertions, scoped lint, formatting and `git diff --check` passed. The five candidate architecture/testing documents describe structural and testing rules and require no semantic update for this offset correction.

## Limits

The run establishes actual browser layout and click behavior of the production positioning chain. It does not establish native window minimum sizing, real Electron zoom IPC, or model execution. Electron startup in this environment is already blocked by the speech helper's Swift 6.2 requirement with Swift 6.0.3 installed. No Electron instance or user data was touched. The fixture's browser and server were stopped after capture.
