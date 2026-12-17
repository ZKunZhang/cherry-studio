# Regression #28310

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `4e4390a15e367b5afea12066e551834ae464a11e` on macOS arm64.

Generate and stream a turn with one working tool and a second tool containing 8 or 250 nested references. At 8 the SDK sends both. At 250 the SDK previously aborted conversion and now sends the working tool, reports the omission and returns the fixture reply. Also check expanded metadata limits and a 10,000-value numeric enum removed before conversion.

**Before** — One Gemini tool with many repeated nested references could abort a turn before the request reached the provider.

**After** — Gemini skips an over-budget tool and continues with the remaining tools.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium shows captured SDK test results. HTTP and notification boundaries use fixtures. No live Gemini request was made. No full Electron session was run.

## Checks

192 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project main src/main/ai/runtime/aiSdk/params/features/__tests__/toolSchemaCompatibility.test.ts src/main/ai/runtime/aiSdk/params/features/__tests__/toolSchemaCompatibility.parameterless.test.ts --reporter=verbose
pnpm typecheck:node
pnpm docs:check
```
