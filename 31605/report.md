# Regression verification · [#31605](https://github.com/CherryHQ/cherry-studio/issues/31605)

fix(agent-runtime-codex): restore effort selection for gateway models

Baseline `8549a3733a6b489cfb4fc3c3edb8dfe915be44d1` · [Tested changes](https://github.com/ZKunZhang/cherry-studio/compare/8549a3733a6b489cfb4fc3c3edb8dfe915be44d1...869505f59f7b248e09f85ba100ec72d1fe23652b) at `869505f59f7b248e09f85ba100ec72d1fe23652b`.

## Expected result

Both provider:model and provider:group/model should expose the advertised options. Choosing persistent must send that effort on turn/start while retaining the routed model.

## Observations

44 package tests and 18 renderer tests passed. The Codex consumer filter passed 38 tests and failed two browser MCP tests with EISDIR. Both failures reproduced with the baseline implementation.

| Before | After |
| --- | --- |
| ![Baseline observations](./before.png) | ![Fixed observations](./after.png) |

These screenshots show selected values captured from the regression runs. They show test output, not the packaged application. Fixture identifiers and timestamps can vary between runs.

## Reproduction

An isolated Codex CLI 0.180.0 app-server advertised low through persistent for gpt-6.3-astra via model/list and preserved the grouped model and ultra on thread/start. The package tests use a local protocol peer to inspect Cherry’s session descriptor and turn/start request. Before the change both routed cases lacked thoughtLevel. Accepting ambiguous matches deliberately broke the ambiguity test. The two failing consumer tests attempt to rename a file over a directory in the browser integration fixture. No live provider inference was run.

For a baseline comparison, apply the regression tests alone to the baseline and run the focused case. Use the complete branch for the passing run. The screenshots include observations collected with temporary instrumentation during development. The checked-in assertions cover the behavior.

## Checks and scope

```sh
pnpm test:agent-runtime-codex packages/agent-runtime-codex/tests/gatewayEffort.test.ts packages/agent-runtime-codex/tests/configuration.test.ts packages/agent-runtime-codex/tests/session.test.ts packages/agent-runtime-codex/tests/appServerClient.test.ts
pnpm test:main src/main/ai/runtime/__tests__/connections.test.ts -t 'Codex|codex'
# Control with baseline configuration.ts
pnpm test:main src/main/ai/runtime/__tests__/connections.test.ts -t 'isolates codex browser credentials|injects browser MCP into Codex'
pnpm test:renderer src/renderer/components/composer/variants/agent/__tests__/LocalAgentModelControl.test.tsx
pnpm test:renderer src/renderer/components/composer/variants/agent/__tests__/LocalAgentThoughtControl.test.tsx
pnpm --filter @cherrystudio/agent-runtime-codex typecheck
pnpm --filter @cherrystudio/agent-runtime-codex build
pnpm changeset:check --base cherryhq/main
pnpm docs:check
pnpm change:scope --base cherryhq/main
pnpm docs:affected --base cherryhq/main
pnpm check --plan --base cherryhq/main
git diff --check
```

Scoped formatting and lint passed. The plan was inspected. Full-suite coverage is left to CI.

This covers the running-session control and the outgoing app-server parameter. CLI normalization on /v1/responses, idle selection and the settings whitelist remain outside this fix.
