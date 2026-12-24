import { useEffect, useRef, useState } from 'react'
import { film, profile } from '../data/content.js'
import { Mask, SplitChars } from '../motion/Split.jsx'

export default function Hero() {
  const video = useRef(null)
  const [moving, setMoving] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const v = video.current
    if (!v) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && moving) v.play().catch(() => {})
      else v.pause()
    })
    observer.observe(v)
    return () => observer.disconnect()
  }, [moving])

  return (
    <section className={`hero${moving ? '' : ' still'}`} id="top">
      <div className="hero-media" aria-hidden="true">
        <img className="hero-art" src={profile.heroArt} alt="" fetchPriority="high" />
        <video ref={video} className="hero-video" src={moving ? profile.heroVideo : undefined}
          muted loop playsInline preload="none" />
        <div className="hero-shade" />
      </div>
      <div className="hero-inner">
        <div className="hero-copy">
          <Mask as="p" className="hero-role">{profile.role}</Mask>
          <h1 className="hero-title" aria-label={`${profile.name} ${profile.nameEn}`}>
            <SplitChars text={profile.name} className="hero-cn" />
            <SplitChars text={profile.nameEn} className="hero-en" />
          </h1>
          <Mask as="p" className="hero-line">{profile.heroLine}</Mask>
          <Mask as="p" className="hero-sub">{profile.heroSub}</Mask>
          <div className="hero-actions">
            <a href="#work" className="btn btn-glow">浏览作品 <span aria-hidden="true">↓</span></a>
            <a href="./resume.html" className="btn btn-ghost">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path d="M5 3h10l4 4v14H5zM14 3v5h5M8 12h8M8 16h6"/>
              </svg>
              查看简历
            </a>
          </div>
        </div>
        <a href={film.url} target="_blank" rel="noreferrer" className="hero-film" aria-label="在抖音观看代表作《它主义宠物》，片长 3 分 16 秒">
          <span className="film-play" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M6 3.7q0-1.3 1.3-.6l14 8q1.3.9 0 1.8l-14 8q-1.3.7-1.3-.6z" fill="currentColor"/></svg></span>
          <span><small>代表作 &nbsp; / &nbsp; {film.duration}</small><strong>{film.title} <span aria-hidden="true">↗</span></strong></span>
        </a>
      </div>
      <div className="hero-marquee" aria-label={`常用工具：${profile.marquee.join('、')}`}>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((k) => (
            <ul key={k}>{profile.marquee.map((t) => <li key={t}>{t}</li>)}</ul>
          ))}
        </div>
        <button type="button" className="marquee-control" aria-label={moving ? '暂停首页动效' : '播放首页动效'}
          onClick={() => setMoving(!moving)}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d={moving ? 'M3 2h3v10H3zM9 2h3v10H9z' : 'M3 1L13 7L3 13z'}/>
          </svg>
        </button>
      </div>
    </section>
  )
}
