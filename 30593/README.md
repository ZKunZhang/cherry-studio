# Regression check for #30593

Baseline `5950ac65888c56fe650e5e1b7b96127e79173980` · Candidate `f18c2043ea6002860ecbafd6e139c548743523ae`

macOS arm64, Node 26.15.1, Vitest renderer project and Playwright Chromium. The comparison uses isolated production components with fixture data.

## Replay

Switch from a local LFM topic to a DeepSeek topic under the same assistant, send without reselecting, then switch back and send again. Check both the selected model and the outgoing model ID.

**Before** — Switching topics under one assistant could initialize the composer with the previous topic’s model and send the next message to that model.

**After** — The composer restores the destination topic’s last reply model in both directions and uses it for the next send.

## Automated checks

305 tests passed in three files. Restoring the old provider caused the send assertion to receive model B instead of A.

 `node_modules/.bin/vitest run --project renderer src/renderer/components/composer/variants/__tests__/ChatComposer.test.tsx src/renderer/pages/home/__tests__/ChatContent.test.tsx src/renderer/pages/home/__tests__/ChatComposerSlot.test.tsx`

 Renderer types passed with `node_modules/.bin/tsrs --noEmit --fast -p tsconfig.web.json --composite false`.

Changed files passed `oxfmt --check`, `oxlint --deny-warnings` and `git diff --check`. Scope and documentation candidates were inspected with `pnpm change:scope --base cherry/main` and `pnpm docs:affected --base cherry/main` against the baseline above.

## Coverage limits

The test checks the ChatHomeComposer send payload. Chromium displays the real provider and selection hook in a test harness. No live provider or packaged desktop request was made.

| Before | After |
| --- | --- |
| ![Before](./baseline.png) | ![After](./candidate.png) |
