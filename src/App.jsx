import { useLayoutEffect } from 'react'
import Nav from './components/Nav.jsx'
import Loader from './components/Loader.jsx'
import { initMotion, motionReady } from './motion/motion.js'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Strengths from './components/Strengths.jsx'
import Contact from './components/Contact.jsx'
import { profile } from './data/content.js'

export default function App() {
  // DOM 挂载后、首帧绘制前初始化动效，避免内容先闪现再隐藏
  useLayoutEffect(() => {
    const dispose = initMotion()
    // 返回作品集时，浏览器可能在 React 挂载前就尝试查找锚点。
    const target = document.getElementById(location.hash.slice(1))
    const frame = target && requestAnimationFrame(() => {
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
    })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      dispose()
    }
  }, [])

  return (
    <>
      {motionReady && <Loader />}
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Strengths />
        <Contact />
      </main>
      {profile.grain && <div className="grain" aria-hidden="true" />}
    </>
  )
}
