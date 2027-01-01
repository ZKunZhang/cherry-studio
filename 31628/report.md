# Regression verification for #31623

Baseline `decbb03edf88039d0dc889086cbfac0f485e8a77` with the focused regression test applied. Candidate `d97feda8fff64f5d6cc0f52fd6bd1b333382c1ba`. macOS arm64, Node 26.15.1, pnpm 12.6.0.

Four regression cases failed on the baseline. All 155 tests across three renderer suites passed on the fix. The Chromium component replay showed the path next to the unchanged output.

## Replay

Run `pnpm test:renderer src/renderer/components/chat/messages/tools/__tests__/MessageMetaTool.test.tsx src/renderer/components/chat/messages/tools/__tests__/AgentToolRenderer.test.tsx src/renderer/components/chat/messages/tools/frame/__tests__/ToolPartRenderer.test.tsx`. The focused suite checks two paths, alias-only calls and conflicting or empty arguments after reconstructing the saved view. Dropping alias support made its control fail. Restoring it returned the run to 155 passes. Scoped Oxlint, Oxfmt, git diff --check, pnpm check --plan --base cherryhq/main and pnpm docs:affected --base cherryhq/main completed.

## Evidence

Playwright Chromium, light theme, 520 × 750 viewport. Mount MessageMetaTool for a completed read_note call with arguments.path set to /work/notes/first.md and the inline output shown below. Click the tool header. The baseline only showed Output. The candidate also shows Arguments and the expected path.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

## Scope

The browser replay mounts the production component with a completed call fixture and isolated preview and message contexts. It does not contact a live MCP server or exercise database persistence. The desktop build was blocked by Swift 6.0.3 versus the speech helper’s 6.2 requirement.
