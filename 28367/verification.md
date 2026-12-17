# Regression #28367

Baseline `dd2e67ddd6b86d951c8a61f85ce827476a68f7c6` → tested head `9daeacede3e35666fd9e36b94551a4c2bc70a9f8` on macOS arm64.

Export a budget card between two paragraphs via the single-message and topic Notes actions. Check the Markdown passed to addNote for labels and values in reading order. Repeat with a card-only message and with an Agent card between an embedded image and prose. Check failed calls, unrelated tools, literal table cells rendered by markdown-it and exclusion from topic naming.

**Before** — Exporting a reply or a topic to Notes kept surrounding prose but silently dropped Inline UI results.

**After** — Markdown and Notes exports retain Inline UI cards, metrics, progress, tables, lists, chart values, badges and alerts. Copy uses the same text representation.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium presents captured Markdown passed to the mocked Notes writer. The service tests use a fixture topic and the real message text reader. No live Notes database or external destination was used. No full Electron session was run.

## Checks

279 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/utils/message/__tests__/find.test.ts src/renderer/services/__tests__/markdownImageExport.test.ts src/renderer/services/__tests__/ExportService.test.ts src/renderer/components/chat/messages/frame/__tests__/messageMenuBarActions.test.tsx src/renderer/components/chat/messages/hooks/__tests__/useMessageExportActions.test.tsx src/renderer/utils/__tests__/knowledge.test.ts src/renderer/utils/__tests__/export.test.ts
pnpm typecheck:web
```
