# Regression verification for #31299

Baseline `fc223e6952c62b74ab467c46955ece97a93f252e`  
Candidate `0b4916fdfd4b457591be211f55503f437bcba3ea`  
macOS arm64, Node 26.15.1, Electron 45.8.2 development build, isolated profile. The Swift 6.0 toolchain could not build the unrelated Swift 6.2 speech helper. The app ran through electron-vite with the JS contracts built.

## Replay

In Extensions, open Add → Install package → Browse skill registries and search skills.sh for `byted-web-search`. Both Electron runs replayed the same public search response. Before, the first result (56,734 installs) reached the real installer and failed for `skills.volces.com/byted-web-search`. After, `bytedance/agentkit-samples/byted-web-search` (636 installs) appeared first.

`pnpm test:renderer src/renderer/utils/__tests__/skillSearch.catalog.test.ts src/renderer/utils/__tests__/skillSearch.test.ts src/renderer/utils/__tests__/skillSearch.timeout.test.ts src/renderer/components/resourceCatalog/dialogs/skill/__tests__/SkillMarketplaceDialog.test.tsx` passed 51 tests. `pnpm test:main src/main/ai/mcp/servers/__tests__/skills.test.ts src/main/features/plugins/skills/__tests__/skillRemoteSource.test.ts` passed 76. `pnpm test:shared src/shared/utils/__tests__/skillMarketplace.test.ts` passed 42. The two new cases failed on the baseline.

## Observations

Before — Searching for byted-web-search exposed a site-hosted result with an Install button. Clicking it produced an invalid identifier error.

After — Search and browse omit unsupported site-hosted IDs and retain repository-backed results and pagination.

The replay verified result selection and baseline rejection. It did not install a remote repository.

### Online skill search

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
