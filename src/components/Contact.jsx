import { useState } from 'react'
import { profile } from '../data/content.js'
import { BigTitle, Mask, SplitChars } from '../motion/Split.jsx'
import SectionBg from './SectionBg.jsx'
import InquiryForm from './InquiryForm.jsx'

export default function Contact() {
  const [copied, setCopied] = useState('')

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(''), 1800)
    } catch {
      setCopied('fail')
    }
  }

  return (
    <section className="contact" id="contact">
      <SectionBg name="contact" />
      <div className="contact-glow" aria-hidden="true" />
      <div className="wrap contact-inner">
        <BigTitle text="CONTACT" variant="drop" />
        <h2 className="contact-title" aria-label="有片子要做，找我聊聊。">
          <SplitChars text="有片子要做，" className="contact-line" />
          <SplitChars text="找我聊聊。" className="contact-line" />
        </h2>
        <Mask as="p" className="contact-sub">欢迎聊视频剪辑、三维动效、AI 短片和工作流搭建，也可以直接联系我洽谈工作机会。</Mask>

        <InquiryForm />

        <div className="contact-grid">
          <div className="contact-lines">
            <div className="cline">
              <span className="cline-k">邮箱</span>
              <a className="cline-v" href={`mailto:${profile.email}`}>{profile.email}</a>
              <button className="btn btn-ghost btn-sm" onClick={() => copy(profile.email, 'email')}>
                {copied === 'email' ? '已复制' : '复制'}
              </button>
            </div>
            <div className="cline">
              <span className="cline-k">电话</span>
              <a className="cline-v" href={`tel:${profile.phone}`}>{profile.phone}</a>
              <button className="btn btn-ghost btn-sm" onClick={() => copy(profile.phone, 'phone')}>
                {copied === 'phone' ? '已复制' : '复制'}
              </button>
            </div>
            <div className="cline">
              <span className="cline-k">GitHub</span>
              <a className="cline-v" href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace('https://', '')}</a>
              <a className="btn btn-ghost btn-sm" href={profile.github} target="_blank" rel="noreferrer">打开</a>
            </div>
            <div className="cline">
              <span className="cline-k">所在地</span>
              <span className="cline-v">{profile.location}</span>
            </div>
            {copied === 'fail' && <p className="copy-fail">浏览器没允许复制，请手动选中文字。</p>}
          </div>

          <figure className="qr">
            {profile.douyinUrl ? (
              <a href={profile.douyinUrl} target="_blank" rel="noreferrer" aria-label="打开抖音主页">
                <img src={profile.douyinQr} alt="抖音主页二维码" />
              </a>
            ) : (
              <img src={profile.douyinQr} alt="抖音主页二维码" />
            )}
            <figcaption>
              抖音扫一扫，或
              {profile.douyinUrl ? <a className="qr-link" href={profile.douyinUrl} target="_blank" rel="noreferrer">打开抖音主页</a> : '搜索刘成'}
            </figcaption>
          </figure>
        </div>
      </div>

      <footer className="footer wrap">
        <div className="footer-note">
          <span>© {new Date().getFullYear()} {profile.name}（{profile.alias}）· 保留所有权利</span>
          <span>本站由{profile.name}（{profile.alias}）借助 Claude 和 Codex 设计与制作，内容仅供学习与交流。</span>
        </div>
        <span className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href="#top">回到顶部</a>
        </span>
      </footer>
    </section>
  )
}
