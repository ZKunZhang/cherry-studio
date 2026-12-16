import { writeFileSync } from 'node:fs'

import { chromium } from '@playwright/test'
import { createServer } from 'vite'
let failed = false
const mode = process.argv[2]
process.env.BEFORE = String(mode === 'before')
const server = await createServer({ configFile: './vite.config.mjs' })
const browser = await chromium.launch()
try {
  await server.listen()
  for (const density of [2, 1]) {
    const page = await browser.newPage({ viewport: { width: 204, height: 80 }, deviceScaleFactor: density })
    page.setDefaultTimeout(9000)
    for (const theme of ['dark', 'light'])
      for (const reducedMotion of ['no-preference', 'reduce'])
        for (const lng of ['en', 'zh']) {
          await page.emulateMedia({ reducedMotion })
          await page.goto(server.resolvedUrls.local[0] + '?theme=' + theme + '&lng=' + lng)
          const label = page.getByTestId('message-status-text')
          await label.waitFor()
          await page.waitForTimeout(530)
          const settings = await label.evaluate((el) => [
            getComputedStyle(el).animationName,
            getComputedStyle(el).color,
            getComputedStyle(el).getPropertyValue('--foreground')
          ])
          const reduced = reducedMotion === 'reduce'
          if ((settings[0] === 'none') !== reduced) throw Error('motion mismatch ' + settings)
          const endpoint = await label.evaluate((el) => {
            const probe = document.createElement('span')
            probe.style.color = 'var(--animation-shimmer-end)'
            el.append(probe)
            const color = getComputedStyle(probe).color
            probe.remove()
            const ctx = document.createElement('canvas').getContext('2d')
            ctx.fillStyle = getComputedStyle(document.body).backgroundColor
            ctx.fillRect(0, 0, 2, 1)
            ctx.fillStyle = color
            ctx.fillRect(0, 0, 1, 1)
            const data = ctx.getImageData(0, 0, 2, 1).data
            const L = (i) => {
              const c = data[i] / 255
              return 0.05 + (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
            }
            return Math.max(L(0) / L(4), L(4) / L(0)).toFixed(2)
          })
          let glyph = '',
            worst = 100,
            fail = 0,
            best = 0
          for (let i = 0; i < (reduced ? 1 : 16); i++) {
            await label.evaluate(
              (el, i) =>
                el.getAnimations().forEach((a) => {
                  a.pause()
                  a.currentTime = i * 100
                }),
              i
            )
            await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))))
            const png = await page.screenshot()
            const ratios = await label.evaluate(async (el, data) => {
              const bitmap = await createImageBitmap(await (await fetch('data:image/png;base64,' + data)).blob())
              const canvas = document.createElement('canvas')
              canvas.width = bitmap.width
              canvas.height = bitmap.height
              const ctx = canvas.getContext('2d')
              ctx.drawImage(bitmap, 0, 0)
              const pix = ctx.getImageData(0, 0, canvas.width, canvas.height).data
              const lum = (j) =>
                [0.2126, 0.7152, 0.0722].reduce((l, w, k) => {
                  const c = pix[j + k] / 255
                  return l + w * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
                }, 0)
              const bg = lum(0)
              return Array.from(el.textContent, (_, i) => {
                const range = new Range()
                range.setStart(el.firstChild, i)
                range.setEnd(el.firstChild, i + 1)
                const r = range.getBoundingClientRect(),
                  d = devicePixelRatio
                let max = 1
                for (let y = Math.ceil(r.top * d); y < Math.floor(r.bottom * d); y++)
                  for (let x = Math.ceil(r.left * d); x < Math.floor(r.right * d); x++) {
                    const v = lum(4 * (x + y * canvas.width))
                    max = Math.max(max, (Math.max(bg, v) + 0.05) / (Math.min(bg, v) + 0.05))
                  }
                return max
              })
            }, png.toString('base64'))
            const min = Math.min(...ratios)
            if (min < 4.5) fail++
            best = Math.max(best, min)
            if (min < worst) {
              worst = min
              glyph = (await label.textContent())[ratios.indexOf(min)]
              if (density === 2 && !reduced && lng === 'en') writeFileSync(mode + theme + '.png', png)
            }
          }
          console.log(
            mode,
            density,
            theme,
            lng,
            reducedMotion,
            'endpoint',
            endpoint,
            'glyph',
            glyph,
            'min',
            worst.toFixed(2),
            'max',
            best.toFixed(2),
            'bad frames',
            fail,
            settings.join(' ')
          )
          if (mode === 'after' && (fail || Number(endpoint) < 4.5)) failed = true
        }
    await page.close()
  }
  if (failed) throw Error('low contrast')
} finally {
  await browser.close()
  await server.close()
}
