# Regression #28389

Baseline `3b9e0d6ce228d1cd348e60c51b03a4a022ff8ffc` → tested head `0784edb95d63dce9c89e63bc26bacd75cf819c25` on macOS arm64.

Preview MCP-only packages for install and upgrade, then an empty package. Check the heading, alert, disabled confirmation and navigation. Repeat with valid Skills, mixed and Plugins packages.

**Before** — The Skills dialog offered to review a plugin even when the package was blocked.

**After** — The Skills dialog explains why a package without skills cannot be installed and directs MCP-only packages to Plugins.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chrome displays the English component DOM with fixture styles. Package previews use mocked IPC. No backend installation was performed. No full Electron session was run.

## Checks

34 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project renderer src/renderer/pages/extensions/__tests__/ExtensionsCenter.test.tsx src/renderer/components/extensions/__tests__/AddSubscriptionDialog.test.tsx
pnpm typecheck:web
```
