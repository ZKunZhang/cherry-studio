# PR #28169 review follow-up

Reviewed revision `126a6e490639310bf2ea542f30329b2321a8c067`. Tested revision `e1eb9d6ff6ef11102f9ca5139466d7b4b7fc07ef`.

MiniAppService now supplies regional URLs through the site schema. Changing the catalog region leaves visible and hidden Kling guests on their current page. Closing and reopening uses the new region.

Before the fix the guest source changed and the service lacked destination metadata. Both directions of the region switch now pass. The CN checks use the bundled preset, including seeding, SQLite, list and detail responses. Webview tests use simulated guest elements. No live Kling session was used.

| Before correction | Verified head |
| --- | --- |
| ![Failures](./before.png) | ![Passing checks](./after.png) |

Selected Vitest output, displayed in Chrome. The earlier product captures in the PR describe the original issue.

## Verification

152 focused tests passed on the tested revision.

```sh
pnpm exec vitest run --reporter=verbose --maxWorkers=2 src/renderer/components/MiniApp/__tests__/MiniAppTabsPool.test.tsx src/main/data/services/__tests__/MiniAppService.test.ts src/renderer/hooks/__tests__/useMiniApps.test.ts src/renderer/pages/miniApps/__tests__/MiniAppPage.test.tsx src/renderer/pages/miniApps/__tests__/MiniAppsPage.test.tsx src/renderer/pages/miniApps/components/__tests__/MiniAppPane.test.tsx src/renderer/hooks/__tests__/useMiniAppPopup.test.ts src/renderer/services/__tests__/WebviewRuntimeService.test.ts src/main/data/db/seeding/seeders/__tests__/miniAppSeeder.test.ts src/shared/data/presets/__tests__/builtinMiniAppCatalog.test.ts
pnpm typecheck:node
pnpm typecheck:web
```
