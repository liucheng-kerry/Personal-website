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
  useLayoutEffect(() => initMotion(), [])

  return (
    <>
      {motionReady && <Loader />}
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Strengths />
        <Contact />
      </main>
      {profile.grain && <div className="grain" aria-hidden="true" />}
    </>
  )
}
