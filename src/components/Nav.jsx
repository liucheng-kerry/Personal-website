import { useEffect, useState } from 'react'
import { nav, profile } from '../data/content.js'
import SoundToggle from './SoundToggle.jsx'

export default function Nav() {
  // 首屏内导航随页面滚走；滚过首屏后固定在顶部，变成磨砂玻璃
  const [pinned, setPinned] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setPinned(window.scrollY > 92)
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${pinned ? 'is-pinned' : ''} ${open ? 'is-open' : ''}`}>
      <a href="#top" className="nav-logo" onClick={close} aria-label="回到顶部">
        <span className="nav-mark">LC</span>
        <span className="nav-name">{profile.name}</span>
      </a>
      <nav id="nav-links" className="nav-links" aria-label="页面导航">
        {nav.map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={close}>
            {n.label}
          </a>
        ))}
        <a href="./resume.html" className="nav-links-gh" onClick={close}>在线简历</a>
        <a className="nav-links-gh" href={profile.github} target="_blank" rel="noreferrer" onClick={close}>
          GitHub
        </a>
      </nav>
      <div className="nav-right">
        {location.protocol !== 'file:' && <SoundToggle />}
        <a href={profile.github} className="btn btn-ghost nav-gh" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="#contact" className="btn btn-glow nav-cta" onClick={close}>
          联系我
        </a>
        <a className="mobile-resume" href="./resume.html">简历</a>
        <button
          className="nav-toggle"
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-controls="nav-links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
