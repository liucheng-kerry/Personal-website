// 把文字拆成逐字遮罩：外层 .ch-mask 负责裁切，内层 .ch 负责位移/压缩动画
// 屏幕阅读器读 aria-label 的完整文字，拆开的字对它隐藏
export function SplitChars({ text, className = '', as: Tag = 'span' }) {
  const words = text.split(' ')
  return (
    <Tag className={`split ${className}`} aria-label={text}>
      {words.map((w, wi) => (
        <span className="word" aria-hidden="true" key={wi}>
          {[...w].map((c, i) => (
            <span className="ch-mask" key={i}>
              <span className="ch">{c}</span>
            </span>
          ))}
          {wi < words.length - 1 && <span className="ch-space">{'\u00a0'}</span>}
        </span>
      ))}
    </Tag>
  )
}

// 整块遮罩：内容从遮罩下方滑上来
export function Mask({ children, className = '', as: Tag = 'div' }) {
  return (
    <Tag className={`mask ${className}`}>
      <span className="mask-inner">{children}</span>
    </Tag>
  )
}

// 模块的英文大标题
export function BigTitle({ text, tone = 'light', variant = 'rise' }) {
  return (
    <div className={`big-title big-title-${tone}`} data-big-title data-variant={variant}>
      <SplitChars text={text} />
    </div>
  )
}
