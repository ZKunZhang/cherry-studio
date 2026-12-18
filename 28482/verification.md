# Changes panel timeout verification

A workspace source remains pending after the five-second wait. The baseline displays “No changes yet”, even though it has not established that the workspace is empty. The candidate displays “Request timed out”. Both revisions accept the delayed source result afterward.

## Revisions and setup

- Baseline `947a46cdfe00639940c779a7abbc5977dd277e82`.
- Candidate `be6526d44d230b7bb4d8b6387fe15453fda5d928`.
- macOS arm64, Node 26.15.0, pnpm 12.6.0, Vitest 5.1.2 and local Playwright Chromium.
- Same English locale, light theme, 840 × 520 CSS-pixel panel and 2× screenshot scale.

## Replay and observations

The fixture uses the production `DiffReviewPanel` from each Git revision and the existing renderer test's plugin registry. The session source returns no scopes, while the workspace source returns a deferred promise. The fixture waits 5.4 seconds with real timers, then saves the rendered DOM. Chromium renders that DOM with the repository's Tailwind utilities and UI theme. After the capture, the fixture resolves the workspace source and asserts that its file view appears.

The selected fixture test passed once on each revision. The baseline captured `empty=true, timeout=false`. The candidate captured `empty=false, timeout=true`. The unchanged refresh control remains visible. Both screenshots were opened and inspected.

Run `pnpm test:renderer src/renderer/components/diff/__tests__/DiffReviewPanel.test.tsx` for the timer and recovery cases. All 22 candidate tests passed.

| Before at 5.4 seconds | After at 5.4 seconds |
| --- | --- |
| ![Empty state while pending](before.png) | ![Timeout while pending](after.png) |

## Coverage and limitations

These are component screenshots produced from the actual React render with controlled source responses. The source is a deferred fixture, so this run does not exercise Git IPC or a configured repository. `StyledDiffView` is the existing renderer-test substitute and is not visible in the captured pending state. The captured panel and UI primitives are production components.

An isolated Electron launch was attempted with its own profile and debug ports. Startup stopped before Electron launched because the system-speech helper requires Swift tools 6.2.0 while the installed tools are 6.0.3. No Electron instance or user profile was borrowed. The screenshot capture browser was closed after both images were saved. Desktop integration remains unverified by this capture.
