import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs'
import fs from 'fs'
import { execFileSync } from 'child_process'
const names = process.argv[2] ? process.argv[2].split(',') : ['about', 'work', 'skills', 'contact']
const stills = process.argv[3] === 'stills'
const FPS = 30, SEC = 8, N = FPS * SEC, WORKERS = 4
const b = await chromium.launch()
const pages = await Promise.all(Array.from({ length: WORKERS }, async () => {
  const p = await b.newPage({ viewport: { width: 960, height: 540 } })
  p.on('pageerror', e => console.log('ERR', e.message))
  await p.goto('file:///home/claude/sectionbg/scenes.html')
  return p
}))
for (const n of names) {
  if (stills) {
    for (const u of [0, 0.5]) { const url = await pages[0].evaluate(([n, u]) => renderScene(n, u), [n, u]); fs.writeFileSync(`still_${n}_${u}.jpg`, Buffer.from(url.split(',')[1], 'base64')) }
    continue
  }
  const t0 = Date.now(), dir = `f_${n}`
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir)
  let next = 0
  await Promise.all(pages.map(async (p) => {
    while (next < N) {
      const i = next++
      const url = await p.evaluate(([n, u]) => renderScene(n, u), [n, i / N])
      fs.writeFileSync(`${dir}/f${String(i).padStart(4, '0')}.jpg`, Buffer.from(url.split(',')[1], 'base64'))
    }
  }))
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', `${dir}/f%04d.jpg`, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', `bg-${n}.mp4`])
  execFileSync('cp', [`${dir}/f0000.jpg`, `bg-${n}.jpg`])
  console.log(n, ((Date.now() - t0) / 1000).toFixed(1) + 's', (fs.statSync(`bg-${n}.mp4`).size / 1024).toFixed(0) + 'KB')
}
await b.close()
