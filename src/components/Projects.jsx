import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Accounts from './Accounts.jsx'
import { film, portfolio, profile, projects } from '../data/content.js'
import { BigTitle, Mask } from '../motion/Split.jsx'
import CountUp from '../motion/CountUp.jsx'
import SpotlightCard from './SpotlightCard.jsx'
import SectionBg from './SectionBg.jsx'
import { noOwnBorder, spotProject } from '../motion/spotlight.js'
import { duckBgm } from '../motion/bgm.js'

// 没有封面图时，用项目色生成一张点线网络占位图（每张随种子不同）
function CoverArt({ seed, accent, label }) {
  let s = seed * 9301 + 49297
  const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  const pts = Array.from({ length: 26 }, () => [rand() * 800, rand() * 450])
  const lines = []
  pts.forEach((a, i) =>
    pts.slice(i + 1).forEach((b) => {
      const d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (d < 190) lines.push([a, b, 1 - d / 190])
    }),
  )
  return (
    <svg className="cover-art" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
        <radialGradient id={`g${seed}`} cx="70%" cy="30%" r="80%">
          <stop offset="0" stopColor={accent} stopOpacity="0.55" />
          <stop offset="0.55" stopColor={accent} stopOpacity="0.08" />
          <stop offset="1" stopColor="#081a24" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="#0d2734" />
      <rect width="800" height="450" fill={`url(#g${seed})`} />
      {lines.map(([a, b, o], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={accent} strokeOpacity={o * 0.6} strokeWidth="1" />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 5 === 0 ? 3.2 : 1.8} fill="#fff4ea" />
      ))}
    </svg>
  )
}

// 悬停静音预览，点击打开弹窗带声音播放
// 千川投放数据：单条素材消耗排行，带 100 万参考线；条形图入场时生长（motion.js），数字计数（CountUp）
function Ledger({ d }) {
  const pct = (v) => `${Math.min(100, (v / d.max) * 100).toFixed(2)}%`
  return (
    <figure className="ledger">
      <figcaption className="ledger-head">
        <span>{d.title}</span>
        <span className="ledger-period">{d.period}</span>
      </figcaption>
      <div className="ledger-rows" style={{ '--mark': pct(d.mark) }}>
        <div className="ledger-row ledger-axis" aria-hidden="true">
          <span />
          <span className="ledger-track"><span className="ledger-mark">{d.mark} 万</span></span>
          <span />
        </div>
        {d.rows.map((r) => (
          <div className={`ledger-row ${r.value >= d.mark ? 'is-over' : ''}`} key={r.name} data-count-host>
            <span className="ledger-name">{r.name}</span>
            <span className="ledger-track">
              <span className="ledger-bar" style={{ width: pct(r.value) }} />
            </span>
            <span className="ledger-value"><CountUp value={String(r.value)} />万</span>
          </div>
        ))}
      </div>
      <p className="ledger-note">{d.note}</p>
    </figure>
  )
}

// 项目封面循环动画：进入视口才加载并播放，离开就暂停；开始播放后再淡入，避免黑帧
function CoverVideo({ src }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.getAttribute('src')) v.setAttribute('src', src)
        v.play().catch(() => {})
      } else v.pause()
    }, { threshold: 0.2 })
    io.observe(v)
    return () => io.disconnect()
  }, [src])
  return <video ref={ref} className={`cover-video ${on ? 'is-on' : ''}`} muted loop playsInline preload="none" aria-hidden="true" onPlaying={() => setOn(true)} />
}

function PfItem({ it, onOpen }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  const [broken, setBroken] = useState(false)
  const isVideo = it.type === 'video'
  const play = () => {
    const v = ref.current
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return
    if (!v.src) v.src = it.src
    v.play().catch(() => {})
  }
  const stop = () => {
    ref.current?.pause()
    setOn(false)
  }
  return (
    <figure className={`pf-item ${on ? 'is-live' : ''} ${it.ar < 1 ? 'is-tall' : ''}`} data-id={it.id} style={{ '--ar': it.ar }}>
      <button
        className="pf-btn"
        onMouseEnter={isVideo ? play : undefined}
        onMouseLeave={isVideo ? stop : undefined}
        onFocus={isVideo ? play : undefined}
        onBlur={isVideo ? stop : undefined}
        onClick={() => { stop(); onOpen(it) }}
        aria-label={`${isVideo ? '播放' : '查看大图'}：${it.title}，${it.kind}`}
      >
        {broken ? (
          // 封面加载失败时的兜底：至少显示分类和标题，不留空白
          <span className="pf-fallback" aria-hidden="true">
            <small>{it.kind}{it.dur ? ` · ${it.dur}` : ''}</small>
            <strong>{it.title}</strong>
          </span>
        ) : (
          <img className="pf-cover" src={it.cover} alt="" loading="lazy" onError={() => setBroken(true)} />
        )}
        {isVideo && <video ref={ref} className="pf-video" muted loop playsInline preload="none" aria-hidden="true" onPlaying={() => setOn(true)} />}
        <span className="pf-hint" aria-hidden="true">{isVideo ? '点开看完整版' : '点开看大图'}</span>
      </button>
      <figcaption className="sr-only">{`${it.title}，${it.note}`}</figcaption>
    </figure>
  )
}

function Lightbox({ v, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    const trigger = document.activeElement
    const dialog = closeRef.current?.closest('dialog')
    dialog?.showModal()
    closeRef.current?.focus()
    const video = v.type !== 'image'
    if (video) duckBgm(true)

    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      trigger?.focus({ preventScroll: true })
      document.body.style.overflow = ''
      if (video) duckBgm(false)
    }
  }, [onClose, v.type])
  // 用 portal 挂到 body 下：脱离板块的层级与定位，保证弹窗始终铺满整个屏幕
  return createPortal(
    <dialog className="lightbox" onCancel={onClose} aria-modal="true" aria-label={v.title} onClick={onClose}>
      <div className="lightbox-inner" style={{ '--ar': v.fullAr || v.ar }} onClick={(e) => e.stopPropagation()}>
        {v.type === 'image' ? (
          <img className="lightbox-media" src={v.src} alt={v.title} />
        ) : (
          <video className="lightbox-media" src={v.src} poster={v.cover} controls autoPlay playsInline />
        )}
        <div className="lightbox-bar">
          <div>
            <strong>{v.title}</strong>
            <span>{v.kind} · {v.note}</span>
          </div>
          <button ref={closeRef} className="btn btn-ghost btn-sm" onClick={onClose}>关闭</button>
        </div>
      </div>
    </dialog>,
    document.body,
  )
}

export default function Projects() {
  const [active, setActive] = useState(null)
  const close = useCallback(() => setActive(null), [])

  return (
    <section className="work band" id="work">
      <SectionBg name="work" />
      <div className="wrap">
        <BigTitle text="SELECTED WORK" variant="slide" />
        <div className="section-head pf-head">
          <div>
            <Mask as="h2" className="h2">精选作品</Mask>
            <Mask as="p" className="section-note">产品演示、AI 短片、MG 动画与信息流广告。</Mask>
          </div>
          {profile.douyinUrl && (
            <a className="btn btn-ghost pf-more" href={profile.douyinUrl} target="_blank" rel="noreferrer">
              打开抖音主页
            </a>
          )}
        </div>
        <article className="featured-film">
          <div className="feature-title">
            <span>同宠 &nbsp; / &nbsp; 产品介绍片</span>
            <h3>{film.title}</h3>
          </div>
          <div className="feature-story">
            <p>{film.summary}</p>
            <strong>{film.credit}</strong>
          </div>
          <a className="btn btn-ghost" href={film.url} target="_blank" rel="noreferrer">抖音观看 · {film.duration} ↗</a>
        </article>
        <div className="pf" aria-label="作品集">
          {portfolio.map((row, r) => (
            <div className="pf-row" key={r}>
              {row.map((it) => (
                <PfItem key={it.id} it={it} onOpen={setActive} />
              ))}
            </div>
          ))}
        </div>
        <div className="section-head cases-head">
          <Mask as="h2" className="h2">项目拆解</Mask>
          <Mask as="p" className="section-note">从选题和制作到广告投放，看看每个项目里我具体做了什么。</Mask>
        </div>

        <div className="project-grid">
          {projects.map((p, i) => (
            <SpotlightCard
              key={p.title}
              id={p.accounts ? 'knowledge' : undefined}
              className={`project ${p.size === 'wide' ? 'is-wide' : ''} ${p.ledger ? 'has-ledger' : ''}`}
              style={{ '--accent': p.accent, ...noOwnBorder }}
              {...spotProject(p.accent)}
            >
              <div className="project-cover">
                <div className="project-cover-inner">
                  {p.cover ? <img src={p.cover} alt={p.title} loading="lazy" /> : <CoverArt seed={i + 1} accent={p.accent} label={p.title} />}
                  {p.video && <CoverVideo src={p.video} />}
                </div>
                <span className="project-kind">{p.kind}</span>
              </div>
              <div className="project-body">
                <h3 className="h3">{p.title}</h3>
                <p>{p.desc}</p>
                {p.accounts && <Accounts data={p.accounts} />}
                {p.metrics && (
                  <div className="project-metrics">
                    {p.metrics.map((m) => (
                      <span key={m.l} data-count-host>
                        <b><CountUp value={m.v} /></b>
                        {m.l}
                      </span>
                    ))}
                  </div>
                )}
                <ul className="tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              {p.ledger && <Ledger d={p.ledger} />}
            </SpotlightCard>
          ))}
        </div>

      </div>
      {active && <Lightbox v={active} onClose={close} />}
    </section>
  )
}
