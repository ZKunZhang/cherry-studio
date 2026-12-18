# Verification for #28497

The Agents Beta tooltip uses plural verbs in English, Spanish, French, Italian, and Portuguese after this repair. The menu name and Beta badge remain visible in each language.

## Revisions and environment

- Baseline `947a46cdfe00639940c779a7abbc5977dd277e82`
- Candidate `6469f3f5b6e157645151be888b2c8085b23e91d0`
- macOS arm64, Node 26.15.0, pnpm 12.6.0, Vite 8.4.1, Playwright 1.62.1 with its installed Chromium
- Same light theme, 640 × 240 CSS-pixel viewport and device scale factor 2 for every capture

## Scenario and observed result

For each of `en-us`, `es-es`, `fr-fr`, `it-it`, and `pt-pt`, render the Agents settings menu entry, hover the Beta badge, and wait for its 800 ms tooltip delay. Before and after use the same input and rendering components. The baseline and candidate catalogs were read directly with `git show <revision>:src/renderer/i18n/locales/<locale>.json`.

The isolated browser fixture imports the production `SettingsSubmenuItem`, `Badge`, and `Tooltip` components, production settings menu classes, and UI theme. It reproduces the composition and props from `SettingsPage.tsx`. The fixture selects a catalog by URL for repeatability and supplies the menu label, badge, and tooltip from that catalog. This is component browser evidence. It does not establish Electron startup, persisted UI-language switching, or settings-page navigation.

Observed tooltip beginnings changed as follows.

| Language | Before | After |
| --- | --- | --- |
| English | Agents is currently | Agents are currently |
| Spanish | Agentes está actualmente | Los Agentes están actualmente |
| French | Agents est actuellement | Les Agents sont actuellement |
| Italian | Agenti è attualmente | Gli Agenti sono attualmente |
| Portuguese | Agentes está atualmente | Os Agentes estão atualmente |

All ten images were opened and visually inspected. Tooltip text is legible and complete. No personal data or private conversations appear in the captures.

| Language | Before | After |
| --- | --- | --- |
| English | ![English before](before.png) | ![English after](after.png) |
| Spanish | ![Spanish before](before-es-es.png) | ![Spanish after](after-es-es.png) |
| French | ![French before](before-fr-fr.png) | ![French after](after-fr-fr.png) |
| Italian | ![Italian before](before-it-it.png) | ![Italian after](after-it-it.png) |
| Portuguese | ![Portuguese before](before-pt-pt.png) | ![Portuguese after](after-pt-pt.png) |

Prior candidate validation retained in the local run log passed `pnpm test:renderer src/renderer/pages/settings/__tests__/SettingsPage.test.tsx` with 13 tests and `pnpm i18n:check` with 157788 translations. `pnpm change:scope --base 947a46cdfe` confirmed five locale files as the complete committed change scope.

## Desktop limitation and cleanup

A normal isolated-profile `pnpm debug --remote-debugging-port=9347 --inspect=9348` launch was attempted. It exited during `prepare:system-speech` because the package requires Swift tools 6.2.0 and the installed toolchain is 6.0.3. Electron never started. No desktop screenshot is claimed. The isolated Chromium session was closed after capture, and the fixture server was stopped after inspection.
