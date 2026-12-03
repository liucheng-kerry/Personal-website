import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// 动效总入口：只动 transform / opacity / clip-path，保证帧率
// 节奏：长时长（1.2–2s）+ expo / power4 缓动，没有回弹
export const motionReady = Boolean(gsap && ScrollTrigger)
if (motionReady) gsap.registerPlugin(ScrollTrigger)

const EASE = 'expo.out'
const EASE_IO = 'power4.inOut'
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]

export function initMotion() {
  if (!motionReady) return () => {}
  const mm = gsap.matchMedia()
  mm.add({ motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' }, (ctx) => {
    const loader = $('[data-loader]')
    if (ctx.conditions.reduce) {
      if (loader) loader.style.display = 'none'
      return
    }
    const unlock = intro(loader)
    heroScroll()
    bigTitles()
    masks()
    about()
    projects()
    reel()
    skills()
    contact()
    if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh())
    return unlock
  })
  return () => mm.revert()
}

/* ---------------- 首屏开场 ---------------- */
function intro(loader) {
  let quick = false
  try {
    quick = sessionStorage.getItem('lc-intro') === '1'
    sessionStorage.setItem('lc-intro', '1')
  } catch {}

  // 开场期间锁住滚动
  const html = document.documentElement
  html.style.overflow = 'hidden'
  const unlock = () => { html.style.overflow = '' }

  const tl = gsap.timeline({ defaults: { ease: EASE } })
  let T = 0.15

  if (loader) {
    const count = $('[data-loader-count]', loader)
    const bar = $('[data-loader-bar]', loader)
    const d = quick ? 0.55 : 1.6
    const n = { v: 0 }
    tl.to(n, { v: 100, duration: d, ease: 'power3.inOut', onUpdate: () => { count.textContent = String(Math.round(n.v)).padStart(3, '0') } }, 0)
      .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: d, ease: 'power3.inOut' }, 0)
      .to($$('.loader-inner .mask-inner', loader), { yPercent: -110, duration: 0.8, ease: 'power3.in', stagger: 0.06 }, d - 0.1)
      .to(loader, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.4, ease: EASE_IO }, d + 0.3)
      .set(loader, { display: 'none' })
    T = d + 0.75
  }

  tl.call(unlock, null, T + 0.6)
    // 背景从放大状态缓慢归位
    .fromTo('.hero-media', { scale: 1.32 }, { scale: 1, duration: 3, ease: 'expo.out' }, T - 0.45)
    // 中文名：每个字从遮罩下方升起，从拉长压扁的状态归位
    .fromTo('.hero-cn .ch',
      { yPercent: 130, scaleY: 2.6, skewY: 14, transformOrigin: '50% 100%' },
      { yPercent: 0, scaleY: 1, skewY: 0, duration: 1.8, stagger: 0.14 }, T + 0.1)
    // 英文名：遮罩从左揭开，字距从宽收紧
    .fromTo('.hero-en',
      { clipPath: 'inset(-10% 100% -10% 0%)', letterSpacing: '0.55em' },
      { clipPath: 'inset(-10% 0% -10% 0%)', letterSpacing: '0.14em', duration: 2, ease: 'expo.inOut' }, T + 0.35)
    .fromTo(['.hero-role .mask-inner', '.hero-line .mask-inner', '.hero-sub .mask-inner'],
      { yPercent: 115 }, { yPercent: 0, duration: 1.5, stagger: 0.12 }, T + 0.75)
    .fromTo('.hero-actions .btn', { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, stagger: 0.1, clearProps: 'transform,opacity' }, T + 1.05)
    .fromTo(['.nav-logo', '.nav-links a', '.nav-cta', '.nav-toggle'], { y: -34, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, stagger: 0.06, clearProps: 'transform,opacity' }, T + 0.9)
    .fromTo('.hero-bar', { scaleX: 0, transformOrigin: '0% 50%' }, { scaleX: 1, duration: 2, ease: 'expo.inOut', clearProps: 'transform' }, T + 0.8)

  return unlock
}

function heroScroll() {
  const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
  gsap.to('.hero-inner', { yPercent: -22, opacity: 0.1, ease: 'none', scrollTrigger: st })
  gsap.to(['.hero-video', '.plexus'], { yPercent: 14, scale: 1.1, ease: 'none', scrollTrigger: { ...st } })
}

/* ---------------- 英文大标题 ---------------- */
function bigTitles() {
  $$('[data-big-title]').forEach((el) => {
    gsap.fromTo($$('.ch', el),
      { yPercent: 135, scaleY: 1.9, skewX: -16, transformOrigin: '50% 100%' },
      { yPercent: 0, scaleY: 1, skewX: 0, duration: 1.7, ease: EASE, stagger: 0.045,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
    // 停留期间整行缓慢横移，像镜头推移
    gsap.fromTo($('.split', el), { xPercent: 3 }, { xPercent: -5, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.4 } })
  })
}

/* ---------------- 标题与段落遮罩 ---------------- */
function masks() {
  $$('section:not(.hero) .mask').forEach((m) => {
    if (m.closest('[data-loader]')) return
    gsap.fromTo($('.mask-inner', m), { yPercent: 108 }, {
      yPercent: 0, duration: 1.5, ease: EASE, delay: 0.3,
      scrollTrigger: { trigger: m, start: 'top 90%', once: true },
    })
  })
}

/* ---------------- 个人经历 ---------------- */
function about() {
  const ph = $('.about-photo')
  if (ph) {
    gsap.timeline({ scrollTrigger: { trigger: ph, start: 'top 82%', once: true } })
      .fromTo($('img', ph), { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.28, transformOrigin: '50% 100%' },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 2, ease: EASE_IO })
      .fromTo('.about-halo', { scale: 0.35, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.4, ease: EASE }, 0.3)
      .fromTo('.about-photo figcaption', { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 1.4, ease: EASE }, 1)
    gsap.fromTo(ph, { y: 70 }, { y: -70, ease: 'none', scrollTrigger: { trigger: ph, start: 'top bottom', end: 'bottom top', scrub: 1.2 } })
  }

  revealBatch('.about-contact > div', { y: 40 }, { stagger: 0.1 })

  // 数据卡：带透视翻起（数字计数由 CountUp 组件负责）
  const stats = $$('.stat')
  gsap.set(stats, { y: 110, opacity: 0, rotationX: -28, transformPerspective: 1100, transformOrigin: '50% 100%' })
  ScrollTrigger.batch(stats, {
    start: 'top 90%', once: true,
    onEnter: (els) => {
      gsap.to(els, { y: 0, opacity: 1, rotationX: 0, duration: 1.6, ease: EASE, stagger: 0.13, clearProps: 'transform' })
    },
  })

  revealBatch('.timeline li', { y: 60 }, { stagger: 0.14 })
}

/* ---------------- 精选项目 ---------------- */
function projects() {
  const cards = $$('.project')
  if (!cards.length) return
  gsap.set(cards, { y: 150, opacity: 0 })
  gsap.set($$('.project-cover'), { clipPath: 'inset(100% 0% 0% 0%)' })
  gsap.set($$('.project-cover-inner'), { scale: 1.45 })
  gsap.set($$('.project-body > *'), { y: 44, opacity: 0 })

  ScrollTrigger.batch(cards, {
    start: 'top 86%', once: true,
    onEnter: (els) => els.forEach((el, i) => {
      gsap.timeline({ delay: i * 0.2, defaults: { ease: EASE } })
        .to(el, { y: 0, opacity: 1, duration: 1.5, clearProps: 'transform,opacity' })
        .to($('.project-cover', el), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.7, ease: EASE_IO }, 0.05)
        .to($('.project-cover-inner', el), { scale: 1, duration: 2.2 }, 0.05)
        .to($$('.project-body > *', el), { y: 0, opacity: 1, duration: 1.3, stagger: 0.08, clearProps: 'transform,opacity' }, 0.55)
    }),
  })

  // 封面视差
  $$('.project-cover').forEach((cv) => {
    gsap.fromTo($('.project-cover-inner', cv), { yPercent: -6 }, { yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: cv, start: 'top bottom', end: 'bottom top', scrub: 1 } })
  })
}

/* ---------------- 抖音作品 ---------------- */
function reel() {
  const tiles = $$('.vtile')
  if (!tiles.length) return
  gsap.set(tiles, { y: 90, opacity: 0 })
  gsap.set($$('.vtile-btn'), { clipPath: 'inset(100% 0% 0% 0% round 16px)' })
  ScrollTrigger.create({
    trigger: '.reel', start: 'top 85%', once: true,
    onEnter: () => {
      gsap.to(tiles, { y: 0, opacity: 1, duration: 1.4, ease: EASE, stagger: 0.12, clearProps: 'transform,opacity' })
      gsap.to($$('.vtile-btn'), { clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.6, ease: EASE_IO, stagger: 0.12, clearProps: 'clipPath' })
    },
  })
  revealBatch('.reel-ctrl > *', { y: 30 }, { stagger: 0.08 })
}

/* ---------------- 个人优势 ---------------- */
function skills() {
  $$('.skill-group').forEach((g) => {
    const name = $('.skill-group-name', g)
    const cards = $$('.skill', g)
    gsap.set(name, { x: -40, opacity: 0 })
    gsap.set(cards, { y: 110, opacity: 0, rotationX: -22, transformPerspective: 1200, transformOrigin: '50% 0%' })
    ScrollTrigger.create({
      trigger: g, start: 'top 84%', once: true,
      onEnter: () => {
        gsap.to(name, { x: 0, opacity: 1, duration: 1.3, ease: EASE })
        gsap.to(cards, { y: 0, opacity: 1, rotationX: 0, duration: 1.6, ease: EASE, stagger: 0.13, delay: 0.1, clearProps: 'transform' })
      },
    })
  })
  // AE 图层条像时间线一样依次生长
  const bars = $$('.layer-bar')
  if (bars.length) {
    gsap.set(bars, { scaleX: 0, transformOrigin: '0% 50%' })
    ScrollTrigger.create({
      trigger: '.layers', start: 'top 85%', once: true,
      onEnter: () => gsap.to(bars, { scaleX: 1, duration: 1.6, ease: EASE_IO, stagger: 0.14, delay: 0.4 }),
    })
  }
}

/* ---------------- 联系页 ---------------- */
function contact() {
  const title = $('.contact-title')
  if (title) {
    gsap.fromTo($$('.ch', title),
      { yPercent: 125, scaleY: 2.2, skewY: 10, transformOrigin: '50% 100%' },
      { yPercent: 0, scaleY: 1, skewY: 0, duration: 1.8, ease: EASE, stagger: 0.06,
        scrollTrigger: { trigger: title, start: 'top 85%', once: true } })
  }
  revealBatch('.cline', { y: 50 }, { stagger: 0.12 })
  const qr = $('.qr')
  if (qr) {
    gsap.fromTo(qr, { scale: 0.5, rotation: -24, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 1.8, ease: EASE, clearProps: 'transform,opacity',
      scrollTrigger: { trigger: qr, start: 'top 92%', once: true } })
  }
  gsap.fromTo('.contact-glow', { scale: 0.6, opacity: 0.4 }, { scale: 1.15, opacity: 1, ease: 'none',
    scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom bottom', scrub: 1.2 } })
}

/* 通用：先隐藏，进入视口后交错出现 */
function revealBatch(sel, from, { stagger = 0.1 } = {}) {
  const els = $$(sel)
  if (!els.length) return
  gsap.set(els, { ...from, opacity: 0 })
  ScrollTrigger.batch(els, {
    start: 'top 92%', once: true,
    onEnter: (b) => gsap.to(b, { x: 0, y: 0, opacity: 1, duration: 1.3, ease: EASE, stagger, clearProps: 'transform,opacity' }),
  })
}
