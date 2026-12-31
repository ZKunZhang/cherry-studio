Tested head `1f008b879a64a1842f0e1a3d0b3d84101ff39d8e` for #31308

# Claude Code on-demand acquisition verification

Baseline `087d76e694cd9a661aa7971b91ce5b412b516009`. Candidate is the tested commit above. The product change removes the startup hook that called `ensure()`.

Environment was macOS arm64, Node 26.15.1, pnpm 12.6.0, Electron 45.8.2 development build, English and light theme. Each Electron run used a separate empty profile. The existing speech contracts were built without the unrelated native Swift speech helper.

## Regression and observed behavior

Start Cherry Studio with no installed managed Claude runtime, and do not open a Claude agent. Read `ai.claude_code.binary.status` after the welcome screen is ready.

The baseline attempted both configured registry downloads and reached `phase=error, error=network`. The candidate remained `phase=missing` with zero acquisition attempts. A temporary fixture returned HTTP 503 at the runtime tarball fetch boundary, and the region lookup was replaced with a fixed non-China result on both revisions. This prevented a large CLI download and geolocation. The normal startup lifecycle, service state machine, staging cleanup, renderer, and IPC ran on both revisions. The fixture was removed from the final source.

The screenshot badge is a capture annotation of the actual IPC result. It is not application UI. No Claude agent was opened before either capture.

| Before | After |
| --- | --- |
| ![Before — startup attempted runtime acquisition without a Claude agent](./before.png) | ![After — runtime stays missing until requested](./after.png) |

On the candidate, an explicit `ai.claude_code.binary.ensure` request moved `missing → downloading → error`. Another ordinary ensure preserved the cached error. An explicit `ai.claude_code.binary.retry` started a second acquisition and returned a network error from the same offline fixture. The two acquisitions generated four registry attempts in total. This confirms the real IPC routes still trigger acquisition and retry, without silently retrying a cached failure.

Successful installation, artifact verification, restart reuse, source fallback, shutdown abort, and retry failures were exercised separately by service tests using a small tarball fixture. No production Claude binary was downloaded or run, and no real provider session was started. Windows and Linux interactive behavior were not measured.

## Checks

- `pnpm test:main src/main/ai/runtime/claudeCode/__tests__/ClaudeCodeBinaryService.test.ts src/main/ai/runtime/claudeCode/__tests__/ClaudeCodeRuntimeDriver.validateSession.test.ts src/main/services/cliHost/__tests__/CodeCliService.test.ts src/main/services/cliHost/__tests__/LocalAgentInstallService.test.ts` passed 230 tests in four files.
- `pnpm test:renderer src/renderer/pages/agents/__tests__/ClaudeCodeDownloadStatus.test.tsx src/renderer/pages/agents/__tests__/AgentComposerSlot.test.tsx` passed 9 tests in two files.
- Final fixture-free `pnpm test:main src/main/ai/runtime/claudeCode/__tests__/ClaudeCodeBinaryService.test.ts` passed 36 tests.
- Changed-file Oxfmt, Oxlint with warnings denied, `git diff --check`, the paired-note check and `pnpm docs:check` passed.
- `pnpm check --plan --base 087d76e694`, `pnpm docs:affected --base 087d76e694`, and `pnpm change:scope --base 087d76e694` completed. Documentation candidates were inspected. They describe prompts, session/fork behavior, MCP and architecture, and do not promise eager runtime installation, so those references did not need changes. The bilingual implemented bug-fix note records the lifecycle and cleanup decision, and its sidecar is current.

## Fault evidence

The independent contract is issue #31308's observed unused-runtime download and requirement to acquire only on demand. The plausible fault is the existing `onAllReady() { this.ensure() }` hook. With that hook present, the new test fails at `expect(service.getStatus().phase).toBe('missing')` because the actual phase is `downloading`. Removing it makes the test pass, while the same test still installs the verified fixture after an explicit `ensureExecutable()`. It also asserts that startup neither created acquisition staging entries nor invoked the geolocation or fetch boundaries.

## Replay

Use a clean isolated profile with the baseline, start the normal development Electron instance, and read the runtime status through the renderer IPC facade before opening any agent. Repeat with the candidate and a separate empty profile. For bounded offline verification, replace only `regionService.isInChina(signal)` with `false`, and the runtime's `net.fetch` response with `new Response('verification offline fixture', { status: 503 })`. Log each substituted tarball request. The `startup.mjs` and `demand.mjs` replay modules capture the status and assert the transitions described above.

The candidate keeps cleanup of older runtime versions in the existing explicit ensure/install path. Cleanup no longer runs merely because the application started.
