# Regression #28298

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `57a676a51217ec149293c48fc2548a98f706f936` on macOS arm64.

Open a standalone SKILL.md review in English, switch to Italian, then back to English. Compare the title, description and counted section heading.

**Before** — The Italian skill review used both competenza and Skill in the same dialog.

**After** — The Italian skill review now uses Competenze for the skills section.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium shows the component test DOM using the real locale and a simulated preview response. No full Electron session was run.

## Checks

42 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/extensions/__tests__/ExtensionsCenter.test.tsx src/renderer/pages/marketplace/__tests__/MarketplaceSkills.test.tsx
pnpm typecheck:web
pnpm i18n:check
```
