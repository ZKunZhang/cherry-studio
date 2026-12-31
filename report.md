Tested head `ee20be9edad641dd9ce1c1c31cfd26da1375e077` for #30354

# Empty Agent conversation model selection

Baseline `087d76e694cd9a661aa7971b91ce5b412b516009`. Candidate is the same baseline plus the scoped PR diff in `AgentChat.tsx`, its tests, runtime reference and bilingual bug-fix note.

On macOS arm64, Node 26.15.1 and Electron 45.8.2, a development instance used an isolated profile, light theme and a 1323 × 749 CSS-pixel main window. The unrelated speech native helper could not build with the installed Swift 6.0 toolchain. Its JavaScript package was built, and the app launched through the final electron-vite step. No real API key or external model service was used.

## Replay

1. Create an enabled OpenAI-compatible test provider with models `qa-scope::default` and `qa-scope::picked` through DataApi. Create a Pi Durable Agent whose default is the first model and a new empty conversation. These are real database rows.
2. Open that conversation through `navigation.open_route_in_main` at `/app/agents?sessionId=<id>`. Open the composer model picker and select “Selected for this task”.
3. Read `/agents/<id>` and `/agent-sessions/<id>` through DataApi. Baseline returned `qa-scope::picked` for both models. Candidate returned `qa-scope::default` for the Agent and `qa-scope::picked` for the Session.
4. Reload the candidate page. The composer still shows the selected model. Create another Session with the same Agent through `POST /agent-sessions`. It has a null model override and follows the unchanged Agent default.

Before each comparison the fixture reset the Agent to `qa-scope::default` and the current Session override to null. Both screenshots use the same conversation and the same empty input. The labels are capture annotations derived from the actual DataApi results. `default` and `picked` are the respective model-ID suffixes. The annotation is placed inside the captured composer region and was inspected on both images.

| Before | After |
| --- | --- |
| ![Before — both Agent default and Session become picked](./before.png) | ![After — Agent keeps default while Session becomes picked](./after.png) |

The app reads and writes through its real IPC, services and SQLite layer. This replay does not run inference or exercise a Windows packaged build. Selection during history loading is covered by the focused renderer test.

## Checks

- Baseline regression — `pnpm test:renderer src/renderer/pages/agents/__tests__/AgentChatSettingsPanel.test.tsx` failed the new composer selection test because the session update was absent and the Agent default was updated.
- Candidate — `pnpm test:renderer src/renderer/pages/agents/__tests__/AgentChatSettingsPanel.test.tsx src/renderer/pages/agents/__tests__/AgentComposerSlot.test.tsx` passed 30 tests, including empty and loading history, a non-empty conversation that still syncs the default, and the existing profile picker path.
- `pnpm typecheck:web` passed.
- Scoped Oxlint, Oxfmt and `git diff --check` passed.
- `pnpm docs:check` passed. `pnpm check --plan --base 087d76e694` inspected the validation scope. `pnpm docs:affected --base 087d76e694` candidates were inspected. The runtime reference explicitly describing default sync was updated, and the new bilingual note records the behavior choice.

## Review consideration

PR #25790 intentionally changed the earlier session-only selection behavior. This fix restores local selection for empty or loading conversations, while conversations with loaded messages retain default sync. Issue #30354 requests maintainer review of this behavior. No persisted data is migrated.
