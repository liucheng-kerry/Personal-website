import { useState } from 'react'
import { profile } from '../data/content.js'
import PlexusCanvas from './PlexusCanvas.jsx'
import { Mask, SplitChars } from '../motion/Split.jsx'

export default function Hero() {
  const [videoOk, setVideoOk] = useState(Boolean(profile.heroVideo))

  return (
    <section className="hero" id="top">
      <div className="hero-media">
        {videoOk ? (
          <video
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

      {/* 滚动提示：一圈缓慢旋转的文字，点击跳到下一屏 */}
      <a href="#about" className="scroll-cue" aria-label="向下滚动，查看经历">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <path id="cue-ring" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
          </defs>
          <text>
            <textPath href="#cue-ring" textLength="282" lengthAdjust="spacing">向下滚动 · 查看经历 · 向下滚动 · 查看经历 · </textPath>
          </text>
        </svg>
        <span className="scroll-cue-arrow" aria-hidden="true" />
      </a>

      {/* 底部跑马灯：会用的工具，用 AE 关键帧菱形分隔 */}
      <div className="hero-marquee" aria-label={`会用的工具：${profile.marquee.join('、')}`}>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((k) => (
            <ul key={k}>
              {profile.marquee.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
