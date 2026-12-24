import { createRoot } from 'react-dom/client'
import { accounts, education, experience, film, profile, qualifications } from './data/content'
import Accounts from './components/Accounts'
import './styles/resume.css'

function Resume() {
  return (
    <>
      <nav aria-label="简历操作">
        <a href="./index.html#work">← 返回作品集</a>
        <button type="button" onClick={() => window.print()}>打印 / 另存 PDF</button>
      </nav>
      <main>
        <header>
          <div>
            <h1>{profile.name} <span>{profile.role}</span></h1>
            <div className="links">
              <span>{profile.location}</span>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </div>
            <div className="links">
              <a href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace('https://', '')}</a>
              <a href={profile.douyinUrl} target="_blank" rel="noreferrer">抖音作品主页 ↗</a>
            </div>
          </div>
          <img src={profile.avatar} alt={profile.name} />
        </header>

        <section>
          <h2>工作经历</h2>
          {experience.map(job => (
            <article key={job.id}>
              <div className="heading">
                <h3>{job.company}</h3><span>{job.title}</span><time>{job.time}</time>
              </div>
              {job.id === 'tongchong' && <a className="film" href={film.url} target="_blank" rel="noreferrer">
                代表作《{film.title}》 · {film.duration} ↗
              </a>}
              {job.id === 'tongchong' ? (
                <p><strong>{film.credit}</strong><br />{film.summary}</p>
              ) : <p>{job.desc}</p>}
              {job.details.map(detail => <p key={detail}>
                {job.id === 'ads' ? <strong>{detail}</strong> : detail}
              </p>)}
              {job.id === 'knowledge' && <Accounts data={accounts} />}
            </article>
          ))}
        </section>

        <section>
          <h2>个人优势与专业技能</h2>
          <dl>
            <dt>三维与动效</dt><dd>用 Blender 制作三维画面，在 After Effects 中设计转场与光效，独立完成产品演示片。</dd>
            <dt>AI 视频</dt><dd>用 Gemini、DeepSeek、豆包撰写脚本，用 Nano Banana、FLUX.2 生成图像，结合即梦、可灵和 Seedance 制作视频。</dd>
            <dt>工作流搭建</dt><dd>训练 LoRA 模型，独立搭建 ComfyUI 工作流，批量生成风格统一的素材。</dd>
            <dt>商业剪辑</dt><dd>熟悉千川和 ADQ 的素材规范与审核规则。根据不同 IP 的表达风格编排口播节奏，用 Premiere Pro、剪映完成调色和包装。</dd>
          </dl>
        </section>
        <section>
          <h2>教育背景与证书</h2>
          <div className="heading"><h3>{education.company}</h3><span>{education.title}</span><time>{education.time}</time></div>
          <p>{education.desc}</p>
          <dl>
            <dt>核心课程</dt><dd>{education.courses}</dd>
            <dt>资格证书</dt><dd>{qualifications}</dd>
          </dl>
        </section>
      </main>
    </>
  )
}
createRoot(document.getElementById('root')).render(<Resume />)
