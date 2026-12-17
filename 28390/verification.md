# Regression #28390

Baseline `3b9e0d6ce228d1cd348e60c51b03a4a022ff8ffc` → tested head `6a128558c8207e72cff2438b07349e5c30e337f5` on macOS arm64.

Select German and preview a package without skills and an MCP-only package. Compare both messages to the German sidebar label and check the installation and upgrade cases.

**Before** — German notices referred to Skills while the sidebar used Fähigkeiten.

**After** — German package rejection notices use Fähigkeiten to match the sidebar and keep the SKILL.md filename and Plugins destination intact.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The captures compare actual dialog text from mocked previews with the German catalog label. No full Electron session was run.

## Checks

42 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/extensions/__tests__/ExtensionsCenter.test.tsx src/renderer/pages/marketplace/__tests__/MarketplaceSkills.test.tsx
pnpm typecheck:web
pnpm i18n:check
```
