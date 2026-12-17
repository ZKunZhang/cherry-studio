# Regression #28387

Baseline `3b9e0d6ce228d1cd348e60c51b03a4a022ff8ffc` → tested head `31993bf68575b642f4a76a3f271dd184aad5ba4f` on macOS arm64.

Serve HTML on a recorded loopback port. Check the first title when a second title disagrees, title markup inside scripts, templates and SVG, body titles, named and numeric spaces, ordinary CodeBuddy and WorkBuddy titles and service ownership on shutdown.

**Before** — Discovery could reuse an unrelated page with a title in a template or script and miss a WorkBuddy Code page with encoded spaces.

**After** — Local Agents recognizes WorkBuddy Code by the first HTML document title, including encoded spaces, and ignores misleading titles in templates, SVG and scripts.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The captures show selected HTTP service tests. Five cases failed in the initial 13-test run. The final 15-test run adds SVG and body coverage. No live WorkBuddy installation was used. No full Electron session was run.

## Checks

98 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run src/main/services/__tests__/CodeBuddyWebUiService.test.ts src/renderer/pages/localAgents/components/__tests__/LocalAgentDirectory.test.tsx
pnpm typecheck:node
```
