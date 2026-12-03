import { profile } from '../data/content.js'

// 开场幕布：计数到 100 后整块向上揭开，露出首页（由 motion.js 驱动）
export default function Loader() {
  return (
    <div className="loader" data-loader aria-hidden="true">
      <div className="loader-inner">
        <span className="loader-name mask"><span className="mask-inner">{profile.name} · {profile.role}</span></span>
        <span className="loader-count mask"><span className="mask-inner" data-loader-count>000</span></span>
      </div>
      <span className="loader-bar"><span data-loader-bar /></span>
    </div>
  )
}
