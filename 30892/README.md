# Verification for #30876

Baseline `618dbc80c2ba4a67e63ff10c63f6bd3350dae7e9` · PR head `309bc11078dda9a3b5192a4a567c95b154301a33`

## Scenario

Request a long road trip, stop after the HTTP request arrives but before any output, then ask for a greeting. Inspect the second request and confirm the stopped turn remains visible in storage. Repeat in a new chat.

**Before** — Stopping before the first output left an unanswered prompt in history. Serialization merged it with the next instruction in the same conversation.

**After** — Persistent and temporary chats omit the prior prompt from subsequent requests when all its replies were paused without content. The stored transcript, partial replies and current turn remain intact.

## Checks

126 main tests passed across eight files. Two new conversations on main sent both instructions. With this change both sent only the greeting and persisted the simulated reply. Fault tests also distinguished over-filtering and window order.

```sh
node_modules/.bin/vitest run --project main \
  src/main/ai/streamManager/context/__tests__/emptyPausedTurns.aimock.integration.test.ts \
  src/main/ai/streamManager/context/__tests__/PersistentChatContextProvider.test.ts \
  src/main/ai/streamManager/context/__tests__/emptyPausedTurns.test.ts \
  src/main/ai/streamManager/context/__tests__/TemporaryChatContextProvider.test.ts \
  src/main/ai/streamManager/context/__tests__/PersistentChatContextProvider.compaction.test.ts \
  src/main/ai/streamManager/context/__tests__/PersistentChatContextProvider.overflow.test.ts \
  src/main/ai/messages/__tests__/messageRules.emptyHistorySerialization.test.ts \
  src/main/data/services/__tests__/TemporaryChatService.test.ts
```

The changed files passed Oxfmt, Oxlint with warnings denied, and `git diff --check`. Type checks ran with `node_modules/.bin/tsrs --noEmit --fast -p tsconfig.node.json --composite false`. The scope, validation plan and documentation candidates were checked against the baseline.

## Environment and coverage

macOS arm64, Node 26.15.1. Production dispatch and SQLite were exercised with an aimock loopback HTTP service. Screenshots replay captured requests in Chromium. Real LFM cold loading, model output and llama-server slot cleanup remain unverified.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
