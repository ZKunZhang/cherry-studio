# Verification for #25724

Baseline `618dbc80c2ba4a67e63ff10c63f6bd3350dae7e9` · PR head `75b320852c0ffaffb5fc08ebcf79d467faa753e3`

## Scenario

Use English, Chinese and Japanese in that order with Chinese selected. Tab to the picker, press Enter and ArrowDown. Focus moves to Japanese. Press Space to select it.

**Before** — The language pair picker always focused the first option on open and ignored arrow keys.

**After** — Opening focuses the selected language. Arrows and Home/End move focus, Enter or Space selects, and Escape leaves the pair unchanged.

## Checks

The selected-focus regression failed on main. All 28 renderer tests passed across the picker and settings consumer.

```sh
node_modules/.bin/vitest run --project renderer src/renderer/pages/translate/components/__tests__/LanguagePicker.test.tsx src/renderer/pages/translate/__tests__/TranslateSettings.test.tsx
```

The changed files passed Oxfmt, Oxlint with warnings denied, and `git diff --check`. Type checks ran with `node_modules/.bin/tsrs --noEmit --fast -p tsconfig.web.json --composite false`. The scope, validation plan and documentation candidates were checked against the baseline.

## Environment and coverage

macOS arm64, Node 26.15.1. Chromium mounted the real picker with fixture languages and local state. Full Electron, persisted preferences and assistive technologies were not exercised.

| Before | After |
| --- | --- |
| ![Before](./before-keyboard.png) | ![After](./after-keyboard.png) |
