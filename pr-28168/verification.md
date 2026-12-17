# PR #28168 review follow-up

Reviewed revision `3acc1d6ec18f1f50fd9e91061b76a75a62eb8673`. Tested revision `4435bd00563b73a6ad97eedcd4c90a89b05249be`. The pre-fix integration commit after merging main was `4831294e9056791a4c7052835cd547985aac6651`.

Removed both error logs that included raw or parsed MCP input. The dialog still reports validation failures and rejects the whole batch. The merge keeps upstream trust checks and key-based name validation.

Malformed JSON and a mixed batch with a rejected in-memory name both exposed a synthetic token before the fix. The tests inspect the shared renderer error logger, visible feedback and saved server count. No real credentials or external MCP server were used.

| Before correction | Verified head |
| --- | --- |
| ![Failures](./before.png) | ![Passing checks](./after.png) |

Selected Vitest output, displayed in Chrome. The earlier product captures in the PR describe the original issue.

## Verification

78 focused tests passed on the tested revision.

```sh
pnpm exec vitest run --reporter=verbose --maxWorkers=2 src/renderer/components/mcp/__tests__/AddMcpServerModal.test.tsx src/renderer/types/__tests__/mcp.test.ts src/renderer/utils/__tests__/mcpTransfer.test.ts src/renderer/pages/extensions/__tests__/ExtensionsCenter.test.tsx
pnpm typecheck:web
```
