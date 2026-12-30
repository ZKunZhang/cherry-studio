# Regression verification for #31102

Baseline `979fc301ef5ee50b282ff75acfb4528349ac254d`  
Candidate `68fbdf15a9e1a808c178e992af3bf9651349bd74`  
macOS arm64, Node 26.15.1, pnpm 12.6.0. Local focused checks.

## Reproduction and result

Compare the same two nested quotes fenced with backticks and tildes. Search for QaNestedQuoteMarker and repeat with the single-level control. Leaving the opening quote depth resumes normal HTML stripping.

Before — Search could match a message but strip the HTML literal from its nested tilde-fenced snippet.

After — Search snippets preserve the code and highlight its literal inside nested blockquotes, even when quote spacing changes.

68 focused tests passed, as did the main-process type check. Eight baseline failures covered dropped literals. Both nested samples now highlight the marker, up from one. The single-level control stayed at two.

## Replay

Run these focused tests on the candidate. To repeat the baseline failure, keep the regression tests and restore only the changed production source from the baseline in a disposable checkout.

```sh
pnpm test:main src/main/utils/__tests__/searchSnippet.test.ts src/main/data/services/utils/__tests__/ftsSearch.test.ts src/main/data/db/__tests__/sqliteFunctions.test.ts
pnpm typecheck:node
pnpm change:scope --base 979fc301ef
pnpm docs:affected --base 979fc301ef
```

Reviewed the affected documentation and changed files. Formatting and scoped lint passed.

## Coverage

Playwright used the production snippet builder and HighlightText with fixed candidate messages. No persisted Electron search or end-to-end SQLite query was exercised.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |
