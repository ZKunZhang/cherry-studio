# Regression verification for #31214

Baseline `fc223e6952c62b74ab467c46955ece97a93f252e`  
Candidate `de1ff6805d43611d45c7462b8b9f3a462e49ff39`  
macOS arm64, Node 26.15.1, Electron 45.8.2 development build, isolated profile. The Swift 6.0 toolchain could not build the unrelated Swift 6.2 speech helper. The app ran through electron-vite with the JS contracts built.

## Replay

Use an assistant topic with an unanswered user message and a disabled default provider. Edit the message and choose an available model. The baseline still blocked Send after selecting two enabled models. The candidate sent the edit to `/v1/chat/completions` with `model=available-model`. The reply appeared and the assistant model persisted via DataApi. After reloading, the reply remained visible and the reopened editor allowed sending. Screenshot labels identify the selections.

`pnpm test:renderer src/renderer/components/composer/variants/__tests__/ChatComposer.test.tsx src/renderer/pages/home/hooks/__tests__/useChatWriteActions.test.tsx src/renderer/utils/chat/__tests__/resendModelIds.test.ts src/renderer/components/composer/variants/chat/__tests__/ChatConversationControls.test.tsx` passed 383 tests. The new disabled-provider case failed on the baseline.

## Observations

Before — After the only reply was deleted, selecting two enabled models while editing left Send blocked by the disabled assistant default.

After — For edits that resend through the assistant default, the single-model picker changes that default and enables Send when an available model is selected.

Electron used an isolated conversation fixture and a local OpenAI-compatible HTTP server. No external provider was contacted.

### Edit an unanswered message

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
