# Regression #28288

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `66a20f3c95b671b37524f1e22fd4dc2e87175c5d` on macOS arm64.

Switch the same failed knowledge row from Portuguese to English and compare the guidance with the settings label. Check current and historical failure strings and reindex errors.

**Before** — English guidance directed users to an OCR card that is labeled Local OCR.

**After** — English download instructions for missing OCR models now match the Local OCR card in Settings.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium compares i18next catalog output. Component tests cover the row and tooltip. No model download was attempted. No full Electron session was run.

## Checks

162 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/knowledge/panels/dataSource/__tests__/KnowledgeItemRow.test.tsx src/renderer/utils/__tests__/knowledgeError.test.ts src/renderer/pages/settings/DependenciesSettings/__tests__/LocalModelsSection.test.tsx
pnpm exec vitest run --project main src/main/features/fileProcessing/processors/localDocument/__tests__/handler.test.ts src/main/features/fileProcessing/config/__tests__/resolveProcessorConfig.test.ts src/main/features/knowledge/tasks/__tests__/reindexSubtreeJobHandler.test.ts
pnpm typecheck:web
pnpm typecheck:node
pnpm i18n:check
```
