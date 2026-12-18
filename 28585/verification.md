# Gemini tool warnings

Baseline `947a46cdfe00639940c779a7abbc5977dd277e82`. Candidate `6b9eac05fbe6ebcc7c31beb8b21d8741e4104bdc`.

## Replay

Register an MCP tool named large_lookup on Schema Lab with a 170,000-character description on one string field and no references. Include working_lookup with a small valid schema. Send a Gemini request and open the notification drawer. Repeat with a missing reference on a different server to check how mixed failures are reported.

| Before | After |
| --- | --- |
| ![Internal alias and incorrect reference warning](before.png) | ![Server, original name and size or complexity limit](after.png) |

The production Google SDK adapter sent only working_lookup on both revisions. The intercepted request received an OK reply. The candidate names the skipped tool as Schema Lab: large_lookup. The mixed-failure test checks separate explanations in one notification and verifies the surviving MCP tool keeps its original wire ID.

## Checks

```sh
pnpm test:main src/main/ai/runtime/aiSdk/params/features/__tests__/toolSchemaCompatibility.test.ts src/main/ai/runtime/aiSdk/params/features/__tests__/toolSchemaCompatibility.parameterless.test.ts src/main/ai/runtime/aiSdk/params/__tests__/buildAgentParams.test.ts src/main/ai/tools/adapters/aiSdk/mcp/__tests__/mcpTools.metadata.test.ts
pnpm typecheck:node
pnpm i18n:check
pnpm docs:check
```

All 531 focused tests passed. Node type checking, locale validation and documentation checks passed. Two main and two renderer capture cases also passed. They used the real middleware and notification drawer, an intercepted Google fetch and a mocked notification data source. Chromium displayed the rendered drawer at 460 × 280 in English with the light theme. This evidence does not cover live Gemini, notification persistence or a full Electron session.
