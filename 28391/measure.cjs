const fs = require('node:fs')
const { chromium } = require('@playwright/test')
;(async () => {
  const phase = process.argv[2] || 'before'
  const dom = fs.readFileSync(__dirname + '/' + phase + '.html', 'utf8')
  const classes = [...dom.matchAll(/class="([^"]+)"/g)].flatMap(m => m[1].split(' '))
  const tw = await require('tailwindcss').compile(fs.readFileSync(require.resolve('tailwindcss/theme.css'),'utf8') + '\n@tailwind utilities;')
  const css = tw.build(classes)
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--disable-gpu'] })
  try {
    const page = await browser.newPage({ viewport: { width: 1000, height: 700 } })
    const results = []
    for (const width of [104, 420]) {
      await page.setContent(`<style>*{box-sizing:border-box}body{font:14px Arial;margin:32px;color:#222}h2{font-size:24px}p{font-size:14px;color:#555}section{width:${width}px;border:1px solid #888;border-radius:8px;background:#fafafa}button{background:#eee;color:#222;border:1px solid #888}button:hover{background:#ddd}${css}</style><h2>#28391 · German Inline UI actions · ${phase}</h2><p>Actual component DOM · generated Tailwind utilities · card width ${width}px</p><section>${dom}</section>`)
      const row = page.locator('section .flex-row')
      const bounds = await row.boundingBox()
      const buttons = await page.locator('button').all()
      const records = []
      await page.evaluate(() => { window.clicked=[]; document.addEventListener('click', e => { if(e.target.closest('button')) window.clicked.push(e.target.closest('button').textContent) }) })
      for (const button of buttons) {
        const box = await button.boundingBox()
        const overflow = Math.max(0, box.x+box.width-bounds.x-bounds.width)
        records.push({label: await button.textContent(), width:box.width,height:box.height,overflow})
        if(phase==='after') {
          if(overflow > 1 || box.x<bounds.x-1) throw Error(JSON.stringify({width,bounds,box}))
          const fits = await button.evaluate(el => el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1)
          if (!fits) throw Error('Clipped button text')
          await button.click()
        }
      }
      if(phase==='after'&&(await page.evaluate(()=>window.clicked.length))!==2)throw Error('button hit targets failed')
      results.push({width,row:bounds,buttons:records})
      if(width===104) await page.screenshot({path:__dirname+'/'+phase+'.png',fullPage:true})
    }
    fs.writeFileSync(__dirname+'/'+phase+'.json',JSON.stringify(results,null,2))
    console.log(JSON.stringify(results))
  } finally { await browser.close() }
})()
