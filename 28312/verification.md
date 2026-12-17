# Regression #28312

Baseline `0ee5fb39490cc656a638ffd8f96f22c59055009d` → candidate `9d35bcd77bcda73b96152c2107c0cd4dc23ff958`. macOS arm64, Node 26.15.0, focused Vitest suites and isolated Chromium evidence.

## Replay

Expand saved kb_search results in Simplified Chinese with both direct and ACP-wrapped empty notes. Both now show 未找到搜索结果. Other text and errors remain visible.

**Before** — Expanding a knowledge search with no matches exposed English instructions to call kb_list and retry kb_search.

**After** — Empty searches show a localized explanation in tool details.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The Chromium run renders the real tool body with Chinese resources and fixture outputs. No live retrieval or persistence was exercised. This is component-level evidence. No full Electron run.

## Candidate checks

217 focused tests passed. Type checks below passed.

```sh
pnpm exec vitest run --project main src/main/ai/tools/__tests__/knowledgeLookup.test.ts src/main/ai/tools/adapters/aiSdk/builtin/__tests__/KnowledgeSearchTool.test.ts src/main/ai/mcp/servers/__tests__/cherryBuiltinTools.test.ts
pnpm exec vitest run --project shared src/shared/ai/__tests__/builtinTools.test.ts
pnpm exec vitest run --project renderer src/renderer/components/chat/messages/tools/knowledge/__tests__/MessageKnowledgeSearch.test.tsx src/renderer/components/chat/messages/blocks/__tests__/MessagePartsRenderer.test.tsx
pnpm typecheck:web
pnpm typecheck:node
```
