// SpotlightCard 在本站的统一参数：暖橙色光、偏柔和、相邻卡片共享光源
// 卡片自身已有 1px 描边的，把组件自带的描边设为透明，只保留靠近鼠标时的边缘发光
export const spotBase = {
  theme: 'dark',
  spotlightColor: '#ffb07a',
  intensity: 0.16,
  spotlightSize: 280,
  softness: 0.8,
  borderGlow: 0.85,
  proximity: 90,
  smoothing: 0.3,
  grain: 0.12,
  flare: true,
}

export const spotStat = { ...spotBase, spotlightSize: 240, intensity: 0.2 }
export const spotSkill = { ...spotBase }
export const spotProject = (accent) => ({ ...spotBase, spotlightColor: accent, spotlightSize: 380, intensity: 0.14 })
export const noOwnBorder = { '--spotlight-card-border': 'transparent' }
