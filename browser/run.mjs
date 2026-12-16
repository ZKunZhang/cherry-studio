import { chromium } from "@playwright/test";
import { createServer } from "vite";
const browser = await chromium.launch();
const server = await createServer({ configFile: "./vite.config.mjs" });
try {
  await server.listen();
  for (const reducedMotion of ["reduce", "no-preference"])
    for (const mode of ["mouse", "keyboard"]) {
      const page = await browser.newPage({
        reducedMotion,
        locale: "zh-CN",
        viewport: { width: 900, height: 640 },
      });
      page.setDefaultTimeout(6000);
      page.on("pageerror", (e) => console.log("error", e.message));
      page.on(
        "console",
        (e) => ["error", "warning"].includes(e.type()) && console.log(e.text().slice(0, 200)),
      );
      await page.goto(server.resolvedUrls.local[0] + "?zh");
      for (const action of ["choose", "escape", "outside"]) {
        await page.evaluate(() => {
          window.saved = null;
          window.events = [];
          if (window.listening) return;
          window.listening = true;
          document.addEventListener(
            "focusin",
            (e) =>
              window.events.push([
                Math.round(performance.now()),
                e.target.tagName,
                e.target.getAttribute("data-slot"),
                e.target.className?.toString().slice(0, 16),
              ]),
            true,
          );
        });
        const trigger = page.locator("[aria-haspopup=menu]").first();
        if (mode === "mouse") await trigger.click();
        else await trigger.press("Enter");
        const item = page.getByRole("menuitem").nth(1);
        if (mode === "mouse") await item.click();
        else {
          await page.waitForFunction(
            () => document.activeElement === document.querySelector("[role=menuitem]"),
          );
          await page.keyboard.press("ArrowDown");
          await page.waitForFunction(
            () => document.activeElement === document.querySelectorAll("[role=menuitem]")[1],
          );
          await page.keyboard.press("Enter");
        }
        await page.waitForTimeout(900);
        const panel = page.locator("[data-slot=popover-content]");
        const emoji = panel.locator("button.epr-emoji:visible").first();
        console.log(mode, reducedMotion, action, await panel.count(), await emoji.count());
        if (mode === "mouse" && action === "escape" && reducedMotion === "no-preference")
          await page.screenshot({ path: process.argv[2] + ".png" });
        if (!(await emoji.count())) {
          console.log(await page.evaluate(() => window.events));
          if (process.argv[2] === "fixed") throw Error("Picker disappeared");
          break;
        }
        if (action === "choose") await emoji.click();
        else if (action === "escape") await page.keyboard.press("Escape");
        else await page.locator("#outside").click();
        await panel.waitFor({ state: "detached" });
        await page.waitForTimeout(200);
        console.log(
          await page.evaluate(() => [
            window.saved,
            document.activeElement.getAttribute("data-slot") || document.activeElement.id,
          ]),
        );
      }
      await page.close();
    }
} finally {
  await server.close();
  await browser.close();
}
