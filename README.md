# 刘成 · 个人网站（React + Vite）

## 运行

```bash
npm install
npm run dev      # 本地预览，默认 http://localhost:5173
npm run build    # 打包到 dist/，可直接部署到 Vercel / Netlify / 服务器
```

需要 Node.js 18 或更高版本。

## 改内容

所有文字、数据、图片和视频路径都在 `src/data/content.js`，不用动组件代码。

| 想改的 | 位置 |
| --- | --- |
| 姓名、介绍、联系方式、抖音链接 | `profile` |
| 四个项目数据 | `stats` |
| 工作 / 教育经历 | `experience` |
| 精选项目大卡片 | `projects`（`cover` 填图片路径即可替换占位图） |
| 抖音作品视频 | `douyinVideos` |
| 能力卡片 | `strengths` |

## 放视频和图片

1. 首页背景视频：放到 `public/videos/hero.mp4`。建议 10–20 秒、无声、1080p、5MB 以内。没放时会自动显示粒子点线背景。
2. 抖音作品：从抖音下载自己的作品，放到 `public/videos/`，例如 `douyin-1.mp4`，再在 `douyinVideos` 里填 `src: '/videos/douyin-1.mp4'`。可选 `poster` 填封面图。
3. 项目封面：放到 `public/images/`，在 `projects` 对应项填 `cover: '/images/xxx.jpg'`，建议 16:9。
4. 头像：替换 `public/images/avatar.png`（已换成高清证件照）。

## 目录

```
src/
  data/content.js        内容配置
  components/            Nav / Hero / PlexusCanvas / About / Projects / Strengths / Contact
  styles/global.css      全部样式（颜色变量在文件顶部）
public/
  images/                头像、抖音二维码、项目封面
  videos/                首页视频、抖音作品
```

## 首页背景视频

`public/videos/hero.mp4` 是用代码渲染的 16 秒无缝循环（Plexus 点线球体 + Saber 光环 + 漂浮粒子），源文件在 `tools/hero-bg/scene.html`。
直接用浏览器打开 `scene.html` 后在控制台运行 `render(0)` 可以看单帧；改颜色、点数、速度后，用 Playwright 跑 `render2.mjs` 导出帧，再用 ffmpeg 合成：

```bash
ffmpeg -framerate 30 -i frames/f%04d.jpg -c:v libx264 -crf 26 -pix_fmt yuv420p -movflags +faststart -an hero.mp4
```

## 精选项目配图

`public/images/projects/` 里的 6 张图是用代码渲染的插画，源文件在 `tools/project-covers/covers.html`（需要把 `public/images/posters/` 里的 cat / vlog / axe / marriage 图片放到同一目录，并用本地服务器打开）。想换成真实作品截图，直接在 `content.js` 里改对应项目的 `cover` 路径即可。

## 动效（GSAP + ScrollTrigger）

全部动效集中在 `src/motion/motion.js`，组件里只负责打标记：

- `SplitChars`：把标题拆成逐字遮罩（`.ch-mask > .ch`），用于中文名、英文大标题、联系页标题
- `Mask`：整块遮罩，段落和小标题从遮罩下方滑上来
- `BigTitle`：每个模块顶部的英文大标题

节奏统一在文件顶部：`EASE = 'expo.out'`、`EASE_IO = 'power4.inOut'`，时长多在 1.3–2 秒。想整体放慢或加快，改这两处和各处 `duration` 即可。
系统开启「减少动态效果」时会跳过所有动画；同一浏览器会话里第二次打开页面，开场计数会缩短。

精选项目的封面现在是 6 秒无缝循环动画（`public/videos/projects/`），静态图作为首帧海报。渲染脚本 `tools/project-covers/render_anim.mjs` 会同时输出 1920 海报（webp）和 1280 循环视频（mp4）。

## 板块背景动效

经历 / 作品 / 能力 / 联系 四个板块各有一段 8 秒无缝循环背景（`public/videos/bg/`，首帧图在 `public/images/bg/`），源文件在 `tools/section-bg/scenes.html`。背景画面 sticky 固定在视口，板块接近视口才加载播放。

## 背景音乐

`public/audio/bgm.mp3` 是用代码合成的原创配乐（88 BPM，D 小调，43.6 秒无缝循环，-20 LUFS），源文件 `tools/bgm/compose.py`（`python3 compose.py bgm.wav` 生成 wav，再用 ffmpeg 转 mp3）。
导航里的「声音」开关控制播放：默认关闭，打开后会记住；打开视频弹窗时自动压低，切到其他标签页时暂停。
