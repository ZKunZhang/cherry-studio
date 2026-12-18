# MCP long-question dialog verification

The same long elicitation question overflows the baseline window. The candidate keeps the dialog within the viewport and allows scrolling to the question ending, required input, Cancel, and Confirm.

## Revisions and setup

- Baseline `947a46cdfe00639940c779a7abbc5977dd277e82`.
- Candidate `bf53e8e8f38ccbfc754c0801f37ff390ee9b64a3`.
- macOS arm64, Node 26.15.0, Chromium through the repository's Playwright dependency, English, light theme, device scale factor 1.
- Viewports 1200 × 889 and 480 × 600 CSS pixels, held identical between revisions.
- Browser component fixture using the actual `McpTaskRespondDialog`, actual `McpElicitationFields`, production Radix UI components, and generated production Tailwind/theme styles. The baseline component is loaded verbatim from Git with only its relative import relocated for the fixture. IPC submission is replaced with a local recorder.
- The question contains `Review this request. `, 70 repetitions of `Please read this explanation before approving.\n`, and `End of question.`. Its schema requires a string field named Ticket.

## Before and after

At 1200 × 889, the baseline dialog extends from y = −430.5 to y = 1319.5. The candidate extends from y = 16 to y = 873 and has a scrollable content height of 1750 pixels.

| Before | After |
| --- | --- |
| ![Overflow](before.png) | ![Bounded question](after.png) |

Scrolling to the bottom exposes the question ending and both actions. Filling Ticket with `OPS-42` and clicking Confirm calls `mcp.task.respond_input` with decision `accept`, top-level value `{ "ticket": "OPS-42" }`, and the matching per-request response.

![After — question ending and response controls reachable](after-scrolled.png)

At 480 × 600, the baseline extends from y = −575 to y = 1175. The candidate remains between y = 16 and y = 584. Submission succeeds with the same value.

| Before | After |
| --- | --- |
| ![Overflow](before-narrow.png) | ![Bounded question](after-narrow.png) |

![After — narrow window response controls after scrolling](after-scrolled-narrow.png)

All six screenshots were opened and inspected before publication. They contain synthetic fixture data only.

## Replay and checks

Open the same single-question fixture at each size, check the top and bottom of the dialog, scroll to the last line, enter OPS-42 and confirm. Compare the submitted payload with the values above.

```sh
pnpm change:scope --base 947a46cdfe
pnpm test:renderer src/renderer/components/mcp/__tests__/McpTaskRespondDialog.test.tsx
```

The capture script visits the baseline and candidate, measures dialog bounds, captures both viewports, scrolls to Confirm, fills Ticket, and records the submitted payload. Detailed measurements are retained in `observations.log`. The explicit renderer test file passes both tests. Change scope contains only the dialog and its test.

## Coverage and limits

These captures verify the browser rendering and response interaction of the production component using a synthetic elicitation fixture. Electron launch was blocked because the installed Electron 45.2.2 package had no downloaded executable, and its automatic download failed with `TypeError: fetch failed`. No Electron instance was started. The captures therefore do not establish an end-to-end background MCP task or real IPC delivery. The fixture server and Chromium processes used for capture were stopped afterward.
