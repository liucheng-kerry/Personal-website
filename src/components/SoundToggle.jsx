import { useEffect, useState } from 'react'
import { initBgm, setBgm, subscribeBgm } from '../motion/bgm.js'

// 导航里的声音开关：四根均衡器小柱，正在播放时跳动
// 默认开启；浏览器还没允许出声时显示「轻点开启」，访客点页面任意处就开始
export default function SoundToggle() {
  const [st, setSt] = useState({ on: false, playing: false, loading: false })

  useEffect(() => {
    const off = subscribeBgm(setSt)
    initBgm()
    return off
  }, [])

  const label = st.loading ? '加载中' : !st.on ? '声音关' : st.playing ? '声音开' : '轻点开启'
  return (
    <button
      className={`sound-toggle ${st.on ? 'is-on' : ''} ${st.playing ? 'is-playing' : ''} ${st.loading ? 'is-loading' : ''}`}
      aria-pressed={st.on}
      aria-label={st.on ? '关闭背景音乐' : '打开背景音乐'}
      onClick={() => setBgm(!(st.on && st.playing))}
    >
      <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="sound-label">{label}</span>
    </button>
  )
}
