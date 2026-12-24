import { useState } from 'react'
import { profile } from '../data/content.js'

// 本地预览不请求线上数据库。发布版沿用原站 WorkBuddy 表单。
const localPreview = import.meta.env.MODE === 'offline' || ['file:', 'blob:'].includes(location.protocol) ||
  ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || import.meta.env.DEV

const KINDS = ['AI 短片', '信息流素材', 'AE 包装', '三维制作', '知识付费 IP', '工作流搭建', '其他']
const LIMITS = { name: 40, contact: 80, message: 1000 }

const empty = { name: '', contact: '', kind: KINDS[0], message: '', website: '' }

// 把云服务返回的错误翻译成一句人话，不暴露底层细节
function describe(err) {
  const code = err?.code || err?.status
  if (code === '42501') return '提交被拒绝了，稍后再试一次。'
  if (code === '42P01') return '云端还没准备好接单，稍后再试。'
  if (code === '23505') return '这条需求已经提交过了。'
  if (code === 'Failed to fetch' || err?.name === 'TypeError') return '网络好像断了，检查一下网络再提交。'
  return '提交没成功，可以直接发邮件给我。'
}

export default function InquiryForm() {
  const [form, setForm] = useState(empty)
  const [state, setState] = useState('idle') // idle | sending | draft | done | error
  const [error, setError] = useState('')
  const [draft, setDraft] = useState('')

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const fail = (msg) => {
    setState('error')
    setError(msg)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (state === 'sending') return

    // 蜜罐字段：真人看不见，填了就是机器人
    if (form.website) {
      setState('done')
      setForm(empty)
      return
    }

    const name = form.name.trim()
    const contact = form.contact.trim()
    const message = form.message.trim()

    if (!name) return fail('先留个称呼，方便我知道怎么称呼你。')
    if (!contact) return fail('留个微信或邮箱，不然没法回你。')
    if (message.length < 10) return fail('需求再多写几个字吧，至少 10 个字。')

    if (localPreview) {
      setDraft([form.kind, name, contact, message].join('\n'))
      setState('draft')
      setError('')
      return
    }
    setState('sending')
    setError('')

    try {
      // 访客免登录写入：owner 由数据库策略控制，前端不传任何身份字段
      const { cloud } = await import('../lib/cloud.js')
      const { error: dbError } = await cloud.database
        .from('inquiries')
        .insert({ name, contact, kind: form.kind, message })

      if (dbError) throw dbError

      setState('done')
      setForm(empty)
    } catch (err) {
      setState('error')
      setError(describe(err))
    }
  }

  if (state === 'draft') {
    return (
      <div className="inquiry" role="status">
        <h3>邮件草稿</h3>
        <p>本地预览未发送任何内容。可复制下方文字，或在邮件应用中继续编辑。</p>
        <pre className="mail-draft">{draft}</pre>
        <div className="inquiry-foot">
          <a className="btn btn-glow" href={`mailto:${profile.email}?subject=${encodeURIComponent(form.kind)}&body=${encodeURIComponent(draft)}`}>打开邮件应用</a>
          <button className="btn btn-ghost" onClick={() => setState('idle')}>返回修改</button>
        </div>
      </div>
    )
  }

  if (state === 'done') {
    return (
      <div className="inquiry inquiry-done" role="status" aria-live="polite">
        <div className="inquiry-done-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12.5 9.5 18 20 6.5" />
          </svg>
        </div>
        <div>
          <h3>需求已经收到了</h3>
          <p>我会尽快回你，通常一天内。急的话可以直接打电话。</p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setState('idle')}>
          再发一条
        </button>
      </div>
    )
  }

  return (
    <form className="inquiry" onSubmit={submit} noValidate>
      <div className="inquiry-head">
        <h3>直接说需求</h3>
        <p>{localPreview ? '填写后可生成邮件草稿。' : '无需注册，提交内容不会公开。'}</p>
      </div>

      <div className="inquiry-grid">
        <div className="field">
          <label htmlFor="iq-name">怎么称呼</label>
          <input
            id="iq-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name}
            placeholder="老王 / 某品牌市场部"
            value={form.name}
            onChange={set('name')}
          />
        </div>

        <div className="field">
          <label htmlFor="iq-contact">微信或邮箱</label>
          <input
            id="iq-contact"
            name="contact"
            type="text"
            autoComplete="email"
            maxLength={LIMITS.contact}
            placeholder="方便回你的联系方式"
            value={form.contact}
            onChange={set('contact')}
          />
        </div>

        <div className="field">
          <label htmlFor="iq-kind">要做的东西</label>
          <div className="select-wrap">
            <select id="iq-kind" name="kind" value={form.kind} onChange={set('kind')}>
              {KINDS.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
            <svg className="select-caret" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>

        <div className="field is-wide">
          <label htmlFor="iq-message">需求描述</label>
          <textarea
            id="iq-message"
            name="message"
            rows={4}
            maxLength={LIMITS.message}
            placeholder="要做什么内容、交付形式、大概时间，以及有没有参考片。"
            value={form.message}
            onChange={set('message')}
          />
          <span className="field-count">{form.message.length}/{LIMITS.message}</span>
        </div>

        {/* 蜜罐：正常用户看不到也点不到 */}
        <div className="hp" aria-hidden="true">
          <label htmlFor="iq-website">Website</label>
          <input id="iq-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
        </div>
      </div>

      <div className="inquiry-foot">
        <button type="submit" className="btn btn-glow" disabled={state === 'sending'}>
          {localPreview ? '生成邮件草稿' : state === 'sending' ? '提交中…' : '提交需求'}
        </button>
        <p className={`inquiry-note${state === 'error' ? ' is-error' : ''}`} aria-live="polite">
          {state === 'error' ? error : localPreview ? '本地预览仅在当前页面整理内容，不会提交到云端。' : '内容只存在我的云端后台，不会展示在页面上。'}
        </p>
      </div>
    </form>
  )
}
