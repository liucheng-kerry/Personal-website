import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/content.js'
import PlexusCanvas from './PlexusCanvas.jsx'
import { Mask, SplitChars } from '../motion/Split.jsx'

// 30fps 时间码，跟随背景视频播放进度；没有视频时跟随页面时间
function useTimecode(videoRef, hasVideo) {
  const [tc, setTc] = useState('00:00:00:00')
  useEffect(() => {
    const start = performance.now()
    let raf = 0
    const tick = () => {
      const t = hasVideo && videoRef.current ? videoRef.current.currentTime : (performance.now() - start) / 1000
      const f = Math.floor((t % 1) * 30)
      const s = Math.floor(t) % 60
      const m = Math.floor(t / 60) % 60
      const h = Math.floor(t / 3600)
      const p = (n) => String(n).padStart(2, '0')
      setTc(`${p(h)}:${p(m)}:${p(s)}:${p(f)}`)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [videoRef, hasVideo])
  return tc
}

export default function Hero() {
  const videoRef = useRef(null)
  const [videoOk, setVideoOk] = useState(Boolean(profile.heroVideo))
  const tc = useTimecode(videoRef, videoOk)

  return (
    <section className="hero" id="top">
      <div className="hero-media">
        {videoOk ? (
          <video
            ref={videoRef}
            className="hero-video"
            src={profile.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoOk(false)}
          />
        ) : (
          <PlexusCanvas />
        )}
        <div className="hero-shade" />
      </div>

      <div className="hero-inner">
        <Mask as="p" className="hero-role">{profile.role}</Mask>
        <h1 className="hero-title" aria-label={`${profile.name} ${profile.nameEn}`}>
          <SplitChars text={profile.name} className="hero-cn" />
          <SplitChars text={profile.nameEn} className="hero-en" />
        </h1>
        <Mask as="p" className="hero-line">{profile.heroLine}</Mask>
        <Mask as="p" className="hero-sub">{profile.heroSub}</Mask>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-glow">联系我</a>
          <a href="#work" className="btn btn-ghost">看作品</a>
        </div>
      </div>

      <div className="hero-bar" aria-hidden="true">
        <span className="rec" />
        <span className="tc">{tc}</span>
        <span className="hero-bar-track">
          <span className="hero-bar-fill" />
        </span>
        <span className="hero-bar-meta">1920 × 1080 · 30 fps</span>
      </div>
    </section>
  )
}
