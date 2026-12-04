import { useEffect, useRef, useState } from 'react'
import { sectionBg } from '../data/content.js'

// 板块背景动效：铺满整个板块，但画面用 sticky 固定在视口里，滚动时始终可见
// 先显示首帧图，板块接近视口时才加载视频并播放，离开就暂停
export default function SectionBg({ name, tone = 'dark' }) {
  const box = useRef(null)
  const vid = useRef(null)
  const [on, setOn] = useState(false)
  const bg = sectionBg[name]

  useEffect(() => {
    const v = vid.current
    const el = box.current
    if (!v || !el || !bg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.getAttribute('src')) v.setAttribute('src', bg.video)
        v.play().catch(() => {})
      } else v.pause()
    }, { rootMargin: '300px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [bg])

  if (!bg) return null
  return (
    <div className={`section-bg section-bg-${tone}`} ref={box} aria-hidden="true">
      <div className="section-bg-sticky">
        <img src={bg.poster} alt="" />
        <video ref={vid} muted loop playsInline preload="none" className={on ? 'is-on' : ''} onPlaying={() => setOn(true)} />
        <span className="section-bg-shade" />
      </div>
    </div>
  )
}
