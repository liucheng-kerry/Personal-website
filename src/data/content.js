// 首页、项目与在线简历共用的文案及素材。
// 图片放 public/images/，视频放 public/videos/，路径写成 "images/xxx.jpg"、"videos/xxx.mp4"。
// 某个视频/封面留空字符串时，页面会显示占位画面，不会报错。

export const profile = {
  name: '刘成',
  nameEn: 'LIU CHENG',
  role: '视频剪辑 / AI 设计师',
  heroLine: '三维动效、AI 短片与商业剪辑',
  heroSub: '《它主义宠物》从 Blender 三维制作、AE 动效到剪辑包装，全部由我独立完成。',
  heroPoster: 'images/hero-poster.webp',
  heroVideo: 'videos/hero.mp4', // 首页背景视频：代码渲染的 16 秒无缝循环（Plexus 点线 + Saber 光带 + 粒子），可替换
  avatar: 'images/avatar-cutout.webp', // 已抠图的透明底人像；原图是 avatar.png
  grain: true, // 全站杂色颗粒，不想要改成 false
  douyinQr: 'images/douyin-qr.png',
  douyinUrl: 'https://www.douyin.com/user/MS4wLjABAAAACAjqL7PskeBxDetwB6lOogavklgxM78DqnSZVuLu1EhmDOfT6vkycH68BEt4TPRW',
  email: '1834482084@qq.com',
  phone: '19121927869',
  location: '深圳',
  github: 'https://github.com/liucheng-kerry',
  alias: 'Kerry',
  bgm: 'audio/bgm.mp3', // 网站背景音乐：原创合成的 43.6 秒无缝循环，源文件 tools/bgm/compose.py
  // 首页底部跑马灯：实际会用的工具和方向
  marquee: ['Blender', 'After Effects', 'Premiere Pro', '剪映', 'Codex', 'Claude Code', 'WorkBuddy', 'ComfyUI', 'LoRA', '即梦', 'Seedance', '可灵', 'Nano Banana', 'FLUX.2'],
  intro: [
    '物联网工程出身，2024 年开始做短视频，先后负责 IP 账号孵化和千川 / ADQ 信息流素材，熟练使用 AE、剪映和各种 AI 工具。',
    '在它宇宙网络科技（同宠），我独立完成了《它主义宠物》的 Blender 三维制作、AE 动效和剪辑包装，还参与了即梦实操课的制作。',
    '现在把主要精力放在 AI 上：从文案、图像、视频到 BGM 的整条链路都能独立跑通，也会用 Claude Code、WorkBuddy 这类 agent 工具写 skill、搭工作流，把重复的制作环节变成可复用的管线。',
  ],
}

export const film = {
  title: '它主义宠物',
  duration: '03:16',
  url: 'https://www.douyin.com/video/7722734102008335659',
  summary: '影片演示了如何使用它主义 OPC 工作台生成宠物短视频。',
  credit: '独立完成 Blender 三维制作、AE 动效设计及剪辑包装。',
}

export const accounts = [
  { name: '柒姐', topic: '情感', fans: '8 万+', leads: '3,000 人' },
  { name: '艳阳', topic: '情感', fans: '2 万+', leads: '200 人' },
  { name: '费勇', topic: '国学', fans: '10 万+', leads: null },
]

export const stats = [
  { value: '1500+', label: '千川单条最高出单', note: '雁涵 · 抖音千川' },
  { value: '700+', label: 'ADQ 单条最高出单', note: '雁涵 · 腾讯广告' },
  { value: '10万+', label: '账号粉丝峰值', note: '费勇 · 国学' },
  { value: '3000', label: '单月私域引流峰值（人）', note: '柒姐 · 情感' },
]

export const experience = [
  {
    id: 'tongchong', time: '2026.08 – 2026.12',
    company: '它宇宙网络科技（同宠）', title: '视频剪辑',
    desc: '独立完成《它主义宠物》的 Blender 三维制作、AE 动效和剪辑包装。',
    details: [
      '熟练使用 Codex、Claude Code 等 AI 编程智能体，独立搭建素材处理工作流。',
      '参与制作即梦实操课，逐步演示如何复刻参考视频和创作新视频，并展示每一步的生成效果。',
      '根据选题生成和筛选 AI 视频素材，调整镜头顺序、时长与衔接。',
    ],
  },
  {
    id: 'ads', time: '2026.03 – 2026.08',
    company: '榜样起飞教育科技有限公司', title: '剪辑 / 运营',
    desc: '为雁涵、李耳项目制作千川和 ADQ 信息流广告，每天交付 10–13 条素材。根据完播率与互动数据调整前 3 秒和剪辑节奏，完成混剪、调色、包装与音效设计。',
    details: ['雁涵项目的单条视频最高出单量分别为抖音千川 1,500+ 单、ADQ 700+ 单。'],
  },
  {
    id: 'knowledge', time: '2024.08 – 2025.12',
    company: '君子求己（深圳）文化传媒有限公司', title: '剪辑 / 运营 · 知识付费',
    desc: '从零孵化情感、国学类知识付费 IP，负责定位与人设包装，主导选题策划和脚本撰写。将短视频获客和私域转化步骤标准化，在多个平台复用。',
    details: ['根据平台推荐机制调整口播视频的结构与节奏。用 Docker 独立部署 HeyGem，在本地生成数字人口播视频，降低制作成本。'],
  },
]

export const education = {
  id: 'education', time: '2020 – 2024',
  company: '长沙大学', title: '物联网工程 · 本科',
  desc: '担任两届英语社团团长，组织校级比赛，约 300 名师生参加。',
  courses: '高等数学、线性代数、概率论、计算机组成原理、数据库系统原理、编译原理。',
}

export const qualifications = '英语四级（CET-4）、普通话二级甲等、计算机二级、C1 驾驶证'

// 精选项目：cover 填图片路径即可替换占位画面；accent 决定占位画面的色调
export const projects = [
  {
    title: '知识付费 IP 孵化',
    kind: '知识付费',
    cover: 'images/projects/ip.webp',
    video: 'videos/projects/ip.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#ff9fb8',
    desc: '在君子求己从零孵化情感与国学类 IP。我负责账号定位、选题和脚本，剪辑口播视频，并将短视频获客和私域转化流程推广到多个平台。',
    tags: ['账号定位', '脚本策划', '口播剪辑', '私域转化'],
    accounts,
    size: 'wide',
  },
  {
    title: '雁涵 · 信息流广告素材',
    kind: '信息流投放',
    cover: 'images/projects/feed-flow.webp',
    video: 'videos/projects/feed-flow.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#46c8ff',
    desc: '每天制作 10–13 条信息流素材，按完播率和互动数据调整开场、镜头顺序与音效。2026 年 6 月，我制作的两条素材在千川的单条投放消耗均超过 100 万元。',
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
      { v: '1500+', l: '千川单条最高出单' },
      { v: '700+', l: 'ADQ 单条最高出单' },
    ],
  },
  {
    title: 'AI 短片制作',
    kind: 'AI 视频',
    cover: 'images/projects/aigc.webp',
    video: 'videos/projects/aigc.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#ff7a2f',
    desc: '我先写脚本、拆分镜，再用 Nano Banana 和 FLUX.2 生成画面，用即梦、可灵或 Seedance 制作镜头，最后完成剪辑和声音设计。',
    tags: ['大模型脚本', 'AI 生图', 'AI 视频', 'AI BGM'],
  },
  {
    title: 'ComfyUI 批量出图工作流',
    kind: '本地工作流',
    cover: 'images/projects/comfy.webp',
    video: 'videos/projects/comfy.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#b6f0c9',
    desc: '按项目风格训练 LoRA 模型，独立搭建 ComfyUI 工作流，批量生成风格统一的分镜与封面素材。',
    tags: ['ComfyUI', 'LoRA 训练', '批量化'],
  },
  {
    title: 'Docker + HeyGem 本地数字人',
    kind: '技术方案',
    cover: 'images/projects/human.webp',
    video: 'videos/projects/human.mp4', // 6 秒无缝循环，滚到时播放
    accent: '#f6d36b',
    desc: '在君子求己独立部署本地数字人工作流，用于制作知识付费口播视频，节省按条计费的生成成本。',
    tags: ['Docker', 'HeyGem', '数字人口播'],
  },
  {
    title: 'AE 粒子与光效包装',
    kind: '动效特效',
    cover: 'images/projects/ae.webp',
    video: 'videos/projects/ae.mp4', // 6 秒无缝循环，滚到时播放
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
    { id: 'ice', type: 'video', title: '你掉的是哪支笔', kind: 'AI 复古广告', note: '港片质感的词典笔产品广告', dur: '1:29', ar: 16 / 9, cover: 'images/portfolio/ice.webp', src: 'videos/portfolio/ice.mp4' },
    { id: 'cat', type: 'video', title: '猫咪买鱼', kind: 'AI 治愈短片', note: '夜市烤鱼摊前的小猫', dur: '0:25', ar: 9 / 16, cover: 'images/portfolio/cat.webp', src: 'videos/portfolio/cat.mp4' },
    { id: 'riemann', type: 'video', title: '黎曼猜想', kind: '信息图动画', note: 'Claude 生成的深色信息图科普短片', dur: '1:48', ar: 16 / 9, cover: 'images/portfolio/riemann.webp', src: 'videos/portfolio/riemann.mp4' },
  ],
  [
    { id: 'selection', type: 'video', title: '跨境选品三看', kind: 'MG 讲解动画', note: 'Claude 生成，废热跨境日记', dur: '1:28', ar: 16 / 9, cover: 'images/portfolio/selection.webp', src: 'videos/portfolio/selection.mp4' },
    { id: 'drama', type: 'video', title: '婚姻的真相', kind: 'AIGC 短剧', note: 'AI 真人短剧，家庭题材', dur: '1:19', ar: 1, cover: 'images/portfolio/drama.webp', src: 'videos/portfolio/drama.mp4' },
    { id: 'feed-ad', type: 'video', title: '雁涵·家庭教育', kind: '信息流广告', note: '千川 / ADQ 投放素材', dur: '1:10', ar: 9 / 16, cover: 'images/portfolio/feed-ad.webp', src: 'videos/portfolio/feed-ad.mp4' },
    { id: 'burger', type: 'video', title: '快餐品牌 MG 动画', kind: 'MG 动画', note: '扁平图形与转场节奏', dur: '0:33', ar: 16 / 9, cover: 'images/portfolio/burger.webp', src: 'videos/portfolio/burger.mp4' },
  ],
]

export const strengths = [
  {
    group: 'AI',
    title: '脚本与分镜',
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
    title: 'Codex 与 Claude Code',
    // 卡片里的终端面板：平时交给 agent 的活
    console: {
      title: 'codex — ~/projects',
      lines: ['读文件，整理素材清单和脚本说明', '写脚本：批量转码、改名、抽帧', '把重复流程沉淀成 skill，下次直接调用', '复杂任务拆成步骤，交给 agent 跑完', '与 Claude 和 Codex 协作迭代本站'],
    },
    desc: '我用 Codex、Claude Code 和 WorkBuddy 整理素材、写脚本，把批量转码、改名和抽帧做成可复用的工作流。',
    tools: ['Codex', 'Claude Code', 'WorkBuddy'],
  },
  {
    group: 'Agent',
    title: 'Skill 与本地工作流',
    feature: {
      label: '我做的 skill',
      name: 'douyin-viral-clone',
      url: 'https://github.com/liucheng-kerry/douyin-viral-clone',
      desc: '在 WorkBuddy 中分析参考视频的结构与节奏，将脚本、分镜、素材生成与验收串成可复用的流程。',
      flow: ['对标拆解', '风格锚定', '脚本', '生图', '生视频', '音频验收', 'BGM'],
      meta: ['8 个阶段', '12 个校验脚本', '即梦 CLI'],
    },
    desc: '把常用步骤写成可复用的 Skill，在本地搭建 ComfyUI 工作流和 Docker 服务。',
    tools: ['Skill 编写', 'ComfyUI', 'Docker'],
  },
  {
    group: 'AE',
    title: 'Blender 三维制作与 AE 动效',
    desc: '我用 Blender 制作三维画面，在 After Effects 里设计标题、转场和粒子光效，再用 Premiere Pro 或剪映完成节奏编排、调色与声音设计。',
    tools: ['Blender', 'After Effects', 'Particular', 'Saber', 'Plexus', 'Element 3D', 'Premiere Pro', '剪映'],
  },
]

// 各板块背景动效（代码渲染的 8 秒无缝循环，源文件在 tools/section-bg/）
export const sectionBg = {
  about: { video: 'videos/bg/about-dark.mp4', poster: 'images/bg/about-dark.jpg' },
  work: { video: 'videos/bg/work.mp4', poster: 'images/bg/work.jpg' },
  skills: { video: 'videos/bg/skills.mp4', poster: 'images/bg/skills.jpg' },
  contact: { video: 'videos/bg/contact.mp4', poster: 'images/bg/contact.jpg' },
}

export const nav = [
  { id: 'work', label: '作品' },
  { id: 'about', label: '经历' },
  { id: 'skills', label: '能力' },
  { id: 'contact', label: '联系' },
]
