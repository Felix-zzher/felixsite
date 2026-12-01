# Felix Vauclaire · 罗德岛档案

一个以 **明日方舟** 为视觉主题的个人主页 / 长期档案，使用 **Astro 7 + Tailwind CSS 4**，静态输出，可部署到 Cloudflare Pages。

- 三栏布局：`280px / 自适应 / 280px`
- 首屏完整插画 + 工业 HUD + 音乐 + 搜索 + 外观设置
- 金属光年（文章）/ 咖啡厅（聊天）/ 友链 / 朋友圈
- 干员档案（你好Felix / 作战记录）
- 情报站（关于本站 / 联系我 / 留言板 / 更新日志 / Lottie / 探索更多）
- 首页右侧社交竖栏、全媒体矩阵、自托管字体切换
- 友链、咖啡厅、留言板、朋友圈、评论接入 **Cloudflare Pages Functions + D1**

![首页](docs/preview/home.png)

![首页内容区](docs/preview/home-content.png)

<p align="center">
  <img src="docs/preview/mobile.png" alt="移动端首页" width="300" />
</p>

---

## 1. 2026-12 更新

### 顶部导航

- 「我的」改为 **干员档案**，下设 **你好Felix**、**作战记录**。
- 「关于」改为 **情报站**，下设 **关于本站**、**联系我**、**留言板**、**更新日志**、**Lottie**、**探索更多**。
- 相册、追番、工具、赞助、项目归入 **探索更多**；「番剧」整栏删除。
- 每个栏目之间增加芯片/电路质感的分隔；栏目内部留出更合理的间距。
- 桌面 `>=1024px` 保留每个栏目图标；`>=1440px` 双行显示中文 + 英文（中文大字/英文小字）；`1024–1439px` 只显示当前语言主标签，避免拥挤；`<=1699px` 品牌只显示 `Felix`。
- 语言选项只作用于顶部菜单，正文仍为中文。
- 修复从栏目向下移动到下拉菜单时，菜单被相邻栏目抢走的问题。

### 页面

- `/about/`：标题改为「泥嚎！这里是Felix！」，重写自介正文。
- `/journey/`：作战记录，记录找实习、申请英硕、做项目和心态复盘。
- `/about-site/`：关于本站。
- `/contact/`：商务合作 + 全媒体矩阵（从友链页移出）。
- `/explore/`：探索更多，包含项目、相册、追番、工具、赞助、小试牛刀。
- `/trials/`：小试牛刀，K 歌 / 绘画 / 练习作品，参考 Arknights 的 COMIC / GALLERY 布局。
- `/changelog/`：改为左侧「当前版本摘要」+ 右侧竖向版本时间线，参考 rainzt 的 changelog 排版。
- 友链页只保留友链列表与申请表单，不再放全媒体矩阵。

### 首页

- 首屏完整展示背景，不再让分类条压住画面底部。
- 点击「进入档案」或向下滚动后才看到分类条和内容。
- 右侧增加社交竖栏：X、Facebook、YouTube、Instagram、抖音、Bilibili、小红书；不展示 Discord / TikTok / 购物车。
- 竖栏在 `>=1500px` 显示，窄屏隐藏，避免遮挡右栏。

### 字体 / 语言

- 外观设置新增 **FONT / 正文字体**：默认字体 / **霞鹜文楷**。
- 霞鹜文楷已自托管在 `public/fonts/`（OFL 授权），部署后不依赖外网 CDN。
- 外观设置新增 **LANGUAGE / 顶部菜单**：中文 / English，设置保存在本地。

### 后端

- 移除所有友链、聊天、留言、朋友圈、评论的演示数据。
- 前端改为读取 `/api/*`，真实数据由 Cloudflare D1 提供。
- 友链申请默认进入 `pending`，通过管理接口审核后展示。
- 详细步骤见 [BACKEND.md](BACKEND.md)。

---

## 2. 快速开始

环境要求：**Node.js >= 22.23.4**（Astro 7 的要求）。

```powershell
cd felix-arknights
npm install
npm run dev
```

开发地址：`http://localhost:4321`。

> `npm run dev` 只启动 Astro 静态页面，**不会启动 Cloudflare Functions**。
> 因此友链 / 聊天 / 留言 / 朋友圈会显示空状态；完整联调请参考 [BACKEND.md](BACKEND.md) 使用 `wrangler pages dev`。

生产构建：

```powershell
npm run build
npm run preview
```

构建产物在 `dist/`。

---

## 3. 目录结构

```text
felix-arknights/
├─ functions/api/              # Cloudflare Pages Functions（D1 API）
│  ├─ friends.ts
│  ├─ chat.ts
│  ├─ guestbook.ts
│  ├─ moments.ts
│  ├─ comments.ts
│  └─ admin/review.ts
├─ public/
│  ├─ fonts/                   # 霞鹜文楷自托管字体 + OFL
│  ├─ images/
│  └─ bgm/bgm.mp3
├─ schema.sql                  # D1 建表
├─ wrangler.toml.example       # 本地 wrangler 示例
├─ src/
│  ├─ components/              # 导航、侧栏、社交矩阵、社交竖栏等
│  ├─ data/site.ts             # 站点信息、导航、社交、项目、占位页
│  ├─ pages/                   # 页面
│  ├─ content/posts/           # 金属光年文章
│  ├─ scripts/main.ts          # 客户端交互
│  ├─ scripts/backend.ts       # /api 前端适配
│  └─ styles/global.css
├─ BACKEND.md
└─ README.md
```

---

## 4. 常用修改

### 4.1 导航 / 页面

导航集中在 `src/data/site.ts` 的 `nav`：

- `label` / `en`：中文与英文标签；
- `href`：没有子菜单时直接跳转；
- `children`：下拉菜单；
- `activePaths`：哪些路径让该栏目高亮。

新增页面时，把 `src/pages/xxx.astro` 建好，再加入 `nav` 和 `sitemap.xml.ts`。

### 4.2 个人资料

`src/data/site.ts` 顶部：

- `meta.name` / `meta.shortName`
- `meta.tagline`
- `meta.email` / `meta.wechat`
- `meta.avatar`
- `meta.ogImage`

### 4.3 友链 / 聊天 / 留言 / 朋友圈

这些内容不再写死在 `site.ts`，而是由 D1 API 返回。表结构见 `schema.sql`。

- 友链申请：`POST /api/friends`，默认 `pending`；
- 审核：`GET/POST /api/admin/review`，需要 `ADMIN_TOKEN`；
- 聊天、留言、朋友圈、评论：对应 `POST` 后立即公开。

### 4.4 全媒体矩阵

`src/data/site.ts` 的 `socialMatrix` 驱动 `/contact/` 的矩阵和首页右侧竖栏。

- `href`：点击进入的地址；
- `copy`：复制按钮内容；
- `placeholder: true`：显示「待补充」；
- 抖音：修改文件顶部 `const DOUYIN_ID = '';`。

当前已填：微博、网易云音乐（Felix Vauclaire）、小红书、Bilibili、快手、TikTok、X、Instagram、Threads、Facebook、YouTube、Reddit、Spotify。

待补：抖音、Discord、WhatsApp、Snapchat、LinkedIn；网易云目前用姓名搜索链接，拿到主页 URL 后替换即可。

### 4.5 音乐

- 音频：`public/bgm/bgm.mp3`
- 曲目信息：`src/data/site.ts` 的 `tracks[0]`
- 当前：**Helena / My Chemical Romance / Three Cheers for Sweet Revenge**
- 封面：`public/images/music-cover.jpg`

### 4.6 字体 / 语言

- 默认字体：Chakra Petch（标题）/ Noto Sans SC（正文）/ JetBrains Mono（数据）。
- 霞鹜文楷：`public/fonts/lxgw-wenkai.css` + 97 个 woff2 子集，自托管。
- 切换入口：右上角调色盘 → FONT / 正文字体。
- 顶部菜单语言：右上角调色盘 → LANGUAGE / 顶部菜单。
- 语言只影响顶部菜单，不改正文。

### 4.7 字号

- 全站功能性文字最低 **13px**；
- 正文约 **17.6px**（`--font-scale: 1.10`）；
- 在 `src/styles/global.css` 末尾调整：

```css
:root { --font-scale: 1.10; }
```

---

## 5. 部署

### 静态站点

```powershell
npm run build
```

上传 `dist/` 到任意静态托管即可；若要启用真实互动，继续绑定 Functions + D1。

### Cloudflare Pages

1. 连接 GitHub 仓库；
2. Build command：`npm run build`；
3. Output directory：`dist`；
4. 创建 D1 数据库 `felix-site`，执行 `schema.sql`；
5. Pages → Settings → Functions → D1 bindings：变量名 `DB`；
6. 添加环境变量 `ADMIN_TOKEN`；
7. 重新部署。

详细命令见 [BACKEND.md](BACKEND.md)。

---

## 6. 已知待补

- [ ] 抖音号：`src/data/site.ts` 顶部 `DOUYIN_ID` 仍为空，矩阵/竖栏标记「待补充」。
- [ ] WhatsApp / Discord / Snapchat / LinkedIn：保留图标与入口，等待账号。
- [ ] 网易云音乐：目前为姓名搜索链接，可换成个人主页 URL。
- [ ] 友链后台目前只有 API，没有可视化审核页面；可用 README 中的 curl 或后续加 Admin 页面。
- [ ] Cloudflare 侧建议继续加 Turnstile 与 Rate Limiting，防止机器人刷留言。

---

## 7. 版权

- 页面代码：可自由修改用于个人站点。
- 明日方舟插画、角色立绘、Q 版小人：版权归鹰角网络 / 明日方舟及原画作者，仅作个人非商业展示。
- 音乐：My Chemical Romance《Helena》，专辑封面由站主提供；公开部署前请确认播放与展示授权。
- 霞鹜文楷：SIL Open Font License 1.1，见 `public/fonts/OFL.txt`。
