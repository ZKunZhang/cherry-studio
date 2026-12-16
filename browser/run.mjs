import { chromium } from "@playwright/test";
import { createServer } from "vite";
import assert from "node:assert/strict";
const mode = process.argv[2];
process.env.BEFORE = String(mode === "before");
const browser = await chromium.launch();
const server = await createServer({ configFile: "./vite.config.mjs" });
try {
  await server.listen();
  for (const lng of ["en", "zh"]) {
    const page = await browser.newPage({ viewport: { width: 740, height: 440 } });
    page.setDefaultTimeout(5500);
    page.on("pageerror", (e) => console.error(e.message));
    await page.goto(server.resolvedUrls.local[0] + "?" + lng);
    const trigger = page.locator("#root button");
    const dialog = page.getByRole("dialog");
    const input = dialog.getByRole("textbox");
    const add = dialog.locator("button[type=submit]");
    await trigger.click();
    await input.fill("anthropics/claude-plugins-official");
    await add.click();
    await dialog.waitFor({ state: "detached" });
    await trigger.click();
    await input.waitFor();
    await page.waitForTimeout(300);
    const value = await input.inputValue(),
      disabled = await add.isDisabled();
    console.log(mode, lng, { value, disabled });
    await page.screenshot({ path: mode + lng + ".png" });
    assert.equal(disabled, mode === "after");
    assert.equal(value, mode === "after" ? "" : "anthropics/claude-plugins-official");
    if (mode === "after") {
      await input.fill("reject/repo");
      await add.click();
      await page.getByRole("alert").waitFor();
      assert.equal(await input.inputValue(), "reject/repo");
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "detached" });
      await trigger.click();
      assert.equal(await input.inputValue(), "");
      assert.equal(await page.getByRole("alert").count(), 0);
    }
    await page.close();
  }
} finally {
  await server.close();
  await browser.close();
}
