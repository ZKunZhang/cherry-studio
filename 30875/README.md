# Regression check for #30875

Baseline `12ab7ea8594ea4bdc38f54723412595cacc17830` · Candidate `383972ec2dce07ff3c42d596b76a612529793e5d`

macOS arm64, Node 26.15.1, Vitest renderer project and Playwright Chromium. The comparison uses isolated production components with fixture data.

## Replay

Open a plugin-managed MCP server, disable the child, return to the list and disable its parent. Once the list shows the lock, reopen the details and inspect the switch. Re-enable the parent and check the child stays off.

**Before** — After the parent plugin was turned off, the MCP list showed the child as locked but a previously visited detail page could still offer an enabled switch.

**After** — Reopening the details after the list refreshes shows the locked switch. Re-enabling the parent preserves a child that was already off.

The browser checked the top-right switch after the list reported the lock. On the baseline the switch was enabled, and clicking it changed the stored fixture preference to on. On the candidate the switch was disabled. After re-enabling the plugin the switch was available and still off. Neither run reported a page error.

## Automated checks

37 renderer tests passed in four files. The baseline returned the old parent state on revisit. The regression also covers an individual server update.

 `node_modules/.bin/vitest run --project renderer src/renderer/hooks/__tests__/useMcpServer.test.ts src/renderer/hooks/__tests__/useMcpServer.sync.test.ts src/renderer/pages/extensions/mcp/__tests__/McpSettings.test.tsx src/renderer/pages/extensions/mcp/__tests__/McpServersList.test.tsx`

Renderer types passed with `node_modules/.bin/tsrs --noEmit --fast -p tsconfig.web.json --composite false`.

Changed files passed `oxfmt --check`, `oxlint --deny-warnings` and `git diff --check`. Scope and documentation candidates were inspected with `pnpm change:scope --base cherry/latest` and `pnpm docs:affected --base cherry/latest` against the baseline above.

## Coverage limits

Chromium exercised McpSettings and the query hooks with a fixture DataApi. This covers renderer state and simulated notifications. Real IPC and database persistence were outside this run.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
