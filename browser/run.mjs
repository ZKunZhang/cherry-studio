import { chromium } from "@playwright/test";
import { build, preview } from "vite";
import assert from "node:assert/strict";
const mode = process.argv[2];
process.env.BEFORE = String(mode === "before");
await build({ configFile: "./vite.config.mjs", build: { target: "esnext" } });
const browser = await chromium.launch();
const server = await preview({ configFile: "./vite.config.mjs" });
try {
  for (const lng of ["en", "zh"]) {
    const page = await browser.newPage({ viewport: { width: 820, height: 520 } });
    page.setDefaultTimeout(6500);
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.goto(server.resolvedUrls.local[0] + "?" + lng);
    const tabs = page.getByRole("tab");
    await tabs.nth(2).waitFor();
    console.log("tab position", await tabs.nth(2).boundingBox());
    await tabs.nth(2).click();
    await page.getByText("Cursor helper", { exact: true }).waitFor();
    await tabs.nth(1).click();
    await page.waitForTimeout(350);
    const text = await page.getByRole("tabpanel").innerText();
    console.log(mode, lng, text);
    if (mode === "after") assert.equal(text.trim(), lng === "en" ? "No Plugins" : "暂无插件");
    else assert.match(text, /MCP/);
    await page.screenshot({ path: mode + lng + ".png" });
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await server.close();
  await browser.close();
}
