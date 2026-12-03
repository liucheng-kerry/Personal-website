import { useEffect, useRef, useState } from 'react'

// 数字计数：进入视口时从 0 数到目标值；鼠标移到所在卡片（data-count-host）时重新数一遍
// 支持 "1500+"、"10w+"、"10–13" 这类带单位或区间的写法：字符串里每段数字各自计数
// 用一个隐形的最终值占位，计数过程中宽度不变、不会挤动旁边的内容
const split = (v) => v.split(/(\d+)/)
const easeOutExpo = (k) => (k >= 1 ? 1 : 1 - Math.pow(2, -10 * k))

export default function CountUp({ value, duration = 1800 }) {
  const ref = useRef(null)
  const [p, setP] = useState(1)
  const running = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const run = (dur) => {
      if (reduce || running.current) return
      running.current = true
      const t0 = performance.now()
      setP(0)
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / dur)
        setP(easeOutExpo(k))
        if (k < 1) raf = requestAnimationFrame(tick)
        else running.current = false
      }
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { run(duration); io.disconnect() }
    }, { threshold: 0.6 })
    io.observe(el)
    const host = el.closest('[data-count-host]') || el
    const onEnter = () => run(1200)
    host.addEventListener('mouseenter', onEnter)
    return () => {
      io.disconnect()
      host.removeEventListener('mouseenter', onEnter)
      cancelAnimationFrame(raf)
      running.current = false
    }
  }, [duration])

  const text = split(value).map((s) => (/^\d+$/.test(s) ? Math.round(Number(s) * p) : s)).join('')
  return (
    <span ref={ref} className="count" aria-label={value}>
      <span className="count-sizer" aria-hidden="true">{value}</span>
      <span className="count-live" aria-hidden="true">{text}</span>
    </span>
  )
}
