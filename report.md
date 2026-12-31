Tested head `965659b12fa2fd14b3bcccd2b42cfc328bbebd2d` for #31080

# Intel Arc shared-memory budget

Baseline `087d76e694cd9a661aa7971b91ce5b412b516009`. The [Intel Core Ultra 7 155H specifications](https://www.intel.com/content/www/us/en/products/sku/236847/intel-core-ultra-7-processor-155h-24m-cache-up-to-4-80-ghz/specifications.html) identify the integrated graphics as Intel® Arc™ graphics. The old matcher only recognized the literal (TM) spelling.

## Reproduction

Run the new test on each revision with the same inventory. The unmarked and Unicode names failed on the baseline. The (TM) control passed. All three now classify as shared, with an 8 GiB balanced budget. The dedicated Arc Pro B60 control retains dedicated memory.

`pnpm test:main src/main/ai/localModel/acquisition/__tests__/llamaAcceleration.test.ts src/main/ai/localModel/capabilities/llm/__tests__/memoryFit.test.ts src/main/ai/localModel/capabilities/llm/__tests__/LlmInferenceService.test.ts src/main/ai/localModel/__tests__/LocalModelService.test.ts` passed 114 tests. Changed-file format and lint checks passed.

## Electron replay

On macOS arm64, Electron 45.8.2, use an isolated profile. At the graphics inventory boundary in readGpu supply one controller with vendor Intel Corporation, model Intel Arc Graphics, vram 0 and vramDynamic false. In probeChatHost set the preferred backend to Vulkan, Metal off, CPU Intel Core Ultra 7 155H and RAM to 16 GiB total, 12 GiB available. Leave the real memory planner, catalog, IPC and renderer intact. Open Settings → Local Models → Discover. The test inputs were removed before running the final unit tests.

Both runs used these inputs. The local_model.list entry for qwen3.5-4b-q4_k_m changed from unverified with no budget to runnable with 8589934592 bytes of budget. Discover displays the best variant per series. Its automatic recommendation filter changes which rows appear.

| Before | After |
| --- | --- |
| ![Before — unverified models](./before.png) | ![After — recommendations available](./after.png) |

The original report does not give the exact adapter string. This checks the name-dependent memory budget defect. The replay did not test Windows hardware, driver availability, the reported CPU-only menu or real inference.
