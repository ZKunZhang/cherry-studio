# Regression #28323

Baseline `0ee5fb39490cc656a638ffd8f96f22c59055009d` → candidate `d470fec3ed854fc31ee30fc270220c92474609bf`. macOS arm64, Node 26.15.0, focused Vitest suites and isolated Chromium evidence.

## Replay

Preview the same 160 × 100 SVG as a Blob, an SVG element with SVG output, and a data URL. Check a small PNG as a control. Chromium measured 160 × 100 before and 1024 × 640 after in a 1040 × 640 viewport.

**Before** — A 160 × 100 SVG preview stayed small after conversion to a blob URL.

**After** — SVG element and Blob previews fit the viewport like SVG data URLs. Small bitmaps keep their natural size.

| Before | After |
| --- | --- |
| ![Before](./before.png) | ![After](./after.png) |

Chromium decoded the Blob in ImagePreviewDialog with the item shape from each revision. The separate renderer test covers service conversion and popup wiring with simulated dimensions. This is component-level evidence. No full Electron run.

## Candidate checks

149 focused tests passed. Type checks below passed.

```sh
pnpm exec vitest run --project renderer src/renderer/services/__tests__/ImagePreviewService.integration.test.tsx src/renderer/services/__tests__/ImagePreviewService.test.ts src/renderer/utils/__tests__/image.test.ts src/renderer/components/__tests__/ImageViewer.test.tsx
pnpm exec vitest run --project ui packages/ui/src/components/composites/image-preview/__tests__/image-preview.test.tsx
pnpm exec vitest run --project file-preview packages/file-preview/src/plugins/image/__tests__/ImageFilePreview.test.tsx
pnpm typecheck:web
```
