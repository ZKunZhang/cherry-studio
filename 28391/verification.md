# Regression #28391

Baseline `3b9e0d6ce228d1cd348e60c51b03a4a022ff8ffc` → tested head `579d8771e412125dc7b6b3775395dd8b464c1ea4` on macOS arm64.

Render a long German compound word next to OK. In Chrome the long button shrank from 360.22 px to 78 px in the narrow row. Overflow fell to zero. At 420 px card width the button stayed 360.22 px wide. Check both click targets and text clipping.

**Before** — A long German button label extended 282 px past a 78 px action row.

**After** — Inline UI buttons wrap long labels within narrow cards and retain their natural width when space permits.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

The browser check uses captured GenUiRenderer DOM and compiled Tailwind utilities. To replay the measurements, copy measure.cjs and both HTML files from this report directory into a checkout with dependencies and Chrome installed. Run `node measure.cjs before` and `node measure.cjs after` from that directory. This checks the captured layout independently of the Vitest suite. No full Electron session was run.

## Checks

89 focused tests passed on the candidate. To reproduce the baseline regression, use the same scenario with the baseline production files and the candidate tests.

```sh
pnpm exec vitest run packages/ui/src/components/composites/gen-ui/__tests__/gen-ui-renderer.test.tsx packages/ui/src/components/composites/gen-ui/__tests__/stories.test.ts src/renderer/components/chat/messages/tools/genUi/__tests__/MessageGenUi.test.tsx
pnpm exec tsrs --noEmit -p packages/ui/tsconfig.json
```
