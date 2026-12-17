# Regression #28331

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → candidate `20509835e79b3112e7f7c1be9ff0ff5d42e2b55f`. macOS arm64, Node 26.15.0, focused Vitest suites and isolated Chromium evidence.

## Replay

Compare local catalog entries named `skill-mcv-origin-deadbeef` and `skill-system-mcv-origin-deadbeef` with the namespace set to the plugin ID. Check the cards, details and Marketplace filter. A system import with discovery namespace `codex` still shows System. Filesystem scope remains independent.

**Before** — Local folder skills whose names looked like generated wrapper IDs could be labeled Marketplace or System import.

**After** — Local folder skills keep their local source label and stay out of Marketplace even when their names resemble generated IDs.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The comparison shows classifier outputs. Renderer tests use fixture catalog entries and exercise the display and filters. No installation on a user profile was performed. The images are Chromium views of captured function outputs, not application screenshots. No full Electron run.

## Candidate checks

105 focused tests passed. Type checks below passed.

```sh
pnpm exec vitest run --project shared src/shared/utils/__tests__/pluginClassification.test.ts
pnpm exec vitest run --project renderer src/renderer/components/resourceCatalog/catalog/__tests__/ResourceGrid.test.tsx src/renderer/pages/extensions/skills/__tests__/SkillDetails.test.tsx src/renderer/pages/extensions/skills/__tests__/SkillsSettings.test.tsx src/renderer/pages/extensions/__tests__/ExtensionsCenter.test.tsx
pnpm typecheck:web
pnpm typecheck:node
```
