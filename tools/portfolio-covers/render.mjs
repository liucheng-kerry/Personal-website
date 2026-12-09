import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs'
import fs from 'fs'
const items = [
  { id: 'riemann', src: 'riemann.jpg', W: 1600, H: 900, crop: [0, 0, 1, 1], focus: [0.45, 0.5], kind: '信息图动画', dur: '1:48', title: '黎曼猜想', note: 'Claude 生成 · 深色信息图科普短片' },
  { id: 'cat', src: 'cat.jpg', W: 900, H: 1600, crop: [0, 0, 1, 1], focus: [0.5, 0.5], kind: 'AI 治愈短片', dur: '0:25', title: '猫咪买鱼', note: '夜市烤鱼摊前的小猫' },
  { id: 'feed-ad', src: 'feed-ad.jpg', W: 900, H: 1600, crop: [0.2, 0.2, 1, 0.8], focus: [0.45, 0.3], kind: '信息流广告', dur: '1:10', title: '雁涵·家庭教育', note: '千川 / ADQ 投放素材' },
  { id: 'selection', src: 'selection.jpg', W: 1600, H: 900, crop: [0.04, 0, 0.96, 0.88], focus: [0.5, 0.2], kind: 'MG 讲解动画', dur: '1:28', title: '跨境选品三看', note: 'Claude 生成 · 废热跨境日记' },
  { id: 'drama', src: 'drama.jpg', W: 1200, H: 1200, crop: [0, 0, 1, 0.74], focus: [0.4, 0.3], kind: 'AIGC 短剧', dur: '1:19', title: '混音的真相', note: 'AI 真人短剧 · 家庭题材' },
  { id: 'burger', src: 'burger.jpg', W: 1600, H: 900, crop: [0, 0, 1, 0.86], focus: [0.5, 0.4], kind: 'MG 动画', dur: '0:33', title: '快餐品牌 MG 动画', note: '扁平图形 · 转场节奏练习' },
  { id: 'minimax', src: 'minimax.png', W: 2400, H: 680, crop: [0, 0.22, 1, 0.9], focus: [0.5, 0.5], kind: '本地工作流', dur: '工作流', title: 'MiniMax H3 参考生视频', note: 'ComfyUI 自搭节点流 · 本地运行' },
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
