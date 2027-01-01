# Regression verification for #31622

Baseline `decbb03edf88039d0dc889086cbfac0f485e8a77` with the focused regression test applied. Candidate `44a3ccb45dbb4377afeb97dbbac7c5983c851107`. macOS arm64, Node 26.15.1, pnpm 12.6.0.

10 of 18 new cases failed on the baseline. All 182 focused and consumer tests passed after the fix. Both languages returned versions 1.1.0 and 1.0.0 on first and subsequent loads.

## Replay

Run `pnpm test:main src/main/features/plugins/__tests__/officialListing.test.ts src/main/features/plugins/__tests__/officialDownload.test.ts src/main/features/plugins/__tests__/PluginManagerService.test.ts` after building workspace prerequisites. The first two suites passed 36 tests. The manager suite passed 146 on rerun after building remote-protocol. The new suite validates both languages with the release CLI before loading the same files. Deliberate faults in fence, ordering and missing-note handling failed their corresponding assertions. Scoped Oxlint, Oxfmt, diff, docs:affected and check --plan were checked.

## Evidence

Put a triple-backtick block containing ## Template heading inside a four-backtick Markdown fence in 1.1.0, followed by 1.0.0. The baseline parser threw and the client omitted the notes. The fixed parser kept the example intact. Render each result with the same light theme and 520 × 750 Chromium viewport. The baseline has only the fixture title. The candidate shows both versions.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

## Scope

The production listing client used controlled registry and file responses. The visual comparison uses the real PluginChangelogPreview in Chromium with parser results and a fixture title. No live registry or full desktop session was used.
