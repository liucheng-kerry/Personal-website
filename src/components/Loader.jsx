// 开场：一道 Saber 橙色光线从屏幕中央向两侧划开，随后把画面上下切开，露出首页（由 motion.js 驱动）
export default function Loader() {
  return (
    <div className="loader" data-loader aria-hidden="true">
      <span className="loader-half loader-top" />
      <span className="loader-half loader-bottom" />
      <span className="loader-line" />
      <span className="loader-flare" />
    </div>
  )
}
