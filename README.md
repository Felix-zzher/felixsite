# Felix Vauclaire · 罗德岛档案

一个以 **明日方舟** 为视觉主题、以经典三栏社区博客的版式结构为参考的个人主页 / 博客。

- **Astro 7.4.13**（静态输出）
- **Tailwind CSS 4.3.5**（通过 `@tailwindcss/vite` 接入）
- 三栏布局：`280px / 自适应 / 280px`
- 首屏角色拼贴 + 工业 HUD + 音乐 + 搜索 + 外观设置
- 金属光年使用 Astro Content Collections（Markdown）
- 零后端也能跑；留言 / 评论 / 咖啡厅为本地演示，可随时接 Waline / Giscus / Matrix

![首页](docs/preview/home.png)

![首页内容区](docs/preview/home-content.png)

<p align="center">
  <img src="docs/preview/mobile.png" alt="移动端首页" width="300" />
</p>

---

## 1. 这次修了什么

你提供的 `felix-site.zip` 里已经有一套页面和素材，但结构、路径和素材对不上，导致大量空白卡片和死链。本次做了这些修复/重建：

| 原站问题 | 说明 | 本次处理 |
| --- | --- | --- |
| 图片路径与素材不一致 | 数据里写的是 `/images/avatar.png`、`/images/covers/*`、`/images/hero/*`、`/images/banner/*`、`/images/chars/*`、`/images/q/*`，压缩包实际只有扁平的 `huaban-*.webp`、`q_*.png` 等 | 重写 `src/data/site.ts` 的资源映射，全部指向真实存在的文件；头像 / OG / 音乐封面另外生成占位图 |
| BGM 路径错误 | 数据里是 `/bgm.mp3`，实际文件在 `/bgm/bgm.mp3` | 统一为 `/bgm/bgm.mp3`，并做全局播放器 |
| 菜单链接指向不存在的页面 | `/gallery`、`/bills`、`/anime`、`/bangumi`、`/tools`、`/sponsor`、`/lottie`、`/changelog` 等没有对应页面 | 补齐可访问页面；未完成的页面做成统一的“档案未解密”状态页 |
| 三栏布局只完成了一半 | 原站有左栏，但右侧信息密度、响应式和 sticky 行为不完整 | 对齐参考站：桌面三栏、`<1280` 隐藏右栏、`<1024` 收起左栏并移到正文下方 |
| 组件与数据脱节 | `settings`、`i18n`、部分组件字段没有被页面消费 | 去掉无效数据层，保留并接入真正用到的内容/设置 |
| 大量占位链接 | 友链、项目里存在 `#` | 保留少量待填项并在本文档标注；不再出现站内 404 |
| 移动端体验 | 导航、分类条、侧栏在窄屏下拥挤 | 移动端抽屉、横向滚动分类条、卡片纵向重排、隐藏不必要的浮层 |
| 缺少真实内容结构 | 原数据只有少量数组，记录没有正文 | 引入 Content Collections，8 篇 Markdown 示例记录，带封面、标签、分类、置顶 |

> 说明：视觉没有照搬参考站的浅色风格，而是把版式“翻译”成你提供的明日方舟素材：深色工业底、琥珀强调色、切角、细边框、HUD 标签与角色拼贴。参考站负责**结构**，你的图片负责**气质**。

### 1.1 2026-11-23 反馈修订

根据你实际打开后的反馈，又做了一轮针对性修复：

- **顶部导航恢复**：`>= 1024px` 显示完整导航；`1024–1279px` 使用紧凑模式（隐藏英文小字与图标，只保留中文标签）；`<= 1023px` 才收进右侧抽屉。修复了中等宽度下导航链接被隐藏后操作图标跑到左侧的问题。
- **移除首屏个人信息**：英文名下方的 `Shihezi, CN / GAP YEAR / FELIX-0708` 整行删除；右侧 HUD、导航副标题、侧栏底部与页脚的精确位置/编号改为 `ONLINE`、`PERSONAL ARCHIVE` 等通用文案。
- **侧栏不再被裁切**：取消 `.rail__sticky` 的固定最大高度、内部滚动和 flex 压缩，所有卡片按自然高度完整显示；只有内容能完整放进视口时才由 JS 开启 sticky，否则侧栏随页面正常滚动。
- **头像完整显示**：侧栏卡片不再被压缩，头像、封面、简介、统计和社交按钮都完整渲染。
- **字号整体上调**：正文约 17.6px（`--font-scale: 1.10`）；导航 13 / 13.5px；记录摘要 13.75px；全站功能性文字最低 13px，移动端同样按 13px 下限处理；侧栏姓名 22px。装饰性 HUD 仍保留少量设计字。
- **1024px 宽度验证**：导航完整显示，无横向溢出；侧栏头像完整，个人卡片高度约 420px。

### 1.2 2026-11-24 细节修订

- **每个栏目恢复图标**：`1024–1599px` 统一使用紧凑导航，保留 14px 图标 + 13px 中文；`1600px+` 使用完整导航。为了在 1024px 放得下，`<=1150px` 会隐藏品牌副标题与 ID，只保留 `Felix` 和头像。
- **1024–1599px 不再溢出**：这个区间统一使用紧凑导航，避免 1280px 附近完整导航挤到右侧操作按钮。
- **字号可一键调整**：在 `src/styles/global.css` 末尾新增 `--font-scale` 变量和集中覆盖块。默认 `1.10`，只改这一个数就能整体放大/缩小；推荐范围 `1.02–1.18`。导航字号不参与缩放，避免宽度溢出。
- **最小字号**：全站功能性文字最低 13px（移动端 12.5px），原来 7–10px 的 HUD/统计/音乐/标签/日历文字已统一上调。
- **全媒体矩阵**：友链页新增 18 个平台，链接点击进入、`复制`按钮复制 ID；抖音、WhatsApp 等暂未提供的平台标为“待补充”，代码里留了 TODO。
- **音乐**：已替换为 My Chemical Romance《Helena》，并使用 `Three Cheers for Sweet Revenge` 专辑封面；音频仍是 `public/bgm/bgm.mp3`。

---

## 2. 快速开始

环境要求：**Node.js >= 22.23.4**（Astro 7 的要求），npm / pnpm 均可。

```bash
# 进入项目
cd felix-arknights

# 安装依赖
npm install

# 开发（默认 http://localhost:4321）
npm run dev

# 生产构建
npm run build

# 本地预览生产构建
npm run preview
```

构建产物在 `dist/`，可直接上传到任意静态托管。

> 首次 `npm run dev` 会从 Google Fonts 加载 Chakra Petch / Noto Sans SC / JetBrains Mono；若你的网络访问字体较慢，可以把字体文件下载到 `public/fonts/` 并改用本地 `@font-face`。

---

## 3. 目录结构

```text
felix-arknights/
├── public/
│   ├── bgm/bgm.mp3                 # 唯一 BGM（替换这个文件即可）
│   ├── images/                     # 你的全部插画 + 生成的头像/OG/音乐封面
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/                 # 导航、首屏、侧栏、卡片、页脚、播放器等
│   ├── content/
│   │   └── posts/                  # Markdown 记录（8 篇示例）
│   ├── content.config.ts           # 记录 frontmatter schema
│   ├── data/site.ts                # 站点信息 / 菜单 / 友链 / 相册 / 项目 / 时间线
│   ├── layouts/
│   │   └── BaseLayout.astro        # HTML head、主题、全局面板、搜索索引
│   ├── lib/posts.ts                # 记录排序、分类、标签、字数、归档
│   ├── pages/
│   │   ├── index.astro             # 首页（首屏 + 三栏）
│   │   ├── archive.astro           # 时间归档
│   │   ├── posts/index.astro       # 记录网格 / 列表
│   │   ├── posts/[slug].astro      # 记录详情 + 目录 + 本地评论
│   │   ├── categories.astro
│   │   ├── tags.astro
│   │   ├── about.astro
│   │   ├── friends.astro
│   │   ├── moments.astro
│   │   ├── chat.astro
│   │   ├── analytics.astro
│   │   ├── guestbook.astro
│   │   ├── gallery.astro
│   │   ├── projects.astro
│   │   ├── tools.astro
│   │   ├── changelog.astro
│   │   ├── [slug].astro            # anime / bangumi / bills / sponsor / lottie
│   │   ├── 404.astro
│   │   ├── rss.xml.ts
│   │   └── sitemap.xml.ts
│   ├── scripts/main.ts             # 全部客户端交互
│   └── styles/global.css           # 设计系统 + 组件样式（Tailwind 之上的艺术指导）
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 4. 改内容

### 4.1 站点信息 / 菜单 / 友链

打开 `src/data/site.ts`：

- `meta`：姓名、别名、签名、邮箱、GitHub、微信、B站、RSS、状态、所在地、建站日期。
- `nav`：顶部导航和下拉菜单。新增菜单项时，确保对应 `src/pages/` 页面存在。
- `friends` / `projects` / `moments` / `gallery` / `timeline` / `stack` / `changelog`：对应页面的数据。
- `placeholderPages`：`anime`、`bangumi`、`bills`、`sponsor`、`lottie` 五个“未完成”页面。

### 4.2 金属光年 / 记录

在 `src/content/posts/` 新建 `.md` 文件：

```md
---
title: "标题"
description: "列表卡片上的摘要"
date: 2026-11-22
updated: 2026-11-23        # 可选
category: "随笔"
tags: ["journal", "life"]
cover: "/images/huaban-7034902604.webp"
coverAlt: "封面描述"
pinned: false
draft: false
accent: "amber"
---

正文从 here 开始，支持 Markdown。
```

`src/lib/posts.ts` 会自动计算字数、阅读时间、分类/标签统计和归档分组。分类的展示颜色在 `categories` 数组里配置。

### 4.3 替换图片

大多数图片路径集中在 `src/data/site.ts` 的 `assets` 对象里；记录封面在各 Markdown 的 `cover` 字段。

| 用途 | 配置键 / 位置 | 当前占位文件 | 建议尺寸 |
| --- | --- | --- | --- |
| 头像 | `meta.avatar` / `assets.avatar` | `/images/avatar.png` | 1:1，≥512px |
| 首屏背景 | `assets.heroBackdrop` | `huaban-3554867093.webp` | 16:9，≥1920×1080 |
| 首屏左上角画面 | `assets.heroPanelTop` | `huaban-4542564684.webp` | 横向 |
| 首屏右下角画面 | `assets.heroPanelBottom` | `huaban-6900755558.webp` | 横向 |
| 首屏中央角色 | `assets.heroCharacter` | `amiya_guard.png` | 透明 PNG，≥1000px 高 |
| 首屏左右角色 | `assets.heroCharacterAlt` / `assets.heroTheresa` | `w_stand.png` / `theresa.png` | 透明 PNG |
| 个人卡片封面 | `assets.profileCover` | `huaban-6919208305.webp` | 16:7 |
| 关于页横幅 | `assets.aboutBanner` | `huaban-7034902604.webp` | 3:1 |
| 音乐封面 | `assets.musicCover` | `music-cover.jpg` | 1:1 |
| OG 分享图 | `meta.ogImage` | `og-cover.jpg` | 1200×630 |
| 记录封面 | 各记录 frontmatter `cover` | 见记录 | 16:9 / 3:2 |
| BGM | `public/bgm/bgm.mp3` | 已放入 | mp3 / ogg 均可 |

> 头像目前是用 `q_amiya.png` 合成的占位图。你找到正式头像后，直接替换 `public/images/avatar.png` 即可；不需要改代码。
>
> 首屏角色图最好使用**透明背景 PNG**。如果使用带背景的 JPG，边缘会显得生硬，可以先用在线工具去背。

### 4.4 音乐

只有一首 BGM，播放器会自动循环：

- 音频：`public/bgm/bgm.mp3`（当前文件已带 My Chemical Romance《Helena》的 ID3 信息）
- 标题 / 艺术家 / 专辑：`src/data/site.ts` 的 `tracks[0]`
- 当前曲目：**Helena** / **My Chemical Romance** / **Three Cheers for Sweet Revenge** / 03:24
- 封面：`public/images/music-cover.jpg`（已替换为专辑封面）

### 4.5 全媒体矩阵

![全媒体矩阵](docs/preview/friends.png)

友链页的「全媒体矩阵」由 `src/data/site.ts` 的 `socialMatrix` 驱动：

```ts
export const socialMatrix: SocialMatrixItem[] = [
  { id: 'weibo', label: '微博', icon: 'weibo', handle: '7035189835', href: '...', copy: '7035189835', color: '#E6162D' },
  // ...
];
```

- `href`：点击图标 / 卡片进入的地址。
- `copy`：右侧「复制」按钮复制的内容；没有 `copy` 时只显示链接。
- `placeholder: true`：暂未提供的平台，显示「待补充」，但仍保留入口。
- **抖音**：修改文件顶部的 `const DOUYIN_ID = '';`，填入你的抖音号即可同时更新显示、复制和搜索链接。
- 当前已填：微博、网易云音乐（Felix Vauclaire）、小红书、Bilibili、快手、TikTok、X、Instagram、Threads、Facebook、YouTube、Reddit、Spotify。
- 待补充：抖音、Discord、WhatsApp、Snapchat、LinkedIn。

### 4.6 域名 / SEO

上线前修改：

1. `astro.config.mjs` 里的 `site: 'https://你的域名'`
2. `public/robots.txt` 里的 Sitemap 域名
3. `src/data/site.ts` 的 `meta.github` / `meta.bilibili` 等链接

RSS 和 sitemap 会自动生成：

- `/rss.xml`
- `/sitemap.xml`

### 4.7 调整字号（一个变量）

站点不是全部使用 `rem`，很多小组件用 `px` 精确控制，所以只改 `html { font-size }` 不会整体生效。现在的做法是在 `src/styles/global.css` **末尾**放了一个集中覆盖块：

```css
:root { --font-scale: 1.10; }
```

- `1.10`：当前默认，比原版大约 10%。
- `1.02–1.05`：更紧凑。
- `1.12–1.18`：明显更大。
- `1.20` 以上：部分窄屏可能开始换行，需要再看一眼 1024px 宽度。

它只缩放正文、记录、侧栏、卡片摘要等主要文字；导航保持固定字号，避免图标 + 文字在 1024px 溢出。若你希望某个特定区域更大，可以在覆盖块里单独改对应选择器，而不是改所有地方。

---

## 5. 交互清单

- **导航**：固定玻璃条、滚动进度、下拉菜单、当前页高亮。
- **移动端**：右侧抽屉、快捷入口、联系信息。
- **搜索**：`Ctrl/Cmd + K` 唤起，支持标题 / 摘要 / 分类 / 标签，`↑↓` 选择、`Enter` 打开。
- **音乐**：全局单曲循环，侧栏和导航面板共享同一个 `<audio>`，进度 / 音量 / 静音。
- **外观设置**：深色 / 浅色、5 种强调色、柔和 / 扁平卡片、动效开关、粒子开关、背景开关，持久化到 `localStorage`。
- **金属光年**：分类筛选、网格 / 列表切换、分页、归档时间线、记录目录、上一篇 / 下一篇。
- **相册**：分类筛选 + 灯箱。
- **本地互动**：留言板、记录评论、咖啡厅消息、朋友圈发布都会保存到 `localStorage`（仅当前浏览器）。
- **粒子背景**：Canvas 尘埃 / 微光，可在外观设置里关闭。
- **无障碍**：跳转正文链接、键盘操作面板 / 目录、`prefers-reduced-motion` 支持。

---

## 6. 部署

### Vercel / Netlify

- Framework preset：Astro
- Build command：`npm run build`
- Output directory：`dist`

### Cloudflare Pages

- Build command：`npm run build`
- Build output directory：`dist`
- Node 版本建议 22+

### 任意静态服务器

```bash
npm run build
# 把 dist/ 上传即可
```

`trailingSlash: 'ignore'` 已配置，链接同时兼容 `/posts` 和 `/posts/`。

---

## 7. 后端 / 真实互动（可选）

当前以下功能是**前端演示**，不会上传服务器：

| 功能 | 文件 | 推荐接法 |
| --- | --- | --- |
| 留言板 | `src/pages/guestbook.astro` + `initGuestbook()` | Waline / Twikoo / 自建 API |
| 记录评论 | `src/pages/posts/[slug].astro` + `initComments()` | Waline / Giscus |
| 咖啡厅 | `src/pages/chat.astro` + `initChat()` | Matrix / WebSocket / Supabase Realtime |
| 朋友圈发布 | `src/pages/moments.astro` + `initMomentsComposer()` | 简易 API + 数据库 |
| 浏览量 / 访客 | `src/data/site.ts` 的 `siteStats` | Umami / Plausible / 自建计数 |

接入时保留现有 UI，只替换提交与读取逻辑即可。

---

## 8. 已知占位 / TODO

- [ ] 正式头像：替换 `public/images/avatar.png`。
- [ ] 友链里 AIOVTE、Detached、夏夜流萤的 `url` 目前是 `#`，换成真实地址。
- [ ] 项目的 `link` / `repo` 目前是 `#`，换成真实链接。
- [ ] `anime`、`bangumi`、`bills`、`sponsor`、`lottie` 是“施工中”页面，可按需补内容。
- [ ] `meta.bilibili` 目前指向 B 站首页，换成你的空间。
- [ ] `astro.config.mjs` 的 `site` 和 `public/robots.txt` 域名替换成你的。
- [ ] 如需真实评论 / 留言，接入第 7 节的后端。
- [ ] 首屏插画为 658px 宽的素材，放大到 2K 屏会略软；找到更高清版本后直接替换同名文件。

---

## 9. 设计说明

- **色彩**：`#080a0b` 深底、`#111619` 面板、`#ece9df` 象牙白、`#f5c451` 琥珀、`#6fc3d9` 罗德岛蓝、`#e4573f` 危险红。
- **字体**：Chakra Petch（Display）/ Noto Sans SC（正文）/ JetBrains Mono（数据与标签）。
- **版式**：参考站三栏 280px 侧栏 + 中央内容；分类条 sticky；记录卡片图文左右分栏；页脚 Q 版小人 + 技术徽章。
- **装饰**：切角、1px 细线、角落 HUD 标记、扫描线、网格、低透明度角色拼贴；没有使用大面积发光或高饱和渐变，保证阅读性。
- **响应式**：`1420 / 1279 / 1023 / 767 / 420` 五个断点。

---

## 10. 素材与许可

- 页面代码：可自由修改用于你的个人站点。
- 音乐封面：My Chemical Romance《Three Cheers for Sweet Revenge》专辑封面，由站主提供，仅作个人非商业展示；BGM 为《Helena》，请确认公开播放授权。
- 插画、角色立绘、Q 版小人：版权归 **鹰角网络 / 明日方舟** 及原画作者所有，本项目仅用于个人非商业展示；如公开部署请自行确认授权，或替换为你有权使用的图片。
- 版式参考：经典三栏社区博客结构；本项目未复制任何第三方代码与文案。
- BGM：请确认你拥有公开播放授权。

---

如果这个项目帮你把主页从“混乱”变成“可以长期维护”，那就够了。祝你在泰拉和现实里都顺利。

