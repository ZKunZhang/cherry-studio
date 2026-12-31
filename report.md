# Regression verification for #31269

Baseline `fc223e6952c62b74ab467c46955ece97a93f252e`  
Tested head `c2734a53eb56b35a57a8797d3753ab612c4ad76e`  
macOS arm64, Node 26.15.1, Electron 45.8.2 development build, isolated profile. The Swift 6.0 toolchain could not build the unrelated Swift 6.2 speech helper. The app ran through electron-vite with the JS contracts built.

## Replay

Open Extensions → Discover → Plugins. Tab to GitHub, press Enter, close with Escape and press Tab. Repeat by activating Close with Enter. Both runs checked document.activeElement after each action. The red outline and key labels are capture annotations.

`pnpm test:renderer src/renderer/pages/marketplace/__tests__/MarketplacePage.test.tsx src/renderer/pages/extensions/__tests__/ExtensionsCenter.test.tsx` passed 77 tests. Both new keyboard paths failed on the baseline.

## Observations

Before — Closing plugin details by keyboard left focus on the document body. The next Tab moved to the app sidebar.

After — Escape and keyboard activation of Close return focus to the plugin title. Tab then reaches Download on the same card.

On this baseline Tab restarted at the sidebar instead of the search box described in the issue. Both paths lost focus on close.

### Escape

| Before | After |
| --- | --- |
| ![Before](./before/escape-closed.png) | ![After](./after/escape-closed.png) |

### Tab after Escape

| Before | After |
| --- | --- |
| ![Before](./before/escape-tab.png) | ![After](./after/escape-tab.png) |

### Activate Close

| Before | After |
| --- | --- |
| ![Before](./before/close-closed.png) | ![After](./after/close-closed.png) |

### Tab after Close

| Before | After |
| --- | --- |
| ![Before](./before/close-tab.png) | ![After](./after/close-tab.png) |

The eight screenshots were recorded at 2980a55abf339e16e7ef7337fd7183051d23efc0. The only change since capture removes unsupported exact options from two test queries. Production code is identical. All 77 tests and pnpm typecheck:web passed again at the tested head.
