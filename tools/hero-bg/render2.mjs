import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs'
import fs from 'fs'
const fps = 30, T = 16, N = fps * T, WORKERS = Number(process.argv[2] || 4), LIMIT = Number(process.argv[3] || N)
fs.mkdirSync('frames', { recursive: true })
const html = fs.readFileSync('scene.html', 'utf8')
const b = await chromium.launch()
let next = 0, done = 0
const t0 = Date.now()
await Promise.all(Array.from({ length: WORKERS }, async () => {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } })
  await p.setContent(html)
  while (next < LIMIT) {
    const i = next++
    const url = await p.evaluate((t) => { render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.95) }, i / fps)
    fs.writeFileSync(`frames/f${String(i).padStart(4, '0')}.jpg`, Buffer.from(url.split(',')[1], 'base64'))
    if (++done % 60 === 0) console.log(done, ((Date.now() - t0) / done).toFixed(0) + 'ms/frame')
  }
}))
console.log('done', done, ((Date.now() - t0) / 1000).toFixed(1) + 's')
await b.close()
