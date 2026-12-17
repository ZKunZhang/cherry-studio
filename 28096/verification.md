# Regression #28096

Baseline `b53f3d4d11941418fc71ccb8973fa5c50636013d` → tested head `056fc1cb5b9c2c63024f126f1f2b486f56344683` on macOS arm64.

Upload a synthetic avatar, send a message, restart the app and reset the avatar. The old reply retains its uploaded image and the new reply uses the reset emoji. The baseline uses the corrected menu selectors to reach the historical image assertion.

**Before** — Resetting a Home assistant avatar replaced the uploaded image on past messages. A duplicate Remove image control also blocked the smoke test.

**After** — Past chat replies retain their original assistant avatar after the assistant avatar is reset.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Both isolated macOS Electron smoke cases passed alongside 73 renderer tests. Windows and the full workflow matrix were not run.

## Checks

75 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
playwright test tests/e2e/smoke/assistantAvatar.test.ts --reporter=line
vitest run --project renderer src/renderer/components/chat/messages/frame/__tests__/MessageHeader.test.tsx src/renderer/pages/home/messages/__tests__/homeMessageListAdapter.test.tsx src/renderer/pages/home/messages/__tests__/useMessageAuthorAvatarSources.test.tsx
vitest run --project renderer src/renderer/pages/agents/messages/__tests__/agentMessageListAdapter.test.tsx
tsrs --noEmit -p tsconfig.e2e.json
tsrs --noEmit -p tsconfig.web.json --composite false
```
