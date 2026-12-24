import { education, experience, film, profile, stats } from '../data/content.js'
import { BigTitle, Mask } from '../motion/Split.jsx'
import CountUp from '../motion/CountUp.jsx'
import SpotlightCard from './SpotlightCard.jsx'
import SectionBg from './SectionBg.jsx'
import { spotStat } from '../motion/spotlight.js'

export default function About() {
  return (
    <section className="about band" id="about">
      <SectionBg name="about" />
      <div className="wrap">
        <BigTitle text="ABOUT" />
      </div>
      <div className="wrap about-grid">
        <figure className="about-photo">
          <span className="about-halo" aria-hidden="true" />
          <img src={profile.avatar} alt={`${profile.name}的照片`} />
          <figcaption>
            <strong>{profile.name}</strong>
            <span>{profile.role}</span>
          </figcaption>
        </figure>

        <div className="about-body">
          <Mask as="h2" className="h2">做视频的人，正在把 AI 变成自己的生产线。</Mask>
          {profile.intro.map((p) => (
            <Mask as="p" key={p.slice(0, 8)} className="lead">{p}</Mask>
          ))}

          <dl className="about-contact">
            <div>
              <dt>邮箱</dt>
              <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
            </div>
            <div>
              <dt>电话</dt>
              <dd><a href={`tel:${profile.phone}`}>{profile.phone}</a></dd>
            </div>
            <div>
              <dt>所在地</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd><a href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace('https://', '')}</a></dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="wrap stats">
        {stats.map((s) => (
          <SpotlightCard className="stat" key={s.label} data-count-host {...spotStat}>
            <span className="stat-value"><CountUp value={s.value} /></span>
            <span className="stat-label">{s.label}</span>
            <span className="stat-note">{s.note}</span>
          </SpotlightCard>
        ))}
      </div>

      <div className="wrap timeline">
        <div className="timeline-heading">
          <Mask as="h3" className="h3">工作与教育经历</Mask>
          <a className="text-link" href="./resume.html">查看完整简历 ↗</a>
        </div>
        <div className="timeline-list">
          <span className="tl-spine" aria-hidden="true"><span className="tl-spine-fill" /></span>
          <ol>
            {[...experience, education].map((e) => (
              <li key={e.company}>
                <span className="tl-time"><span className="tl-time-inner">{e.time}</span></span>
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-body">
                  <p className="tl-head">
                    <strong>{e.company}</strong>
                    <span>{e.title}</span>
                  </p>
                  <div className="tl-desc">
                    <p>{e.desc}</p>
                    {e.details?.map(detail => <p key={detail}>{detail}</p>)}
                    {e.id === 'tongchong' && <a className="text-link" href={film.url} target="_blank" rel="noreferrer">观看《{film.title}》 ↗</a>}
                    {e.id === 'knowledge' && <a className="text-link" href="#knowledge">查看三个账号的数据 ↑</a>}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
