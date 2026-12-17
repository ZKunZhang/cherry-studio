# Regression #28286

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `9674d2bcc3172c2e3ee2df3422bdab484a198107` on macOS arm64.

Serve gzip-compressed SSE with F0 9F 92 in a comment before a valid reply. The local HTTP fixture produced 128 compressed bytes and 244 decoded bytes. Both revisions returned OK and traced 244 bytes. Only the original restored gzip and 128. Tests also split each byte and check a literal U+FFFD.

**Before** — HTTP traces restored gzip headers when malformed UTF-8 became a replacement character of the same byte length.

**After** — HTTP traces omit stale compression and length headers after an equal-length SSE rewrite.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium renders captured OpenTelemetry fields from a loopback HTTP run using Node fetch in place of Electron networking. No full Electron session was run.

## Checks

121 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run --project main src/main/ai/observability/__tests__/httpTraceFetch.test.ts src/main/ai/utils/__tests__/sseKeepaliveFilter.test.ts src/main/ai/observability/__tests__/applyHttpTrace.test.ts src/main/ai/provider/__tests__/sseKeepalive.integration.test.ts
pnpm typecheck:node
```
