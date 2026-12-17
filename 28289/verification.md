# Regression #28289

Baseline `79a49a32c1454f83fed2c7a31025d4b7bcc2383a` → tested head `e7cc4e278411fd98e6eb9286a6d21d7f375dd2e6` on macOS arm64.

Replay the reported Text element with the AI SDK repair handler and the Pi harness connected to an in-memory MCP server. Verify execution and the rendered text from the original input. Reject malformed JSON, non-arrays and invalid props. The focused suites passed 72 main, 77 protocol and 68 UI and renderer tests.

**Before** — A tool call with a valid array encoded as a JSON string inside elements failed validation. Pi also retained that string in history, which the display reader could not render.

**After** — Inline UI can recover a JSON-encoded elements array in Assistant and Pi tool calls while keeping strict validation and the original stored arguments.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The captures show selected regression tests using a simulated model. The origin of the encoded string is unknown. No external inference or packaged application was tested. No full Electron session was run.

## Checks

217 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm --filter @cherrystudio/gen-ui-protocol run build
pnpm exec vitest run --project main src/main/ai/tools/adapters/aiSdk/__tests__/genUiRepair.test.ts src/main/ai/tools/adapters/aiSdk/__tests__/repair.test.ts src/main/ai/tools/adapters/aiSdk/builtin/__tests__/GenUiTool.test.ts src/main/ai/mcp/servers/__tests__/cherryBuiltinTools.test.ts src/main/ai/runtime/piDurable/durableMcp.test.ts
pnpm --filter @cherrystudio/gen-ui-protocol test tests/write.test.ts tests/read.test.ts tests/fixtures.test.ts tests/interaction.test.ts
pnpm exec vitest run packages/ui/src/components/composites/gen-ui/__tests__/gen-ui-renderer.test.tsx src/renderer/components/chat/messages/tools/genUi/__tests__/MessageGenUi.test.tsx
pnpm typecheck:node
pnpm typecheck:web
pnpm exec tsrs --noEmit -p packages/gen-ui-protocol/tsconfig.json
pnpm docs:check
pnpm changeset:check --base 79a49a32c1454f83fed2c7a31025d4b7bcc2383a
```
