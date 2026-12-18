Verified revision [e3db9e503cc6301cd38089dbbc5d0ea0632dd302](https://github.com/ZKunZhang/cherry-studio/commit/e3db9e503cc6301cd38089dbbc5d0ea0632dd302) for [#26145](https://github.com/CherryHQ/cherry-studio/issues/26145).

# Sidebar row pointer focus and keyboard navigation

Baseline `231bc348fcae2f0f9e771665f2937fd6c1cd5af6`. Candidate is this baseline plus the controlled diff in ResourceList.tsx and its direct tests. This addresses only the pointer-click navigation item in [#26145](https://github.com/CherryHQ/cherry-studio/issues/26145).

Clicking a conversation row focused its option element. The listbox navigation handler only accepts key events targeted at the listbox itself, so Arrow Down stopped navigating after a pointer selection. The row now returns focus to its owning listbox after selection when no descendant control holds focus. Its existing active-descendant navigation then handles Arrow Down and Enter. A nested button keeps its own focus and native keyboard activation.

## Contract and direct checks

The production row is ResourceList.Item. ResourceListVirtual.useResourceListListboxNavigation requires `event.target === event.currentTarget`. Both plain and draggable list rendering paths use this navigation handler. ResourceListProvider.selectItem updates the active ID before calling the selection callback.

Two parameterized regression cases click Alpha, press Arrow Down and Enter, and verify that Beta is selected. They then click an in-row Beta action and verify that its focus and native Enter activation remain functional. The cases run through ResourceList.Body with both draggable values. Both regressions fail against the baseline at the focus assertion. The baseline retains 54 passing cases in the same file.

The final candidate passes all 76 tests across the directly affected list file and its permanent-delete consumers. Web type checking, scoped Oxlint with warnings denied, formatting, and `git diff --check` pass. The check plan was inspected without running a full project suite. Six affected documents were read and semantically inspected. Naming, architecture, conversation sorting, and testing guidance remain accurate and need no edits.

```sh
pnpm test:renderer src/renderer/components/chat/resourceList/base/__tests__/ResourceList.test.tsx src/renderer/components/chat/resourceList/base/__tests__/ResourceListPermanentDelete.test.tsx src/renderer/components/chat/resourceList/base/__tests__/ResourceListGroupPermanentDelete.test.tsx
pnpm typecheck:web
pnpm exec oxlint --deny-warnings src/renderer/components/chat/resourceList/base/ResourceList.tsx src/renderer/components/chat/resourceList/base/__tests__/ResourceList.test.tsx
pnpm exec oxfmt --check src/renderer/components/chat/resourceList/base/ResourceList.tsx src/renderer/components/chat/resourceList/base/__tests__/ResourceList.test.tsx
pnpm change:scope --base 231bc348fc
pnpm docs:affected --base 231bc348fc
pnpm check --plan --base 231bc348fc
git diff --check
```

## Browser evidence

Chromium renders the exact baseline and candidate Item functions extracted from production source, the exact production listbox key handler, and production row/theme CSS. A minimal list shell and context adapter provide three deterministic conversations and the selection state. The shell adds explanatory input instructions and displays the actual active element role and selected ID. These annotations belong to the fixture.

At 900 by 560 CSS pixels, clicking Alpha on the baseline leaves actual focus on an option. Arrow Down and Enter keep Alpha selected. Clicking Alpha on the candidate leaves actual focus on the listbox. The same keys move and select Beta. The browser also checks that clicking Beta’s menu focuses the button. Neither scene emits a page error. The screenshots were opened and visually inspected at native size and about 450 pixels wide. Both WebM recordings were decoded in Chromium and their frames inspected.

| Step | Baseline | Candidate |
| --- | --- | --- |
| Click Alpha | ![Option retains focus](before-click.png) | ![Listbox receives focus](after-click.png) |
| Arrow Down and Enter | ![Alpha remains selected](before-keys.png) | ![Beta is selected](after-keys.png) |

Before

[Keyboard sequence video](before.webm)

After

[Keyboard sequence video](after.webm)

```sh
python3 .context/verification/sidebar/setup.py
node .context/verification/sidebar/server.mjs
# In another terminal
node .context/verification/sidebar/capture.cjs
```

The browser fixture verifies the exact row and key-handler boundary with controlled state. The unit tests independently exercise the real provider and both list rendering branches with the repository virtualizer and drag test adapters. Full Electron, real session navigation and persistence, and native drag-and-drop were not exercised. No Windows-specific or application-window behavior is changed.
