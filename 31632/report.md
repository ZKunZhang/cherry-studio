# Regression verification for #31620

Baseline `decbb03edf88039d0dc889086cbfac0f485e8a77` with the focused regression test applied. Candidate `6c37dbd65fc2959236092b7b857ec0ad86783e47`. macOS arm64, Node 26.15.1, pnpm 12.6.0.

The baseline lost the note and left both histories at 1.0.0 with manifests at 1.1.0. The fixed CLI validated at 1.1.0 with both notes present. All 28 tests in three plugin suites passed.

## Replay

Run `pnpm test:plugins packages/plugin-cli/tests/version.test.ts packages/plugin-cli/tests/publish.test.ts packages/plugin-cli/tests/vite.test.ts`. The generated-project fixtures use local CLI and Changesets dependencies. Disabling rollback reproduced a missing Chinese changelog and advanced versions during the injected replacement failure. Restoring rollback passed both staging and commit fault tests. Also passed `pnpm --filter @cherrystudio/plugin-cli typecheck`, scoped Oxlint and Oxfmt for source and tests, `pnpm changeset:check --base cherryhq/main` and `pnpm docs:check`.

## Evidence

Generate alice.notes with --changesets, indent both old version headings by two spaces, add a minor changeset with English and Chinese sections, then run pnpm run version:plugin and validate again. The excerpts show command status, manifest versions, pending file presence, changelog headings and final validation status. The CLI also passed the fenced example replay.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

## Scope

This affects newly generated Changesets templates. Existing generated projects are not rewritten. The rollback covers caught filesystem errors, with no claim of crash atomicity. Tests ran on macOS only.
