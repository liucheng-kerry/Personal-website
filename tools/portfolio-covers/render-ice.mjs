import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs'
import fs from 'fs'
const items = [
  { id: 'ice', src: 'ice.jpg', W: 1600, H: 900, crop: [0, 0, 1, 1], focus: [0.5, 0.5], kind: 'AI 复古广告', dur: '1:29', title: '你掉的是哪支笔', note: '港片质感 · 词典笔产品广告' },
]
const b = await chromium.launch()
const p = await b.newPage()
await p.goto('http://localhost:8790/covers.html')
await p.evaluate(() => document.fonts.load('900 40px "Noto Sans CJK SC"'))
for (const it of items) {
  const url = await p.evaluate((it) => makeCover(it), it)
  fs.writeFileSync(`cover-${it.id}.jpg`, Buffer.from(url.split(',')[1], 'base64'))
  console.log(it.id, fs.statSync(`cover-${it.id}.jpg`).size)
}
await b.close()
