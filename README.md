# 刘成 · 视频剪辑与 AI 设计作品集

网站用 React、Vite 和 GSAP 搭建。首页展示代表作、视频集、项目数据、工作经历和联系方式。独立的网页版简历使用适合打印的浅色排版。

## 本地使用

随附的预览目录可直接打开 `index.html` 和 `resume.html`。移动预览文件时请保留整个目录。七条站内视频、项目图和字体均可离线显示。代表作《它主义宠物》链接到抖音原视频，抖音和 GitHub 链接需要联网。

在简历页点击「打印 / 另存 PDF」，在浏览器的打印对话框中选择保存为 PDF。按 A4 纵向、默认缩放排版，建议关闭浏览器页眉和页脚。

## 从源码运行

使用 Node.js 20.19+ 或 22.12+ 和 npm。在包含 `package.json` 的文件夹中打开终端。

```bash
npm ci
npm run dev
```

按终端提示打开本机地址。修改后可通过以下命令构建。

| 命令 | 用途 |
| --- | --- |
| `npm run build` | 生成标准网站目录 `dist/`，包含首页与简历页 |
| `npm run preview -- --host 127.0.0.1` | 用本机 HTTP 服务预览已构建的 `dist/` |
| `npm run build:local` | 生成可直接双击打开的 `local-preview/`，不需要本机服务器 |

构建和预览命令都不会自动发布网站。源码包不含依赖目录、构建缓存和 Git 历史。

## 更新内容

首页和简历共用 `src/data/content.js`。图片与视频放入 `public/`，在数据中使用 `images/…` 或 `videos/…` 这样的相对路径。

| 内容 | 文件或字段 |
| --- | --- |
| 姓名、简介、联系方式、所在地、GitHub、抖音主页 | `profile` |
| 代表作片名、片长、独立制作分工、抖音链接 | `film` |
| 账户粉丝峰值、单月私域引流峰值 | `accounts`。缺少数据的项目保留 `null` |
| 工作和教育经历、资格证书 | `experience`、`education`、`qualifications` |
| 数据摘要和案例 | `stats`、`projects`。更新时请核对平台、时间范围和单位 |
| 视频库及能力介绍 | `portfolio`、`strengths` |
| 首页布局与动效 | `src/App.jsx`、`src/components/`、`src/styles/global.css`、`src/motion/` |
| 简历布局、能力概述和打印样式 | `src/resume.jsx`、`src/styles/resume.css` |
| 双击预览版构建脚本 | `tools/build-local.mjs` |

首页背景使用原版蓝色粒子和橙色光带视频 `public/videos/hero.mp4`。视频加载前或系统启用“减少动态效果”时，显示从视频首帧提取的 `public/images/hero-poster.webp`。原站封面和背景的制作工具在 `tools/portfolio-covers/`、`tools/project-covers/`、`tools/hero-bg/` 和 `tools/section-bg/`。日常构建无需运行这些工具。

## 联系表单和隐私

- 本地开发、回环地址预览和双击预览版只在页面内生成邮件草稿。选择「打开邮件应用」后，仍需在邮件应用中手动发送。
- 标准网站构建保留原站 WorkBuddy 集成。连接信息见 `src/lib/cloud.js`，表单见 `src/components/InquiryForm.jsx`。发布到获授权域名后，提交会向 `inquiries` 表写入称呼、联系方式、需求类型和说明。更换域名时请核对云服务的来源限制和写入权限。
- 网站和公开简历只展示城市，保留原站公开电话、邮箱、照片与主页链接。源码包与预览目录不包含原始简历附件。
- 原有背景音乐开关在 HTTP 版提供，默认关闭。双击预览版隐藏该开关，以兼容浏览器的本地文件访问限制。
