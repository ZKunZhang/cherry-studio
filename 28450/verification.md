# MCP configuration file diagnostics

Baseline `947a46cdfe00639940c779a7abbc5977dd277e82` and candidate `2dcb8226bbb305fab86bb0fbf6cfe071fd3e32fa`.

Open the extension installer with an mcp.json file containing `{"mcpServers":{"kling":{"name":"@cherry/kling","type":"inMemory"}}}`. On the baseline, the installer rejects the file with a generic JSON error. On the candidate, the file opens in the MCP editor. Press Add to see the specific HTTP (streamableHttp) requirement. No import occurs.

| Before | After pressing Add |
| --- | --- |
| ![Generic error](before.png) | ![Transport diagnostic](after.png) |

The renderer fixture uses the existing ExtensionsCenter tests with synthetic file input, a textarea in place of the code editor and mocked IPC. Chromium renders the resulting production dialog DOM with the repository theme at 800 × 720. Native file selection and actual server installation were not exercised.

`pnpm test:renderer src/renderer/pages/extensions/__tests__/ExtensionsCenter.test.tsx src/renderer/types/__tests__/mcp.test.ts src/renderer/components/mcp/__tests__/AddMcpServerModal.test.tsx` passed 59 tests. Cases include Kling and Kling CN, valid configuration, malformed JSON, an unrelated manifest and a scalar.
