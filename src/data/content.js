// 网站全部文案和素材都在这里改。
// 图片放 public/images/，视频放 public/videos/，路径写成 "/images/xxx.jpg"、"/videos/xxx.mp4"。
// 某个视频/封面留空字符串时，页面会显示占位画面，不会报错。

export const profile = {
  name: '刘成',
  nameEn: 'LIU CHENG',
  role: 'AI 视频创作者 / 动效设计',
  heroLine: '用大模型写、用 AI 画、用 AE 让它动起来。',
  heroSub: 'AIGC 全链路内容生产，Claude Code 与 WorkBuddy 重度用户，ComfyUI 本地模型搭建者，AE 包装高手。',
  heroVideo: '/videos/hero.mp4', // 首页背景视频：代码渲染的 12 秒无缝循环（Plexus 点线 + Saber 光带 + 粒子），可替换
  avatar: '/images/avatar-cutout.webp', // 已抠图的透明底人像；原图是 avatar.png
  grain: true, // 全站杂色颗粒，不想要改成 false
  douyinQr: '/images/douyin-qr.png',
  douyinUrl: 'https://www.douyin.com/user/MS4wLjABAAAACAjqL7PskeBxDetwB6lOogavklgxM78DqnSZVuLu1EhmDOfT6vkycH68BEt4TPRW',
  email: '1834482084@qq.com',
  phone: '19121927869',
  location: '深圳 · 宝安',
  github: 'https://github.com/liucheng-kerry',
  alias: 'Kerry',
  bgm: '/audio/bgm.mp3', // 网站背景音乐：原创合成的 43.6 秒无缝循环，源文件 tools/bgm/compose.py
  // 首页底部跑马灯：实际会用的工具和方向
  marquee: ['AIGC 全链路', 'Claude Code', 'WorkBuddy', 'Agent Skills', 'douyin-viral-clone', '视频复刻 skill', 'MG 动画 skill', '信息图动画 skill', '封面生成 skill', 'ComfyUI', 'MiniMax H3', 'LoRA', 'Nano Banana', '即梦', 'Seedance', 'After Effects', 'Particular', 'Saber', 'Plexus', 'Element 3D', '千川 / ADQ 信息流'],
  intro: [
    '物联网工程出身，2024 年开始做短视频，先后负责 IP 账号孵化和千川 / ADQ 信息流素材，熟练使用 AE、剪映和各种 AI 工具。',
    '现在把主要精力放在 AI 上：从文案、图像、视频到 BGM 的整条链路都能独立跑通，也会用 Claude Code、WorkBuddy 这类 agent 工具写 skill、搭工作流，把重复的制作环节变成可复用的管线。',
  ],
}

export const stats = [
  { value: '1500+', label: '单条千川素材出单', note: '雁涵 · 抖音千川' },
  { value: '700+', label: '单条 ADQ 素材出单', note: '雁涵 · 腾讯广告' },
  { value: '10w+', label: '孵化账号最高粉丝', note: '费勇 · 国学赛道' },
  { value: '10–13', label: '每日信息流素材产出', note: '剪辑 + 包装 + 音效' },
]

export const experience = [
  {
    time: '2026.03 – 2026.08',
    company: '榜样起飞教育科技有限公司',
    title: '剪辑 / 运营',
    desc: '千川与 ADQ 双平台信息流素材全流程制作：混剪、节奏编排、调色包装、音效设计，持续优化完播率与互动数据。',
  },
  {
    time: '2024.08 – 2025.12',
    company: '君子求己（深圳）文化传媒有限公司',
    title: '剪辑 / 运营',
    desc: '多个 IP 账号从 0 到 1 孵化：定位、人设、内容策划、脚本与制作。独立落地 Docker + HeyGem 本地数字人方案，降低视频制作成本。',
  },
  {
    time: '2020 – 2024',
    company: '长沙大学',
    title: '物联网工程 · 本科',
    desc: '两届英语社社长，组织校级比赛，参与师生约 300 人。',
  },
]

// 精选项目：cover 填图片路径即可替换占位画面；accent 决定占位画面的色调
export const projects = [
  {
    title: 'AIGC 全链路短片',
    kind: 'AI 视频',
    cover: '/images/projects/aigc.webp',
    video: '/videos/projects/aigc.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#ff7a2f',
    desc: '文案（Gemini / DeepSeek / 豆包）→ 图像（Nano Banana / Flux 2）→ 视频（可灵 / 即梦 / Seedance）→ AI 生成 BGM，一个人完成从脚本到成片。',
    tags: ['大模型脚本', 'AI 生图', 'AI 视频', 'AI BGM'],
    size: 'wide',
  },
  {
    title: '雁涵 · 信息流广告素材',
    kind: '信息流投放',
    cover: '/images/projects/feed.webp',
    video: '/videos/projects/feed.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#46c8ff',
    desc: '“黄金 3 秒”开头 + 快节奏混剪 + 调色包装。单条素材在千川出单 1500+，在 ADQ 出单 700+；2026 年 6 月有两条素材千川消耗突破 100 万。',
    size: 'wide',
    // 千川投放数据：来自巨量千川后台「视频库」截图，统计周期 2026.06.01–06.30，按消耗排序，只列我做的素材
    ledger: {
      title: '巨量千川 · 单条素材消耗',
      period: '2026.06',
      max: 115,
      mark: 100,
      rows: [
        { name: '0530-刘成-3-雁涵千川', value: 108.3 },
        { name: '6.8-刘成-8-雁涵', value: 101.2 },
        { name: '0530-刘成-7-雁涵', value: 20.6 },
      ],
      note: '数据来自巨量千川后台视频库，统计周期 6 月 1 日至 30 日，单位：万元',
    },
    tags: ['千川', 'ADQ', 'PR / 剪映', '调色音效'],
    metrics: [
      { v: '1500+', l: '千川单条出单' },
      { v: '700+', l: 'ADQ 单条出单' },
    ],
  },
  {
    title: 'ComfyUI 批量出图管线',
    kind: '本地工作流',
    cover: '/images/projects/comfy.webp',
    video: '/videos/projects/comfy.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#b6f0c9',
    desc: '按业务场景训练 LoRA、搭建 ComfyUI 节点流，把风格统一的批量出图变成一次配置、反复使用。',
    tags: ['ComfyUI', 'LoRA 训练', '批量化'],
  },
  {
    title: 'Docker + HeyGem 本地数字人',
    kind: '技术方案',
    cover: '/images/projects/human.webp',
    video: '/videos/projects/human.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#f6d36b',
    desc: '自己啃下部署，在本地跑通数字人口播生成，不再按条付费，口播类内容的产能明显上来了。',
    tags: ['Docker', 'HeyGem', '数字人口播'],
  },
  {
    title: 'IP 账号孵化',
    kind: '内容运营',
    cover: '/images/projects/ip.webp',
    video: '/videos/projects/ip.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#ff9fb8',
    desc: '国学、情感等赛道 IP 从 0 到 1：费勇（国学）10w+ 粉丝，柒姐（情感）8w+ 粉丝，艳阳（情感）2w+ 粉丝。',
    tags: ['账号定位', '脚本策划', '口播剪辑'],
    metrics: [
      { v: '10w+', l: '费勇 · 国学' },
      { v: '8w+', l: '柒姐 · 情感' },
    ],
  },
  {
    title: 'AE 粒子与光效包装',
    kind: '动效特效',
    cover: '/images/projects/ae.webp',
    video: '/videos/projects/ae.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#9d8cff',
    desc: '用 Particular 做粒子、Saber 做光线描边、Plexus 做点线网络、Element 3D 做三维文字，给片头和标题做包装。',
    tags: ['Particular', 'Saber', 'Plexus', 'Element 3D'],
  },
]

// 作品集：视频放 public/videos/portfolio/，封面放 public/images/portfolio/（封面由 tools/portfolio-covers 生成）
// rows 决定每一行放哪几件，同一行按画面比例等高排开；ar 是画面宽高比
// type: 'video' 点开带声音播放；'image' 点开看大图（full 为原图）
export const portfolio = [
  [
    { id: 'riemann', type: 'video', title: '黎曼猜想', kind: '信息图动画', note: 'Claude 生成的深色信息图科普短片', dur: '1:48', ar: 16 / 9, cover: '/images/portfolio/riemann.webp', src: '/videos/portfolio/riemann.mp4' },
    { id: 'cat', type: 'video', title: '猫咪买鱼', kind: 'AI 治愈短片', note: '夜市烤鱼摊前的小猫', dur: '0:25', ar: 9 / 16, cover: '/images/portfolio/cat.webp', src: '/videos/portfolio/cat.mp4' },
    { id: 'drama', type: 'video', title: '混音的真相', kind: 'AIGC 短剧', note: 'AI 真人短剧，家庭题材', dur: '1:19', ar: 1, cover: '/images/portfolio/drama.webp', src: '/videos/portfolio/drama.mp4' },
  ],
  [
    { id: 'selection', type: 'video', title: '跨境选品三看', kind: 'MG 讲解动画', note: 'Claude 生成，废热跨境日记', dur: '1:28', ar: 16 / 9, cover: '/images/portfolio/selection.webp', src: '/videos/portfolio/selection.mp4' },
    { id: 'feed-ad', type: 'video', title: '雁涵·家庭教育', kind: '信息流广告', note: '千川 / ADQ 投放素材', dur: '1:10', ar: 9 / 16, cover: '/images/portfolio/feed-ad.webp', src: '/videos/portfolio/feed-ad.mp4' },
    { id: 'burger', type: 'video', title: '快餐品牌 MG 动画', kind: 'MG 动画', note: '扁平图形与转场节奏', dur: '0:33', ar: 16 / 9, cover: '/images/portfolio/burger.webp', src: '/videos/portfolio/burger.mp4' },
  ],
  [
    { id: 'minimax', type: 'image', title: 'MiniMax H3 参考生视频', kind: '本地工作流', note: 'ComfyUI 里自己搭的节点流，本地运行', ar: 2400 / 680, cover: '/images/portfolio/minimax.webp', src: '/images/portfolio/minimax-full.webp', fullAr: 2560 / 1228 },
  ],
]

export const strengths = [
  {
    group: 'AI',
    title: '大模型使用',
    desc: '用 Gemini、DeepSeek、豆包、Claude 写脚本、拆分镜、改文案，知道每个模型擅长什么、提示词怎么写才稳定。',
    tools: ['Gemini', 'DeepSeek', '豆包', 'Claude'],
  },
  {
    group: 'AI',
    title: 'AI 生图',
    desc: 'Nano Banana、Flux 2 出图，配合 LoRA 控制人物和风格一致性，适合分镜、封面和批量素材。',
    tools: ['Nano Banana', 'Flux 2', 'LoRA'],
  },
  {
    group: 'AI',
    title: 'AI 视频与 BGM',
    desc: '可灵、即梦、Seedance 生成镜头，再配 AI 生成的 BGM 和音效，节奏卡点由剪辑来收。',
    tools: ['可灵', '即梦', 'Seedance', 'AI 配乐'],
  },
  {
    group: 'Agent',
    title: 'Claude Code / WorkBuddy',
    // 卡片里的终端面板：平时交给 agent 的活
    console: {
      title: 'claude — ~/projects',
      lines: ['读文件，整理素材清单和脚本说明', '写脚本：批量转码、改名、抽帧', '把重复流程沉淀成 skill，下次直接调用', '复杂任务拆成步骤，交给 agent 跑完', '本站就是和 Claude 协作做出来的'],
    },
    desc: '把 agent 当成搭档用：让它读文件、写脚本、批量处理素材，复杂任务拆成步骤交给它跑。',
    tools: ['Claude Code', 'WorkBuddy'],
  },
  {
    group: 'Agent',
    title: 'Skill 与本地工作流',
    feature: {
      label: '我做的 skill',
      name: 'douyin-viral-clone',
      url: 'https://github.com/liucheng-kerry/douyin-viral-clone',
      desc: '在 WorkBuddy 里一键复刻抖音爆款 AI 视频：给一条对标链接，自动跑完拆解、脚本、出图、出视频和配乐。',
      flow: ['对标拆解', '风格锚定', '脚本', '生图', '生视频', '音频验收', 'BGM'],
      meta: ['8 个阶段', '12 个校验脚本', '即梦 CLI'],
    },
    desc: '把常用流程写成 skill，复用到下一个项目；本地搭 ComfyUI 节点流和 Docker 服务，数据不出电脑。',
    tools: ['Skill 编写', 'ComfyUI', 'Docker'],
  },
  {
    group: 'AE',
    title: 'AE 特效与动效',
    desc: '标题动效、转场、粒子、光效、三维文字。熟悉主流插件，能把 AI 生成的镜头包装成完整成片。',
    tools: ['Particular', 'Saber', 'Plexus', 'Element 3D', 'PR', '剪映'],
  },
]

// 各板块背景动效（代码渲染的 8 秒无缝循环，源文件在 tools/section-bg/）
export const sectionBg = {
  about: { video: '/videos/bg/about.mp4', poster: '/images/bg/about.jpg' },
  work: { video: '/videos/bg/work.mp4', poster: '/images/bg/work.jpg' },
  skills: { video: '/videos/bg/skills.mp4', poster: '/images/bg/skills.jpg' },
  contact: { video: '/videos/bg/contact.mp4', poster: '/images/bg/contact.jpg' },
}

export const nav = [
  { id: 'about', label: '经历' },
  { id: 'work', label: '作品' },
  { id: 'skills', label: '能力' },
  { id: 'contact', label: '联系' },
]
