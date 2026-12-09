// 网站 BGM：Web Audio 播放，做到真正无缝循环；用增益节点淡入淡出（iPhone 上也有效）
// 默认开启：打开页面就尝试播放；浏览器拦截自动出声时，在访客第一次点击 / 触摸 / 按键时开始
// 访客手动关闭过就记住，之后不再自动播放
import { profile } from '../data/content.js'

const VOL = 0.6
let ctx = null
let gain = null
let source = null
let buffer = null
let loading = null
let wanted = false
let ducked = false
const listeners = new Set()

const playing = () => Boolean(ctx && source && ctx.state === 'running' && wanted)
const state = () => ({ on: wanted, playing: playing(), loading: Boolean(loading) && !buffer })
const emit = () => listeners.forEach((f) => f(state()))
export const subscribeBgm = (f) => { listeners.add(f); f(state()); return () => listeners.delete(f) }

function ramp(to, sec) {
  const t = ctx.currentTime
  gain.gain.cancelScheduledValues(t)
  gain.gain.setValueAtTime(gain.gain.value, t)
  gain.gain.linearRampToValueAtTime(to, t + sec)
}

async function start() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) throw new Error('no audio')
    ctx = new AC()
    gain = ctx.createGain()
    gain.gain.value = 0
    gain.connect(ctx.destination)
  }
  // 没有用户手势时 resume 会一直挂起：最多等 0.4 秒，之后改为等访客交互
  if (ctx.state !== 'running') await Promise.race([ctx.resume().catch(() => {}), new Promise((r) => setTimeout(r, 400))])
  if (!buffer) {
    if (!loading) {
      loading = fetch(profile.bgm)
        .then((r) => r.arrayBuffer())
        .then((a) => new Promise((res, rej) => ctx.decodeAudioData(a, res, rej)))
        .then((b) => { buffer = b; return b })
      emit()
    }
    await loading
  }
  if (!wanted) return
  if (!source) {
    source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.connect(gain)
    source.start()
  }
  if (ctx.state !== 'running') { waitForGesture(); emit(); return }
  ramp(ducked ? 0 : VOL, 1.8)
  emit()
}

export function setBgm(on) {
  wanted = on
  try { localStorage.setItem('lc-bgm', on ? '1' : '0') } catch {}
  if (on) {
    start().catch(() => { wanted = false; loading = null; emit() })
  } else if (ctx && gain) {
    ramp(0, 0.9)
    setTimeout(() => { if (!wanted && ctx.state === 'running') ctx.suspend() }, 1000)
  }
  emit()
}

// 打开视频弹窗时压低，关闭后恢复
export function duckBgm(d) {
  ducked = d
  if (ctx && gain && wanted && ctx.state === 'running') ramp(d ? 0 : VOL, d ? 0.5 : 1.4)
}

// 浏览器拦截时：等访客第一次交互再恢复
let waiting = false
function waitForGesture() {
  if (waiting) return
  waiting = true
  const go = () => {
    waiting = false
    ;['pointerdown', 'keydown', 'touchend'].forEach((t) => document.removeEventListener(t, go, true))
    if (wanted) start().catch(() => {})
  }
  ;['pointerdown', 'keydown', 'touchend'].forEach((t) => document.addEventListener(t, go, true))
}

// 页面打开时调用：除非访客之前手动关闭过，否则默认开启
let inited = false
export function initBgm() {
  if (inited) return
  inited = true
  let off = false
  try { off = localStorage.getItem('lc-bgm') === '0' } catch {}
  if (off) return
  wanted = true
  start().catch(() => { waitForGesture() })
  emit()
}

// 切到其他标签页时暂停，回来继续
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return
    if (document.hidden) ctx.suspend()
    else if (wanted) ctx.resume().then(emit)
  })
}
