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
  if (location.hash && location.hash !== '#top' && document.getElementById(location.hash.slice(1))) {
    if (loader) loader.style.display = 'none'
    return () => {}
  }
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
    const line = $('.loader-line', loader)
    const flare = $('.loader-flare', loader)
    const top = $('.loader-top', loader)
    const bottom = $('.loader-bottom', loader)
    const k = quick ? 0.06 : 0.28
    tl
      // 光线从中心向两侧划开
      .fromTo(line, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 1.1 * k, ease: 'expo.inOut' }, 0.15)
      .fromTo(flare, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9 * k, ease: 'expo.out' }, 0.15 + 0.6 * k)
      // 光线一闪，把画面上下切开
      .to(line, { scaleY: 3, duration: 0.25 * k, ease: 'power2.in' }, 1.15 * k)
      .to(top, { yPercent: -100, duration: 1.3 * k, ease: EASE_IO }, 1.3 * k)
      .to(bottom, { yPercent: 100, duration: 1.3 * k, ease: EASE_IO }, 1.3 * k)
      .to(line, { scaleX: 1.4, scaleY: 0, opacity: 0, duration: 0.7 * k, ease: 'power3.out' }, 1.4 * k)
      .to(flare, { scale: 2.6, opacity: 0, duration: 0.9 * k, ease: 'power3.out' }, 1.35 * k)
      .set(loader, { display: 'none' })
    T = 1.55 * k
  }

  tl.timeScale(1.7)
  tl.call(unlock, null, T + 0.35)
    // 背景从放大状态缓慢归位
    .fromTo('.hero-media', { scale: 1.06 }, { scale: 1, duration: 3, ease: 'expo.out' }, Math.max(0, T - 0.45))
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
    .fromTo(['.nav-logo', '.nav-links a', '.sound-toggle', '.nav-gh', '.nav-cta', '.nav-toggle'], { y: -34, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, stagger: 0.06, clearProps: 'transform,opacity' }, T + 0.9)
    // 跑马灯从左往右揭开，作品入口淡入
    .fromTo('.hero-marquee', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 2, ease: 'expo.inOut', clearProps: 'clipPath' }, T + 0.8)
    .fromTo('.hero-film', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 1, clearProps: 'transform,opacity' }, T + 1.2)

  return unlock
}

function heroScroll() {
  const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
  gsap.to('.hero-inner', { yPercent: -22, opacity: 0.1, ease: 'none', scrollTrigger: st })
  gsap.to(['.hero-video'], { yPercent: 14, scale: 1.1, ease: 'none', scrollTrigger: { ...st } })
}

/* ---------------- 英文大标题：每个模块一种进场 ---------------- */
// rise：从下方升起并压缩归位；slide：从右侧横向滑入；flip：沿底边翻起；drop：从上方落下
const TITLE_FROM = {
  rise: { yPercent: 135, scaleY: 1.9, skewX: -16, transformOrigin: '50% 100%' },
  slide: { xPercent: 130, skewX: -24, transformOrigin: '0% 50%' },
  flip: { rotationX: -110, yPercent: 30, transformPerspective: 700, transformOrigin: '50% 100%' },
  drop: { yPercent: -135, scaleY: 1.7, transformOrigin: '50% 0%' },
}
function bigTitles() {
  $$('[data-big-title]').forEach((el) => {
    const from = TITLE_FROM[el.dataset.variant] || TITLE_FROM.rise
    gsap.fromTo($$('.ch', el), from, {
      xPercent: 0, yPercent: 0, scaleY: 1, skewX: 0, rotationX: 0, duration: 1.7, ease: EASE,
      stagger: el.dataset.variant === 'slide' ? 0.035 : 0.045,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
    // 停留期间整行缓慢横移，像镜头推移
    gsap.fromTo($('.split', el), { xPercent: 1 }, { xPercent: 0, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.4 } })
  })
}

/* ---------------- 标题与段落遮罩 ---------------- */
function masks() {
  $$('section:not(.hero) .mask').forEach((m) => {
    gsap.fromTo($('.mask-inner', m), { yPercent: 108 }, {
      yPercent: 0, duration: 1.5, ease: EASE, delay: 0.3,
      scrollTrigger: { trigger: m, start: 'top 90%', once: true },
    })
  })
}

/* ---------------- 个人经历 ---------------- */
function about() {
  // 整个板块像一张圆角幕布，从首屏下方展开到满屏
  gsap.fromTo('.about', { clipPath: 'inset(7% 4% 0% 4% round 48px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
    scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'top 20%', scrub: 1 },
  })

  const ph = $('.about-photo')
  if (ph) {
    gsap.timeline({ scrollTrigger: { trigger: ph, start: 'top 82%', once: true } })
      .fromTo($('img', ph), { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.28, transformOrigin: '50% 100%' },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 2, ease: EASE_IO })
      .fromTo('.about-halo', { scale: 0.35, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.4, ease: EASE }, 0.3)
      .fromTo('.about-photo figcaption', { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 1.4, ease: EASE }, 1)
    gsap.fromTo(ph, { y: 70 }, { y: -70, ease: 'none', scrollTrigger: { trigger: ph, start: 'top bottom', end: 'bottom top', scrub: 1.2 } })
  }

  revealBatch('.about-contact > div', { x: -36 }, { stagger: 0.1 })

  // 数据卡：从左往右擦出，卡内文字跟着滑入
  const stats = $$('.stat')
  gsap.set(stats, { clipPath: 'inset(0% 100% 0% 0% round 22px)' })
  gsap.set($$('.stat > :not(.spotlight-card__light):not(.spotlight-card__grain):not(.spotlight-card__border):not(.spotlight-card__edge)'), { x: -40, opacity: 0 })
  ScrollTrigger.batch(stats, {
    start: 'top 90%', once: true,
    onEnter: (els) => els.forEach((el, i) => {
      gsap.timeline({ delay: i * 0.14 })
        .to(el, { clipPath: 'inset(0% 0% 0% 0% round 22px)', duration: 1.4, ease: EASE_IO, clearProps: 'clipPath' })
        .to($$('.stat-value, .stat-label, .stat-note', el), { x: 0, opacity: 1, duration: 1.2, ease: EASE, stagger: 0.08, clearProps: 'transform,opacity' }, 0.35)
    }),
  })

  timeline()
}

// 经历时间线：主轴随滚动从上往下画出，每条经历依次点亮节点、揭开时间、滑入内容
function timeline() {
  const ol = $('.timeline-list')
  if (!ol) return
  gsap.fromTo('.tl-spine-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: ol, start: 'top 75%', end: 'bottom 55%', scrub: 1 } })
  $$('li', ol).forEach((li) => {
    const dot = $('.tl-dot', li)
    gsap.set(dot, { scale: 0 })
    gsap.set($('.tl-time-inner', li), { yPercent: 110 })
    gsap.set($('.tl-head', li), { x: 70, opacity: 0 })
    gsap.set($('.tl-desc', li), { y: 24, opacity: 0 })
    ScrollTrigger.create({
      trigger: li, start: 'top 80%', once: true,
      onEnter: () => {
        gsap.timeline({ defaults: { ease: EASE } })
          .to(dot, { scale: 1, duration: 1, clearProps: 'transform' })
          .fromTo(dot, { boxShadow: '0 0 0 0 rgba(255,122,47,.55)' }, { boxShadow: '0 0 0 18px rgba(255,122,47,0)', duration: 1.4, ease: 'power2.out', clearProps: 'boxShadow' }, 0.1)
          .to($('.tl-time-inner', li), { yPercent: 0, duration: 1.3 }, 0.15)
          .to($('.tl-head', li), { x: 0, opacity: 1, duration: 1.4, clearProps: 'transform,opacity' }, 0.25)
          .to($('.tl-desc', li), { y: 0, opacity: 1, duration: 1.3, clearProps: 'transform,opacity' }, 0.45)
      },
    })
  })
}

/* ---------------- 精选项目 ---------------- */
// 宽卡：封面从中间向两边展开；左栏卡：从左擦入；右栏卡：从右擦入
function projects() {
  const cards = $$('.project')
  if (!cards.length) return
  const grid = $('.project-grid')
  const mid = grid ? grid.getBoundingClientRect().left + grid.clientWidth / 2 : window.innerWidth / 2
  cards.forEach((el) => {
    const wide = el.classList.contains('is-wide')
    const left = el.getBoundingClientRect().left + el.offsetWidth / 2 < mid
    el.dataset.enter = wide ? 'center' : left ? 'left' : 'right'
  })
  const CLIP = { center: 'inset(0% 50% 0% 50%)', left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)' }
  cards.forEach((el) => {
    const dir = el.dataset.enter
    gsap.set(el, { opacity: 0, y: dir === 'center' ? 90 : 60, x: dir === 'left' ? -70 : dir === 'right' ? 70 : 0, rotation: dir === 'left' ? -1.2 : dir === 'right' ? 1.2 : 0 })
    gsap.set($('.project-cover', el), { clipPath: CLIP[dir] })
    gsap.set($('.project-cover-inner', el), { scale: dir === 'center' ? 1.3 : 1.45 })
    gsap.set($$('.project-body > *', el), { x: dir === 'right' ? -40 : 40, opacity: 0 })
  })
  ScrollTrigger.batch(cards, {
    start: 'top 86%', once: true,
    onEnter: (els) => els.forEach((el, i) => {
      gsap.timeline({ delay: i * 0.2, defaults: { ease: EASE } })
        .to(el, { opacity: 1, x: 0, y: 0, rotation: 0, duration: 1.6, clearProps: 'transform,opacity' })
        .to($('.project-cover', el), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: EASE_IO }, 0.05)
        .to($('.project-cover-inner', el), { scale: 1, duration: 2.2 }, 0.05)
        .to($$('.project-body > *', el), { x: 0, opacity: 1, duration: 1.3, stagger: 0.08, clearProps: 'transform,opacity' }, 0.6)
    }),
  })

  // 封面视差
  $$('.project-cover').forEach((cv) => {
    gsap.fromTo($('.project-cover-inner', cv), { yPercent: -6 }, { yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: cv, start: 'top bottom', end: 'bottom top', scrub: 1 } })
  })

  // 千川数据：条形图依次生长，超过 100 万的两条最后亮起
  const ledger = $('.ledger')
  if (ledger) {
    const bars = $$('.ledger-bar', ledger)
    gsap.set(bars, { scaleX: 0 })
    gsap.set($$('.ledger-row:not(.ledger-axis)', ledger), { y: 24, opacity: 0 })
    gsap.set([$('.ledger-head', ledger), $('.ledger-axis', ledger), $('.ledger-note', ledger)], { opacity: 0 })
    ScrollTrigger.create({
      trigger: ledger, start: 'top 85%', once: true,
      onEnter: () => {
        gsap.timeline({ defaults: { ease: EASE } })
          .to($('.ledger-head', ledger), { opacity: 1, duration: 1 })
          .to($$('.ledger-row:not(.ledger-axis)', ledger), { y: 0, opacity: 1, duration: 1.2, stagger: 0.12, clearProps: 'transform,opacity' }, 0.1)
          .to(bars, { scaleX: 1, duration: 1.9, ease: EASE_IO, stagger: 0.18 }, 0.3)
          .to($('.ledger-axis', ledger), { opacity: 1, duration: 1 }, 1.2)
          .to($('.ledger-note', ledger), { opacity: 1, duration: 1 }, 1.4)
      },
    })
  }
}

/* ---------------- 作品集：每行像底片冲洗，从中线向上下展开，画面随之回落 ---------------- */
function reel() {
  const items = $$('.pf-btn')
  if (!items.length) return
  gsap.set(items, { clipPath: 'inset(50% 0% 50% 0% round 14px)' })
  gsap.set($$('.pf-cover'), { scale: 1.25 })
  // 按进入视口的批次冲洗：同一行的几件一起展开，前后错开
  ScrollTrigger.batch(items, {
    start: 'top 90%', once: true,
    onEnter: (batch) => {
      gsap.to(batch, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.3, ease: EASE, stagger: 0.12, clearProps: 'clipPath' })
      gsap.to(batch.map((b) => b.querySelector('.pf-cover')), { scale: 1, duration: 1.8, ease: EASE, stagger: 0.12, clearProps: 'transform' })
    },
  })
  revealBatch('.pf-more', { y: 30 })
}

/* ---------------- 个人优势：三组各用一种进场 ---------------- */
function skills() {
  $$('.skill-group').forEach((g) => {
    const name = $('.skill-group-name', g)
    const cards = $$('.skill', g)
    const kind = g.classList.contains('group-AI') ? 'swing' : g.classList.contains('group-Agent') ? 'unfold' : 'sweep'
    gsap.set(name, { x: -40, opacity: 0 })
    if (kind === 'swing') gsap.set(cards, { rotationY: 70, x: -50, opacity: 0, transformPerspective: 1400, transformOrigin: '0% 50%' })
    if (kind === 'unfold') gsap.set(cards, { clipPath: 'inset(100% 0% 0% 0% round 16px)', y: 70 })
    if (kind === 'sweep') gsap.set(cards, { clipPath: 'inset(0% 100% 0% 0% round 16px)' })
    const flow = $$('.sf-flow li', g)
    if (flow.length) gsap.set(flow, { scale: 0.6, opacity: 0 })
    const lines = $$('.ac-lines li:not(.ac-idle)', g)
    if (lines.length) gsap.set(lines, { clipPath: 'inset(0% 100% 0% 0%)' })

    ScrollTrigger.create({
      trigger: g, start: 'top 84%', once: true,
      onEnter: () => {
        gsap.to(name, { x: 0, opacity: 1, duration: 1.3, ease: EASE })
        if (kind === 'swing') gsap.to(cards, { rotationY: 0, x: 0, opacity: 1, duration: 1.8, ease: EASE, stagger: 0.14, delay: 0.1, clearProps: 'transform,opacity' })
        if (kind === 'unfold') gsap.to(cards, { clipPath: 'inset(0% 0% 0% 0% round 16px)', y: 0, duration: 1.6, ease: EASE_IO, stagger: 0.16, delay: 0.1, clearProps: 'clipPath,transform' })
        if (kind === 'sweep') gsap.to(cards, { clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.7, ease: EASE_IO, delay: 0.1, clearProps: 'clipPath' })
        // skill 工作流：步骤像流水线一样逐个点亮
        if (flow.length) gsap.to(flow, { scale: 1, opacity: 1, duration: 0.9, ease: EASE, stagger: 0.09, delay: 0.9, clearProps: 'transform,opacity' })
        // 终端面板：每行像打字一样从左往右出现（steps 缓动模拟逐字）
        if (lines.length) gsap.to(lines, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'steps(22)', stagger: 0.45, delay: 1, clearProps: 'clipPath' })
      },
    })
  })
  // AE 图层条像时间线一样依次生长
  const bars = $$('.layer-bar')
  if (bars.length) {
    gsap.set(bars, { scaleX: 0, transformOrigin: '0% 50%' })
    ScrollTrigger.create({
      trigger: '.layers', start: 'top 85%', once: true,
      onEnter: () => gsap.to(bars, { scaleX: 1, duration: 1.6, ease: EASE_IO, stagger: 0.14, delay: 0.8 }),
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
  // 每行联系方式：分隔线从左往右画出，文字随后滑入
  const lines = $$('.cline')
  gsap.set(lines, { clipPath: 'inset(0% 100% 0% 0%)' })
  gsap.set($$('.cline > *'), { x: -30, opacity: 0 })
  ScrollTrigger.batch(lines, {
    start: 'top 92%', once: true,
    onEnter: (els) => els.forEach((el, i) => {
      gsap.timeline({ delay: i * 0.12 })
        .to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: EASE_IO, clearProps: 'clipPath' })
        .to($$(':scope > *', el), { x: 0, opacity: 1, duration: 1.1, ease: EASE, stagger: 0.07, clearProps: 'transform,opacity' }, 0.3)
    }),
  })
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
