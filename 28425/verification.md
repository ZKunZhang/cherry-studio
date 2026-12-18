# Marketplace count contrast verification

Baseline `947a46cdfe00639940c779a7abbc5977dd277e82` and candidate `f07f256b7bb175e325e0bb0eab6e39db72267d10`.

The Agent unloaded-count placeholder now inherits the navigation button's existing semantic foreground. The selected resource type uses foreground and inactive types use muted-foreground.


## Scenario and measurement

The real MarketplacePage is rendered through its existing renderer test router in its cold Skills state. The Agent catalog is not opened, so its count remains an em dash. The fixture uses the existing unified data mocks and hook fixtures. It saves the actual navigation DOM, which Chromium renders with production Tailwind and theme CSS at 540 × 150 CSS pixels and device scale 2.

The dark backdrop is fixed to #171717, matching the observed backdrop reported by the issue, and the light backdrop is white. Chromium resolves the actual foreground color. A canvas resolves its sRGB channels and composites the selected button's translucent accent onto the backdrop. Contrast is calculated with the WCAG relative luminance formula. This setup measures the production colors against controlled backdrops, rather than sampling the native translucent desktop.

| Agent count | Baseline | Candidate |
| --- | --- | --- |
| Dark | #747474 on #171717, 3.8357:1 | #a1a1a1 on #171717, 6.9389:1 |
| Light | #959595 on #ffffff, 2.9953:1 | #737373 on #ffffff, 4.7417:1 |

Every visible count passes 4.5:1 after the fix. Selected Skill counts measure 11.0831:1 in dark and 15.7050:1 in light. Inactive MCP counts match Agent. The browser check fails if any candidate count falls below 4.5:1 or the baseline Agent count does not reproduce the deficiency.

| Theme | Before | After |
| --- | --- | --- |
| Dark | ![Dark baseline](before-dark.png) | ![Dark candidate](after-dark.png) |
| Light | ![Light baseline](before-light.png) | ![Light candidate](after-light.png) |

All four screenshots were opened and inspected. They contain only the resource-type navigation and no private data.

## Checks and replay

Environment is macOS arm64, Node 26.15.0, pnpm 12.6.0, Vitest 5.1.2, and repository Playwright Chromium. Open Skills without visiting Agent and compare the inactive count in each theme.

```sh
pnpm test:renderer src/renderer/pages/marketplace/__tests__/MarketplacePage.test.tsx
pnpm exec oxlint --deny-warnings src/renderer/pages/marketplace/MarketplacePage.tsx
pnpm exec oxfmt --check src/renderer/pages/marketplace/MarketplacePage.tsx
pnpm docs:affected --base 947a46cdfe
pnpm change:scope --base 947a46cdfe
```

Existing page tests passed all three cases. The temporary capture scenario passed once per version. Oxlint, formatting and diff checks passed. Five affected architecture/testing references were inspected and need no semantic update for this local color inheritance fix.

## Coverage and cleanup

This is component browser evidence using a real production React render. Native Electron startup and live desktop translucency were not exercised because the machine's Swift 6.0.3 does not satisfy the Swift 6.2 native speech prerequisite already established in this session. The controlled dark backdrop matches the issue's measured value. Chromium was closed after capture. The temporary renderer test was removed and no fixture server was needed.
