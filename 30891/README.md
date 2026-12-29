# Verification for #28865

Baseline `618dbc80c2ba4a67e63ff10c63f6bd3350dae7e9` · PR head `7f5c859ffa93f323184d3e0d4c1dd76c68f1c41b`

## Scenario

At 240×128, print 121 rows of 235 € characters followed by TAILMARK. Compare with 80 rows. Both now return the same bounded suffix and one size omission marker.

**Before** — A completed command with about 85 KB still visible failed the single 64 KiB fingerprint read. Both Copy Output and Attach were disabled.

**After** — Large visible blocks remain verifiable and return the existing size-limited newest suffix. Overwrites still invalidate affected blocks.

## Checks

Seven baseline failures. 119 main and 3 renderer tests passed, including the production Ghostty WASM case, pruning, resize and same-write overwrite plus scroll. Chromium copied 40,956 bytes with TAILMARK intact.

```sh
node_modules/.bin/vitest run --project main src/main/services/terminal/utilityEntries/__tests__/TerminalBlockIndex.test.ts src/main/services/terminal/utilityEntries/__tests__/TerminalSearch.test.ts src/main/services/terminal/utilityEntries/__tests__/TerminalHost.test.ts src/main/services/terminal/utilityEntries/__tests__/TerminalHost.search.test.ts src/main/services/terminal/ghostty/__tests__/GhosttyTerminalCore.test.ts
node_modules/.bin/vitest run --project renderer src/renderer/components/terminal/__tests__/TerminalBlockControls.test.tsx
```

The changed files passed Oxfmt, Oxlint with warnings denied, and `git diff --check`. Type checks ran with `node_modules/.bin/tsrs --noEmit --fast -p tsconfig.node.json --composite false`. The scope, validation plan and documentation candidates were checked against the baseline.

## Environment and coverage

macOS arm64, Node 26.15.1. The real controls consumed exported WASM snapshots in Chromium. Attach was checked at the snapshot callback. No live shell PTY, Electron or composer insertion was exercised.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
