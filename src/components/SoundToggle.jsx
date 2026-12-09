import { useEffect, useState } from 'react'
import { rememberedBgm, setBgm, subscribeBgm } from '../motion/bgm.js'

// 导航里的声音开关：四根均衡器小柱，开启时跳动
export default function SoundToggle() {
  const [st, setSt] = useState({ on: false, loading: false })

  useEffect(() => subscribeBgm(setSt), [])

  // 访客之前开过声音：在第一次点击或按键时自动开始（浏览器要求先有用户操作）
  useEffect(() => {
    if (!rememberedBgm()) return
    const go = (e) => {
      if (e.target.closest && e.target.closest('.sound-toggle')) return
      setBgm(true)
    }
    document.addEventListener('pointerdown', go, { once: true })
    document.addEventListener('keydown', go, { once: true })
    return () => {
      document.removeEventListener('pointerdown', go)
      document.removeEventListener('keydown', go)
    }
  }, [])

  const label = st.loading ? '加载中' : st.on ? '声音开' : '声音关'
  return (
    <button
      className={`sound-toggle ${st.on ? 'is-on' : ''} ${st.loading ? 'is-loading' : ''}`}
      aria-pressed={st.on}
      aria-label={st.on ? '关闭背景音乐' : '打开背景音乐'}
      onClick={() => setBgm(!st.on)}
    >
      <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="sound-label">{label}</span>
    </button>
  )
}
