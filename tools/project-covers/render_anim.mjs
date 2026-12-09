import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs'
import fs from 'fs'
import { execFileSync } from 'child_process'
const names = process.argv[2] ? process.argv[2].split(',') : ['aigc', 'feed', 'comfy', 'human', 'ip', 'ae']
const FPS = 30, SEC = 6, N = FPS * SEC, WORKERS = 4, SCALE = 2 / 3
const b = await chromium.launch()
const pages = await Promise.all(Array.from({ length: WORKERS }, async () => {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } })
  p.on('pageerror', e => console.log('ERR', e.message))
  await p.goto('http://localhost:8777/covers.html')
  await p.evaluate(async () => { await document.fonts.ready; await Promise.allSettled([...document.images].map(i => i.decode())) })
  return p
}))
for (const n of names) {
  const t0 = Date.now()
  const dir = `anim_${n}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir)
  let next = 0
  await Promise.all(pages.map(async (p) => {
    while (next < N) {
      const i = next++
      const url = await p.evaluate(([n, u, s]) => renderScene(n, u, s, 'image/jpeg'), [n, i / N, SCALE])
      fs.writeFileSync(`${dir}/f${String(i).padStart(4, '0')}.jpg`, Buffer.from(url.split(',')[1], 'base64'))
    }
  }))
  // 首帧 1920 高清海报
  const poster = await pages[0].evaluate((n) => renderScene(n, 0, 1, 'image/webp'), n)
  fs.writeFileSync(`${n}.webp`, Buffer.from(poster.split(',')[1], 'base64'))
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', `${dir}/f%04d.jpg`, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', `${n}.mp4`])
  console.log(n, ((Date.now() - t0) / 1000).toFixed(1) + 's', (fs.statSync(`${n}.mp4`).size / 1024).toFixed(0) + 'KB')
}
await b.close()
