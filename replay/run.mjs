import { chromium } from '@playwright/test'
import { createServer } from 'vite'
const browser = await chromium.launch()
try {
  for (const mode of [process.argv[2]]) {
    process.env.BEFORE = String(mode === 'before')
    const server = await createServer({ configFile: './vite.config.mjs' })
    try {
      await server.listen()
      const page = await browser.newPage({ permissions: ['clipboard-read', 'clipboard-write'] })
      page.setDefaultTimeout(8500)
      page.on('pageerror', (err) => console.log(err.message))
      for (const lng of ['en', 'zh'])
        for (const width of [500, 360, 780]) {
          await page.setViewportSize({ width, height: 335 })
          await page.goto(server.resolvedUrls.local[0] + '?' + lng)
          const v = page.locator('[data-stream-result]')
          await v.waitFor()
          await page.waitForTimeout(350)
          await v.evaluate((el) => (el.scrollTop = 150))
          const jump = page.locator('button[aria-label="' + (lng === 'en' ? 'Back to bottom' : '回到底部') + '"]')
          await jump.waitFor()
          const copy = page.getByText(lng === 'en' ? 'C: Copy' : 'C 复制', { exact: true })
          await copy.hover({ force: true })
          await page.waitForTimeout(350)
          const a = await copy.boundingBox(),
            b = await jump.boundingBox()
          const hit = await jump.evaluate((el) => {
            const back = el.getBoundingClientRect()
            return [...document.querySelectorAll('[data-stream-result] button')].some((el) => {
              const r = el.getBoundingClientRect()
              return r.bottom > back.top && r.top < back.bottom && r.right > back.left && r.left < back.right
            })
          })
          if (width === 500) await page.screenshot({ path: mode + lng + '.png' })
          const x = Math.min(Math.max(b.x + b.width / 2, a.x + 2), a.x + a.width - 2)
          await page.evaluate(() => navigator.clipboard.writeText('initial'))
          await page.mouse.click(x, a.y + 2)
          await page.waitForTimeout(120)
          const copied = await page.evaluate(async () => (await navigator.clipboard.readText()) === window.sample)
          const y = await v.evaluate((el) => el.scrollTop)
          console.log(lng, width, 'overlap', hit, 'copied', copied, 'scroll', y)
          if (mode === 'before' && (!hit || copied || y === 150)) throw Error('baseline not reproduced')
          if (mode === 'after') {
            if (hit || !copied || y !== 150) throw Error('copy regression')
            await jump.click()
            await page.waitForTimeout(160)
            if (!(await v.evaluate((el) => Math.abs(el.scrollHeight - el.scrollTop - el.clientHeight) < 2)))
              throw Error('bottom')
            await page.goto(server.resolvedUrls.local[0] + '?' + lng + 'short')
            await v.waitFor()
            await page.waitForTimeout(150)
            if (await jump.count()) throw Error('short')
          }
        }
      await page.close()
    } finally {
      await server.close()
    }
  }
} finally {
  await browser.close()
}
