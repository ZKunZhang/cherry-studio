# Regression #28403

Baseline `79a49a32c1454f83fed2c7a31025d4b7bcc2383a` → tested head `b2db2378a27df3bbd87110cfacc0371931257023` on macOS arm64.

The reporter amazon-yu identified the BigInt reproduction and proposed tracking ancestors in #28403. Reuse a child under two sibling keys alongside a BigInt. Then serialize a shared Map and a Set that refer back to each other. Both cases failed on the original code. The final run includes the serializability guard, MCP runtime and renderer error consumers.

**Before** — When a BigInt or collection forced lenient serialization, a repeated child could appear as [Circular] in diagnostic output.

**After** — Diagnostic output preserves shared objects and collections while still marking true cycles as [Circular].

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Captures show selected Vitest results. The failing run used the shared serializer file and the passing run included all four focused files. No full Electron session was run.

## Checks

183 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --reporter=verbose src/shared/utils/__tests__/serialize.test.ts src/shared/utils/__tests__/serializable.test.ts src/main/ai/mcp/__tests__/McpRuntimeService.test.ts src/renderer/utils/__tests__/error.test.ts
pnpm typecheck:web
pnpm typecheck:node
```
