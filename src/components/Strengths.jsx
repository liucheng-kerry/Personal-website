import { strengths } from '../data/content.js'
import { BigTitle, Mask } from '../motion/Split.jsx'
import SpotlightCard from './SpotlightCard.jsx'
import { noOwnBorder, spotSkill } from '../motion/spotlight.js'

const groupName = { AI: 'AI 内容生产', Agent: 'Agent 与工作流', AE: '后期与动效' }

// AE 卡片里的插件做成时间线图层的样子
const layerColors = ['#ff7a2f', '#46c8ff', '#b6f0c9', '#9d8cff', '#f6d36b', '#ff9fb8']

export default function Strengths() {
  const groups = ['AI', 'Agent', 'AE']
  return (
    <section className="skills band" id="skills">
      <div className="wrap">
        <BigTitle text="CAPABILITIES" />
        <div className="section-head">
          <Mask as="h2" className="h2">个人优势</Mask>
          <Mask as="p" className="section-note">AI 负责生成，agent 负责提效，AE 负责收尾。</Mask>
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
                    <SpotlightCard key={s.title} className="skill" style={noOwnBorder} {...spotSkill}>
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                      <ul className="tags">
                        {s.tools.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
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
