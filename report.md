Tested head `7e7fb45d2d59617b719462fecdc99960af66599b` for #29997

# Paused native follow-ups after restart

Baseline `087d76e694cd9a661aa7971b91ce5b412b516009`.
Candidate is the PR change in `AgentSessionRuntimeService.ts`, `PiDurableRuntimeConnection.native.test.ts` and the existing bilingual queue note. The tested production diff adds the staged-follow-up condition to the active session's command refresh.

## Contract and cause

Issue #29997 and AC6 in `.agents/notes/implemented/feature/2026-11-26-pi-durable-queue.md` require a stopped, paused queue to remain available after app restart. Its inputs must resume once in order and a withdrawn input must remain absent.

The native inbox retained the inputs. A cold idle session did not create its connection, so its waiting order and pause state never reached the shared cache consumed by `NativeQueuedFollowups`. Opening the conversation only loaded the offline Pi skill catalog. The recovery policy introduced in #29742 deliberately keeps queued inputs from starting a host during boot. The repair retains that policy and reconnects when the user opens a conversation with staged inputs.

The native integration test starts a real SQLite-backed session, submits and stops a follow-up, destroys the service, deletes its process-local queue cache, initializes a fresh service and opens the conversation through `refreshSessionCommands`. It verifies that boot leaves the cache absent, opening restores the paused input, no second provider call happens before Resume, and Resume creates one completed reply for the original input.

## Replay

```sh
NO_PROXY='*' no_proxy='*' pnpm exec dotenv -- electron-vite build
NO_PROXY='*' no_proxy='*' pnpm test:e2e tests/e2e/smoke/piDurableTurnAuthority.test.ts -g 'keeps stopped follow-ups queued across restart' --reporter=list
pnpm test:main src/main/ai/runtime/piDurable/PiDurableRuntimeConnection.native.test.ts src/main/ai/agentSession/__tests__/AgentSessionRuntimeService.workspace.test.ts src/main/ai/agentSession/__tests__/AgentSessionRuntimeService.handoff.test.ts
```

Electron used macOS arm64, Node 26.15.1, pnpm 12.6.0, Electron 45.8.2 and the smoke fixture's isolated profile. All model traffic used the checked-in local mock HTTP server. The existing restart scenario creates three follow-ups, removes one, stops the active turn, sends a separate prompt while paused, exits the app, relaunches it, checks the queue and resumes it. The scenario checks request order, exactly one visible message per retained input, eight final stored rows with the expected reply status and content, no withdrawn input, and no unclaimed duplicate HTTP requests.

The baseline failed at the original Resume auto-send assertion on line 626. The candidate passed the unchanged complete scenario in 30.2 seconds. For the baseline image only, a temporary catch captured the exact main page after that assertion failed. The catch was removed. The candidate image is the existing scenario's capture after reopening and expanding the queue, immediately before Resume.

| Before | After |
| --- | --- |
| ![Before — reopened conversation has no queue](./before.png) | ![After — retained inputs and Resume are available](./after.png) |

Both images were opened and checked. They use the same isolated scenario, window size, theme and language. The scenario generates different session suffixes and avatar colors for each run.

## Fault evidence

The realistic fault is returning early after loading offline commands and omitting connection restoration for a session with staged durable inputs. Removing only `|| hasStagedFollowups` produced `undefined` instead of the paused original queue at the new integration test's cache assertion. With the condition present, 300 tests passed across three main-process files with one skipped. Scoped lint, format and documentation checks passed.

## Limits

Windows and Linux were not run locally. The repair does not alter native inbox persistence, admission, ordering or startup task recovery. This is a real Cherry Electron and native-runtime replay with a local provider, without a commercial-model quality claim.

## Final checks

The three explicit main test files passed 300 tests with one existing platform skip in 47.68 seconds. The new native integration regression passed with the repair and failed at the queue-cache assertion under the deliberate fault. The unchanged Electron restart scenario passed one test in 30.2 seconds. Scoped Oxlint and Oxfmt passed, `git diff --check` passed, bilingual pairing was recorded and checked, and `pnpm docs:check` exited successfully. `pnpm check --plan --base 087d76e694`, `pnpm docs:affected --base 087d76e694` and `pnpm change:scope --base 087d76e694` were inspected. The reference candidates continue to describe the existing queue contract. The existing bilingual queue note now explains the active-open restoration boundary.
