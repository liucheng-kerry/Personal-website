import { strengths } from '../data/content.js'
import { BigTitle, Mask } from '../motion/Split.jsx'
import SpotlightCard from './SpotlightCard.jsx'
import SectionBg from './SectionBg.jsx'
import { noOwnBorder, spotSkill } from '../motion/spotlight.js'

// 能力卡里展示的自制 skill：像一张仓库卡片，附工作流步骤
function SkillFeature({ f }) {
  return (
    <a className="skill-feature" href={f.url} target="_blank" rel="noreferrer">
      <span className="sf-top">
        <span className="sf-label">{f.label}</span>
        <span className="sf-open">在 GitHub 查看</span>
      </span>
      <strong className="sf-name">{f.name}</strong>
      <span className="sf-desc">{f.desc}</span>
      <ol className="sf-flow">
        {f.flow.map((step, i) => (
          <li key={step}><i>{i + 1}</i>{step}</li>
        ))}
      </ol>
      <span className="sf-meta">
        {f.meta.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </span>
    </a>
  )
}

// Claude Code 卡片里的终端面板：逐行列出平时交给 agent 的活，入场时像打字一样出现
function AgentConsole({ c }) {
  return (
    <div className="agent-console" aria-label="平时交给 agent 的活">
      <div className="ac-bar" aria-hidden="true">
        <i /><i /><i />
        <span>{c.title}</span>
      </div>
      <ul className="ac-lines">
        {c.lines.map((l) => (
          <li key={l}><span className="ac-prompt" aria-hidden="true">›</span><span className="ac-text">{l}</span></li>
        ))}
        <li className="ac-idle" aria-hidden="true"><span className="ac-prompt">›</span><span className="ac-cursor" /></li>
      </ul>
    </div>
  )
}

const groupName = { AI: 'AI 内容生产', Agent: 'Agent 与工作流', AE: '三维与后期' }

// AE 卡片里的插件做成时间线图层的样子
const layerColors = ['#ff7a2f', '#46c8ff', '#b6f0c9', '#9d8cff', '#f6d36b', '#ff9fb8']

export default function Strengths() {
  const groups = ['AE', 'Agent', 'AI']
  return (
    <section className="skills band" id="skills">
      <SectionBg name="skills" />
      <div className="wrap">
        <BigTitle text="CAPABILITIES" variant="flip" />
        <div className="section-head">
          <Mask as="h2" className="h2">个人优势</Mask>
          <Mask as="p" className="section-note">从分镜、三维制作到剪辑包装，我也为重复的制作环节搭建工具。</Mask>
        </div>

        {groups.map((g) => (
          <div key={g} className={`skill-group group-${g}`}>
            <h3 className="skill-group-name">{groupName[g]}</h3>
            <div className="skill-cards">
              {strengths
                .filter((s) => s.group === g)
                .map((s) =>
                  g === 'AE' ? (
                    <SpotlightCard key={s.title} className="skill skill-ae" style={noOwnBorder} {...spotSkill}>
                      <div>
                        <h4>{s.title}</h4>
                        <p>{s.desc}</p>
                      </div>
                      <div className="layers" aria-label="常用插件与软件">
                        {s.tools.map((t, i) => (
                          <div className="layer" key={t}>
                            <span className="layer-idx">{i + 1}</span>
                            <span className="layer-name">{t}</span>
                            <span className="layer-track">
                              <span
                                className="layer-bar"
                                style={{ background: layerColors[i % layerColors.length], left: `${(i * 11) % 40}%`, right: `${(i * 17) % 30}%` }}
                              />
                            </span>
                          </div>
                        ))}
                      </div>
                    </SpotlightCard>
                  ) : (
                    <SpotlightCard key={s.title} className={`skill ${s.feature ? 'has-feature' : ''}`} style={noOwnBorder} {...spotSkill}>
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                      {s.feature && <SkillFeature f={s.feature} />}
                      <ul className="tags">
                        {s.tools.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      {s.console && <AgentConsole c={s.console} />}
                    </SpotlightCard>
                  ),
                )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
