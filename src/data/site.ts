// ============================================================
//  站点总配置 —— 改这里就能改全站
//  图片均可替换，路径对应 public/images/ 下的文件
// ============================================================

export const meta = {
  name: 'Felix Vauclaire',
  shortName: 'Felix',
  alias: 'FELIX-0708',
  tagline: 'things are better if i stay',
  description:
    'Felix Vauclaire 的个人主页：以明日方舟为视觉主题，记录数据、代码、影像与缓慢生长的日常。',
  location: 'Shihezi, CN',
  status: 'GAP YEAR',
  role: 'DATA / DESIGN / CODE',
  organization: 'RHODES ISLAND · PERSONAL ARCHIVE',
  sys: 'BABEL OS v2.6',
  since: '2026-07-08',
  github: 'https://github.com/Felix-zzher',
  email: 'chichizhong0708@gmail.com',
  wechat: 'Z-Fvikme_H0708',
  bilibili: 'https://b23.tv/7jBol2Z',
  rss: '/rss.xml',
  avatar: '/images/avatar.png',
  ogImage: '/images/og-cover.jpg',
};

// ============================================================
//  图片资源（可自由替换；角色图建议保留透明背景 PNG）
// ============================================================
export const assets = {
  avatar: meta.avatar,
  ogImage: meta.ogImage,

  // 首屏
  heroBackdrop: '/images/huaban-3554867093.webp',
  heroPanelTop: '/images/huaban-4542564684.webp',
  heroPanelBottom: '/images/huaban-6900755558.webp',
  heroCharacter: '/images/amiya_guard.png',
  heroCharacterAlt: '/images/w_stand.png',
  heroTheresa: '/images/theresa.png',

  // 侧栏 / 页面
  profileCover: '/images/huaban-6919208305.webp',
  profileCoverAlt: '/images/huaban-6190571779.webp',
  wallpaper: '/images/huaban-6900755558.webp',
  greetingArt: '/images/huaban-5295357271.webp',
  aboutBanner: '/images/huaban-7034902604.webp',
  aboutPortrait: '/images/theresa.png',
  musicCover: '/images/music-cover.jpg',
  friendApplyArt: '/images/huaban-6195478986.webp',
};

// ============================================================
//  导航（与参考站结构一致：一级 + 下拉）
// ============================================================
export type NavChild = { label: string; href: string; en?: string; icon?: string };
export type NavItem = {
  label: string;
  en: string;
  href?: string;
  icon: string;
  activePaths?: string[];
  children?: NavChild[];
};

export const nav: NavItem[] = [
  { label: '主页', en: 'HOME', href: '/', icon: 'home', activePaths: ['/'] },
  {
    label: '金属光年',
    en: 'METAL YEARS',
    icon: 'article',
    activePaths: ['/posts', '/archive', '/categories', '/tags'],
    children: [
      { label: '全部记录', en: 'ALL ENTRIES', href: '/posts/', icon: 'grid' },
      { label: '归档', en: 'TIMELINE', href: '/archive/', icon: 'archive' },
      { label: '分类', en: 'CATEGORIES', href: '/categories/', icon: 'folder' },
      { label: '标签', en: 'TAGS', href: '/tags/', icon: 'tag' },
    ],
  },
  { label: '统计', en: 'STATS', href: '/analytics/', icon: 'chart', activePaths: ['/analytics'] },
  { label: '友链', en: 'LINKS', href: '/friends/', icon: 'friends', activePaths: ['/friends'] },
  { label: '咖啡厅', en: 'CAFÉ', href: '/chat/', icon: 'chat', activePaths: ['/chat'] },
  { label: '朋友圈', en: 'MOMENTS', href: '/moments/', icon: 'rss', activePaths: ['/moments'] },
  {
    label: '我的',
    en: 'MINE',
    icon: 'user',
    activePaths: ['/projects', '/gallery', '/anime', '/bangumi', '/tools', '/sponsor'],
    children: [
      { label: '项目', en: 'PROJECTS', href: '/projects/', icon: 'code' },
      { label: '相册', en: 'GALLERY', href: '/gallery/', icon: 'album' },
      { label: '追番', en: 'ANIME', href: '/anime/', icon: 'film' },
      { label: '番剧', en: 'BANGUMI', href: '/bangumi/', icon: 'book' },
      { label: '工具', en: 'TOOLS', href: '/tools/', icon: 'tools' },
      { label: '赞助', en: 'SPONSOR', href: '/sponsor/', icon: 'heart' },
    ],
  },
  {
    label: '关于',
    en: 'ABOUT',
    icon: 'info',
    activePaths: ['/about', '/guestbook', '/changelog', '/lottie'],
    children: [
      { label: '关于我', en: 'PROFILE', href: '/about/', icon: 'user' },
      { label: '留言板', en: 'GUESTBOOK', href: '/guestbook/', icon: 'chat' },
      { label: '更新日志', en: 'CHANGELOG', href: '/changelog/', icon: 'clock' },
      { label: 'Lottie', en: 'MOTION', href: '/lottie/', icon: 'spark' },
    ],
  },
];

// ============================================================
//  社交
// ============================================================
export type Social = {
  id: string;
  label: string;
  icon: string;
  href?: string;
  copy?: string;
  color: string;
};

export const socials: Social[] = [
  { id: 'github', label: 'GitHub', icon: 'github', href: meta.github, color: '#ece9df' },
  { id: 'bilibili', label: 'Bilibili', icon: 'bilibili', href: meta.bilibili, color: '#6fc3d9' },
  { id: 'mail', label: 'Email', icon: 'mail', href: `mailto:${meta.email}`, color: '#f5c451' },
  { id: 'wechat', label: 'WeChat', icon: 'wechat', copy: meta.wechat, color: '#7bd6a4' },
  { id: 'rss', label: 'RSS', icon: 'rss', href: meta.rss, color: '#e4573f' },
];

// ============================================================
//  全媒体矩阵（友链页 / 个人社交）
//  - href：点击图标或卡片进入
//  - copy：点击“复制”按钮保存 ID / 昵称
//  - 抖音号还没定，改 DOUYIN_ID 一处即可
// ============================================================
const DOUYIN_ID = ''; // TODO: 例如 '@felixvauclaire'

export type SocialMatrixItem = {
  id: string;
  label: string;
  icon: string;
  handle: string;
  href: string;
  copy?: string;
  color: string;
  placeholder?: boolean;
};

export const socialMatrix: SocialMatrixItem[] = [
  { id: 'weibo', label: '微博', icon: 'weibo', handle: '7035189835', href: 'https://weibo.com/u/7035189835', copy: '7035189835', color: '#E6162D' },
  { id: 'netease', label: '网易云音乐', icon: 'netease', handle: 'Felix Vauclaire', href: 'https://music.163.com/#/search/m/?s=Felix%20Vauclaire&type=1', copy: 'Felix Vauclaire', color: '#D43C33' },
  { id: 'xiaohongshu', label: '小红书', icon: 'xiaohongshu', handle: '5432325433', href: 'https://www.xiaohongshu.com/user/profile/5432325433', copy: '5432325433', color: '#FF2442' },
  { id: 'bilibili', label: 'Bilibili', icon: 'bilibili', handle: 'b23.tv/7jBol2Z', href: 'https://b23.tv/7jBol2Z', copy: 'b23.tv/7jBol2Z', color: '#00A1D6' },
  { id: 'douyin', label: '抖音', icon: 'douyin', handle: DOUYIN_ID || '待补充', href: DOUYIN_ID ? `https://www.douyin.com/search/${encodeURIComponent(DOUYIN_ID)}` : 'https://www.douyin.com/', copy: DOUYIN_ID, color: '#FE2C55', placeholder: !DOUYIN_ID },
  { id: 'kuaishou', label: '快手', icon: 'kuaishou', handle: '4441011174', href: 'https://www.kuaishou.com/search/video?searchKey=4441011174', copy: '4441011174', color: '#FF4906' },
  { id: 'tiktok', label: 'TikTok', icon: 'tiktok', handle: '@felixvauclaire', href: 'https://www.tiktok.com/@felixvauclaire', copy: '@felixvauclaire', color: '#ffffff' },
  { id: 'x', label: 'X / Twitter', icon: 'x-twitter', handle: '@zhngnmxi1', href: 'https://x.com/zhngnmxi1', copy: '@zhngnmxi1', color: '#ffffff' },
  { id: 'instagram', label: 'Instagram', icon: 'instagram', handle: '@zfvikmezh', href: 'https://www.instagram.com/zfvikmezh', copy: '@zfvikmezh', color: '#FF0069' },
  { id: 'threads', label: 'Threads', icon: 'threads', handle: '@zfvikmezh', href: 'https://www.threads.com/@zfvikmezh', copy: '@zfvikmezh', color: '#ffffff' },
  { id: 'facebook', label: 'Facebook', icon: 'facebook', handle: 'Felix Vauclaire', href: 'https://www.facebook.com/profile.php?id=100083220304020', copy: 'Felix Vauclaire', color: '#0866FF' },
  { id: 'youtube', label: 'YouTube', icon: 'youtube', handle: '@felixvauclaire', href: 'https://www.youtube.com/@felixvauclaire', copy: '@felixvauclaire', color: '#FF0000' },
  { id: 'reddit', label: 'Reddit', icon: 'reddit', handle: 'u/zfvikmezh', href: 'https://www.reddit.com/u/zfvikmezh/s/z9xYjs8zM8', copy: 'u/zfvikmezh', color: '#FF4500' },
  { id: 'spotify', label: 'Spotify', icon: 'spotify', handle: 'Felix Vauclaire', href: 'https://open.spotify.com/user/31evkpkczw7o75hn7e7kwxq6kvkm?si=RNZ_QeFBSGWcMI3PrFdf6w&utm_source=copy-link&sci=spotify%3Acard-config%3A1gOlDoLYcX5ULiSCF3zPFy', copy: 'Felix Vauclaire', color: '#1ED760' },
  { id: 'discord', label: 'Discord', icon: 'discord', handle: '待补充', href: 'https://discord.com/', color: '#5865F2', placeholder: true },
  { id: 'whatsapp', label: 'WhatsApp', icon: 'whatsapp', handle: '待补充', href: 'https://wa.me/', color: '#25D366', placeholder: true },
  { id: 'snapchat', label: 'Snapchat', icon: 'snapchat', handle: '待补充', href: 'https://www.snapchat.com/', color: '#FFFC00', placeholder: true },
  { id: 'linkedin', label: 'LinkedIn', icon: 'linkedin', handle: '待补充', href: 'https://www.linkedin.com/', color: '#0A66C2', placeholder: true },
];

// ============================================================
//  分类
// ============================================================
export type Category = {
  name: string;
  en: string;
  color: string;
  description: string;
};

export const categories: Category[] = [
  { name: '随笔', en: 'ESSAY', color: '#f5c451', description: '关于生活、时间与自我系统的缓慢记录。' },
  { name: '技术', en: 'TECH', color: '#6fc3d9', description: '代码、数据、工具，以及把想法变成可运行之物。' },
  { name: '博客改造', en: 'BLOG DEV', color: '#9fb7ff', description: '这个站点的设计、交互与一次次重构。' },
  { name: '项目作品', en: 'PROJECT', color: '#ff9a5c', description: '从需求到落地的项目档案。' },
  { name: '明日方舟', en: 'ARKNIGHTS', color: '#e4573f', description: '关于泰拉、罗德岛与我喜欢的视觉语言。' },
  { name: '研究', en: 'RESEARCH', color: '#7bd6a4', description: '地理、旅游与数据之间的问题意识。' },
];

export function categoryMeta(name: string): Category {
  return (
    categories.find((item) => item.name === name) ?? {
      name,
      en: 'LOG',
      color: '#f5c451',
      description: '',
    }
  );
}

// ============================================================
//  友链
// ============================================================
export type Friend = {
  name: string;
  en: string;
  slogan: string;
  tags: string[];
  avatar: string;
  url: string;
  updated: string;
  visits: number;
  color: string;
};

export const friends: Friend[] = [
  {
    name: 'Felix',
    en: 'SELF',
    slogan: 'things are better if i stay',
    tags: ['blog', 'arknights'],
    avatar: '/images/avatar.png',
    url: '/',
    updated: '2026-11-22',
    visits: 143,
    color: '#f5c451',
  },
  {
    name: 'AIOVTE · 雪',
    en: 'AIOVTE',
    slogan: '雨潮会记录生命中的每一个瞬间。',
    tags: ['ai', 'tools'],
    avatar: '/images/q_dusk.png',
    url: '#',
    updated: '2026-11-19',
    visits: 1333,
    color: '#6fc3d9',
  },
  {
    name: 'Detached',
    en: 'DETACHED',
    slogan: '独立开发者的技术、工具与生活博客。',
    tags: ['dev', 'tools'],
    avatar: '/images/q_texas.png',
    url: '#',
    updated: '2026-11-08',
    visits: 756,
    color: '#9fb7ff',
  },
  {
    name: '夏夜流萤',
    en: 'FIREFLY',
    slogan: '飞雪之食自梦的长夜亮起，绽放在欣赏的明天。',
    tags: ['tech', 'essay'],
    avatar: '/images/q_mousse.png',
    url: '#',
    updated: '2026-07-26',
    visits: 725,
    color: '#7bd6a4',
  },
  {
    name: '墨鸢',
    en: 'INK KITE',
    slogan: '在代码与夜航之间，记录微小的光。',
    tags: ['dev', 'essay'],
    avatar: '/images/q_surtr.png',
    url: '#',
    updated: '2026-11-25',
    visits: 512,
    color: '#a88bff',
  },
  {
    name: '罗德岛人事部',
    en: 'RHODES',
    slogan: '欢迎回来，博士。',
    tags: ['arknights', 'game'],
    avatar: '/images/q_amiya.png',
    url: 'https://ak.hypergryph.com/',
    updated: '2026-10-30',
    visits: 999,
    color: '#e4573f',
  },
];

// ============================================================
//  朋友圈动态
// ============================================================
export type Moment = {
  source: 'self' | 'external';
  author: string;
  avatar: string;
  date: string;
  title: string;
  excerpt: string;
  tags: string[];
  link?: string;
  images?: string[];
};

export const moments: Moment[] = [
  {
    source: 'self',
    author: 'Felix',
    avatar: '/images/avatar.png',
    date: '2026-11-22',
    title: '新主页上线：把罗德岛搬进浏览器',
    excerpt:
      '重构了整套布局：三栏、归档、音乐、外观设置都保留，视觉换成更接近泰拉的工业感。首屏用阿米娅做视觉锚点，希望这次能久一点。',
    tags: ['blog', 'arknights', 'design'],
    images: ['/images/huaban-3554867093.webp', '/images/huaban-4542564684.webp'],
  },
  {
    source: 'external',
    author: 'AIOVTE · 雪',
    avatar: '/images/q_dusk.png',
    date: '2026-11-20',
    title: '慎用来历不明的协议端',
    excerpt:
      '随着几个区块后图标突然裸奔，一批又一批的协议端如雨后春笋般冒了出来。选择工具之前，先确认它把你带向哪里。',
    tags: ['essay', 'tools'],
    link: '#',
  },
  {
    source: 'external',
    author: 'Detached',
    avatar: '/images/q_texas.png',
    date: '2026-11-19',
    title: '互联聊天室更新',
    excerpt: '跨站互联聊天功能上线，支持昵称、头像与消息同步。',
    tags: ['blog', 'chat'],
    link: '#',
  },
  {
    source: 'self',
    author: 'Felix',
    avatar: '/images/avatar.png',
    date: '2026-11-17',
    title: '在石河子看见一场很慢的日落',
    excerpt:
      '从图书馆出来时天还是亮的，走到操场边就只剩下一条橙色的线。Gap year 的好处之一，是终于愿意为一场日落停下来二十分钟。',
    tags: ['life', 'photo'],
    images: ['/images/huaban-6900755558.webp'],
  },
  {
    source: 'external',
    author: '墨鸢',
    avatar: '/images/q_surtr.png',
    date: '2026-11-15',
    title: '夜航日志：把复杂留给系统',
    excerpt: '重新整理了设置、背景与卡片层级，希望阅读回到内容本身。',
    tags: ['design', 'journal'],
    link: '#',
  },
];

// ============================================================
//  项目
// ============================================================
export type Project = {
  code: string;
  title: string;
  en: string;
  category: string;
  description: string;
  cover: string;
  tags: string[];
  year: string;
  status: '已上线' | '迭代中' | '原型';
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    code: 'PRJ-01',
    title: 'Paper Analyzer',
    en: 'PAPER INTELLIGENCE',
    category: 'Research Tool',
    description:
      '使用 DeepSeek API 自动提取论文的研究问题、方法、数据与结论，输出结构化阅读卡片，减少在 PDF 之间反复翻找的时间。',
    cover: '/images/huaban-7034902604.webp',
    tags: ['Python', 'LLM', 'Streamlit'],
    year: '2026',
    status: '迭代中',
    link: '#',
    repo: '#',
  },
  {
    code: 'PRJ-02',
    title: 'Minimal Agent',
    en: 'REACT LOOP',
    category: 'Agent System',
    description:
      '从零实现的 ReAct 循环与工具调用 Demo：规划、执行、观察、修正，让一个最小可用的 Agent 真正跑起来。',
    cover: '/images/huaban-6190571779.webp',
    tags: ['TypeScript', 'Agent', 'Tool Use'],
    year: '2026',
    status: '原型',
    link: '#',
    repo: '#',
  },
  {
    code: 'PRJ-03',
    title: 'Yangtze Flow',
    en: 'DELTA RESEARCH',
    category: 'Data Research',
    description:
      '长三角一体化对旅游要素流动的量化分析，从客源、交通、目的地三个维度观察政策如何重塑空间关系。',
    cover: '/images/huaban-5960894356.webp',
    tags: ['GeoAI', 'Pandas', 'GIS'],
    year: '2026',
    status: '已上线',
    link: '#',
  },
  {
    code: 'PRJ-04',
    title: 'Expo Signal',
    en: 'STRATEGY DASHBOARD',
    category: 'Strategy',
    description:
      '博览会市场细分与招商策略分析系统，把零散的市场信息整理成可讨论的结构，而不是一张漂亮的图。',
    cover: '/images/huaban-6060920495.webp',
    tags: ['Data Viz', 'Strategy', 'SQL'],
    year: '2025',
    status: '已上线',
    link: '#',
  },
];

// ============================================================
//  相册
// ============================================================
export type GalleryItem = {
  src: string;
  title: string;
  en: string;
  group: 'scene' | 'operator' | 'chibi';
  ratio: 'wide' | 'square' | 'tall';
  alt: string;
};

export const gallery: GalleryItem[] = [
  { src: '/images/huaban-2415524145.jpg', title: '荒原回声', en: 'WASTELAND ECHO', group: 'scene', ratio: 'wide', alt: '荒地战士的远景插画' },
  { src: '/images/huaban-3264668672.webp', title: '夜行小队', en: 'NIGHT SQUAD', group: 'scene', ratio: 'wide', alt: '夜间行动的小队插画' },
  { src: '/images/huaban-3435788130.webp', title: '灰烬之后', en: 'AFTER ASH', group: 'scene', ratio: 'wide', alt: '灰暗色调的战士插画' },
  { src: '/images/huaban-3554867093.webp', title: '走廊交火', en: 'CORRIDOR', group: 'scene', ratio: 'wide', alt: '走廊中的战斗场景' },
  { src: '/images/huaban-4542564684.webp', title: '林间小队', en: 'IN THE WOODS', group: 'scene', ratio: 'wide', alt: '林间的队伍插画' },
  { src: '/images/huaban-5295357271.webp', title: '赤色预警', en: 'RED SIGNAL', group: 'scene', ratio: 'wide', alt: '红色调战斗插画' },
  { src: '/images/huaban-5660208809.webp', title: '雪线以北', en: 'NORTH OF SNOW', group: 'scene', ratio: 'wide', alt: '雪原上的角色插画' },
  { src: '/images/huaban-5960894356.webp', title: '静默观测', en: 'SILENT WATCH', group: 'scene', ratio: 'wide', alt: '静默站立的角色插画' },
  { src: '/images/huaban-6060920495.webp', title: '余烬行军', en: 'EMBER MARCH', group: 'scene', ratio: 'wide', alt: '橙色调的行军插画' },
  { src: '/images/huaban-6182570341.webp', title: '人群之中', en: 'AMONG THEM', group: 'scene', ratio: 'wide', alt: '人群中的角色插画' },
  { src: '/images/huaban-6190571779.webp', title: '红与黑', en: 'RED & BLACK', group: 'scene', ratio: 'wide', alt: '红黑配色的角色插画' },
  { src: '/images/huaban-6900755558.webp', title: '长夜将至', en: 'LONG NIGHT', group: 'scene', ratio: 'wide', alt: '夜色中的战斗场景' },
  { src: '/images/huaban-6919208305.webp', title: '银发旅人', en: 'SILVER WANDERER', group: 'scene', ratio: 'wide', alt: '银发角色插画' },
  { src: '/images/huaban-7022340818.webp', title: '深海来信', en: 'DEEP SEA', group: 'scene', ratio: 'wide', alt: '深海色调的插画' },
  { src: '/images/huaban-7034902604.webp', title: '并肩', en: 'SIDE BY SIDE', group: 'scene', ratio: 'wide', alt: '并肩站立的角色群像' },
  { src: '/images/huaban-7032958412.webp', title: '罗德岛制服', en: 'UNIFORM', group: 'operator', ratio: 'tall', alt: '穿着罗德岛制服的女性角色全身立绘' },
  { src: '/images/amiya_guard.png', title: '阿米娅 · 近卫', en: 'AMIYA / GUARD', group: 'operator', ratio: 'tall', alt: '阿米娅近卫形态立绘' },
  { src: '/images/w_stand.png', title: 'W · 站立', en: 'W / STAND', group: 'operator', ratio: 'tall', alt: 'W 的全身立绘' },
  { src: '/images/theresa.png', title: '特蕾西娅', en: 'THERESA', group: 'operator', ratio: 'tall', alt: '特蕾西娅的白色长裙立绘' },
  { src: '/images/huaban-6602134933.webp', title: '佣兵', en: 'MERCENARY', group: 'operator', ratio: 'tall', alt: '银发佣兵角色立绘' },
  { src: '/images/huaban-3185293331.webp', title: '蓝调', en: 'BLUE NOTE', group: 'operator', ratio: 'tall', alt: '蓝色调的女性角色立绘' },
  { src: '/images/q_amiya.png', title: 'Q · 阿米娅', en: 'Q AMIYA', group: 'chibi', ratio: 'square', alt: '阿米娅 Q 版立绘' },
  { src: '/images/q_dusk.png', title: 'Q · 夕', en: 'Q DUSK', group: 'chibi', ratio: 'square', alt: '夕的 Q 版立绘' },
  { src: '/images/q_mostima.png', title: 'Q · 莫斯提马', en: 'Q MOSTIMA', group: 'chibi', ratio: 'square', alt: '莫斯提马的 Q 版立绘' },
  { src: '/images/q_mousse.png', title: 'Q · 慕斯', en: 'Q MOUSSE', group: 'chibi', ratio: 'square', alt: '慕斯的 Q 版立绘' },
  { src: '/images/q_surtr.png', title: 'Q · 史尔特尔', en: 'Q SURTR', group: 'chibi', ratio: 'square', alt: '史尔特尔的 Q 版立绘' },
  { src: '/images/q_texas.png', title: 'Q · 德克萨斯', en: 'Q TEXAS', group: 'chibi', ratio: 'square', alt: '德克萨斯的 Q 版立绘' },
];

export const chibis = ['/images/q_amiya.png', '/images/q_dusk.png', '/images/q_mostima.png', '/images/q_mousse.png', '/images/q_surtr.png', '/images/q_texas.png'];

// ============================================================
//  音乐（只有一首，替换 public/bgm/bgm.mp3 即可）
// ============================================================
export type Track = {
  title: string;
  artist: string;
  cover: string;
  src: string;
  album: string;
  duration?: string;
};

export const tracks: Track[] = [
  {
    title: 'Helena',
    artist: 'My Chemical Romance',
    cover: assets.musicCover,
    src: '/bgm/bgm.mp3',
    album: 'Three Cheers for Sweet Revenge',
    duration: '03:24',
  },
];

// ============================================================
//  今日一言（按日期轮换）
// ============================================================
export const quotes: { text: string; author: string }[] = [
  { text: '慢一点，也是在向前走。', author: 'Felix' },
  { text: '千里之行，始于足下。', author: '《道德经》' },
  { text: '知人者智，自知者明。', author: '《道德经》' },
  { text: '慎终如始，则无败事。', author: '《道德经》' },
  { text: '学而不思则罔，思而不学则殆。', author: '《论语》' },
  { text: '知者不惑，仁者不忧，勇者不惧。', author: '《论语》' },
  { text: '不积跬步，无以至千里。', author: '《荀子 · 劝学》' },
  { text: '纸上得来终觉浅，绝知此事要躬行。', author: '陆游' },
  { text: '路漫漫其修远兮，吾将上下而求索。', author: '屈原' },
  { text: 'Things are better if I stay.', author: 'Felix' },
  { text: '我们终将抵达，哪怕道路漫长。', author: '罗德岛日志' },
];

// ============================================================
//  站点统计（首页展示用；文章/标签数会自动覆盖）
// ============================================================
export const siteStats = {
  visitors: 1286,
  views: 14315,
  comments: 86,
  words: 18420,
  uptimeSince: '2026-07-08',
  lastActive: '2026-11-22',
};

// ============================================================
//  关于页时间线
// ============================================================
export type TimelineItem = {
  year: string;
  title: string;
  description: string;
  tag: string;
};

export const timeline: TimelineItem[] = [
  {
    year: '2026',
    title: 'Gap Year · 重新定义进度条',
    description:
      '离开课表与截止日期，开始自己定义目标、反馈和“做完”。把阅读、写作、项目与生活都当成可以迭代的系统。',
    tag: 'NOW',
  },
  {
    year: '2025',
    title: '数据与地理的交叉口',
    description:
      '在长三角旅游要素流动、博览会策略与空间数据之间来回，逐渐确认自己想用数据回答真实的问题。',
    tag: 'RESEARCH',
  },
  {
    year: '2024',
    title: '第一次把网站放到互联网上',
    description:
      '从静态 HTML 到 Astro，踩过部署、域名、图片优化和深夜 CSS 的坑。博客成为长期维护的副业。',
    tag: 'BUILD',
  },
  {
    year: '2023',
    title: '遇见明日方舟',
    description:
      '喜欢它的工业设计、留白、字体与克制的叙事。后来这些审美偏好慢慢进入了我的网页与排版。',
    tag: 'ARKNIGHTS',
  },
];

// ============================================================
//  技能 / 工具
// ============================================================
export const skills = [
  { name: 'Python / Pandas', level: 86, group: 'DATA' },
  { name: 'TypeScript / Astro', level: 78, group: 'WEB' },
  { name: 'SQL / Data Viz', level: 74, group: 'DATA' },
  { name: 'Figma / Visual', level: 68, group: 'DESIGN' },
  { name: 'LLM / Agent', level: 72, group: 'AI' },
  { name: 'Writing / Research', level: 80, group: 'THINK' },
];

export const stack = [
  'Astro', 'TypeScript', 'Tailwind CSS', 'Python', 'Pandas', 'SQL', 'Figma', 'DeepSeek',
  'Obsidian', 'Git', 'Vercel', 'Cloudflare',
];

// ============================================================
//  工具页
// ============================================================
export const tools = [
  { name: '随机干员', en: 'RANDOM OPERATOR', desc: '从罗德岛干员里随机抽一位，决定今天的学习搭档。', icon: 'spark', href: '#random-operator', status: '可用' },
  { name: '字数统计', en: 'WORD COUNTER', desc: '统计中英文字符与预计阅读时间，写长文时很好用。', icon: 'article', href: '#word-counter', status: '可用' },
  { name: '配色板', en: 'PALETTE', desc: '本网站使用的泰拉工业色板，附带 CSS 变量。', icon: 'palette', href: '#palette', status: '可用' },
  { name: 'RSS 订阅', en: 'RSS FEED', desc: '用阅读器订阅这个站点，不再错过新的长文。', icon: 'rss', href: '/rss.xml', status: '外链' },
  { name: '站点源码', en: 'SOURCE', desc: '完整源码与部署说明，欢迎参考与交换链接。', icon: 'github', href: meta.github, status: '外链' },
  { name: '留言板', en: 'GUESTBOOK', desc: '想说的话、想交换的链接，都可以留在这里。', icon: 'chat', href: '/guestbook/', status: '页面' },
];

// ============================================================
//  尚未完成的档案页（anime / bangumi / bills / sponsor / lottie）
// ============================================================
export type PlaceholderPage = {
  slug: string;
  title: string;
  en: string;
  eyebrow: string;
  description: string;
  icon: string;
  progress: number;
  notes: string[];
};

export const placeholderPages: PlaceholderPage[] = [
  {
    slug: 'anime',
    title: '追番记录',
    en: 'ANIME LOG',
    eyebrow: 'MEDIA / WATCHLIST',
    description: '把看过的动画、想看的清单和几句短评整理成一份可持续更新的档案。',
    icon: 'film',
    progress: 35,
    notes: ['年度观看清单', '短评与评分', '和友邻的同步'],
  },
  {
    slug: 'bangumi',
    title: '番剧档案',
    en: 'BANGUMI',
    eyebrow: 'MEDIA / ARCHIVE',
    description: '更完整的番剧资料库，包含制作信息、观看进度与截图收藏。',
    icon: 'book',
    progress: 20,
    notes: ['制作组索引', '观看进度', '截图与分镜'],
  },
  {
    slug: 'bills',
    title: '账单与预算',
    en: 'BILLS',
    eyebrow: 'LIFE / FINANCE',
    description: '用数据观察钱去了哪里。这个页面会接入本地账单数据，做成可视化面板。',
    icon: 'receipt',
    progress: 15,
    notes: ['月度收支', '分类占比', '年度趋势'],
  },
  {
    slug: 'sponsor',
    title: '赞助与支持',
    en: 'SPONSOR',
    eyebrow: 'SUPPORT / THANKS',
    description: '如果你觉得这里的内容有帮助，可以请我喝一杯咖啡。赞助不会解锁付费内容。',
    icon: 'heart',
    progress: 60,
    notes: ['赞助方式', '支出透明', '感谢名单'],
  },
  {
    slug: 'lottie',
    title: '动效实验室',
    en: 'LOTTIE LAB',
    eyebrow: 'MOTION / PLAYGROUND',
    description: '收集本站使用和实验中的 Lottie / CSS 动效，并记录它们的参数与性能取舍。',
    icon: 'spark',
    progress: 25,
    notes: ['加载动画', '交互动效', '性能对比'],
  },
];

// ============================================================
//  更新日志
// ============================================================
export type ChangelogItem = {
  version: string;
  date: string;
  title: string;
  items: string[];
  tag: string;
};

export const changelog: ChangelogItem[] = [
  {
    version: 'v1.0.0',
    date: '2026-11-22',
    title: '罗德岛档案 · 初始版本',
    tag: 'MAJOR',
    items: [
      '重构为 Astro 7 + Tailwind CSS 4，三栏布局对齐参考站。',
      '新增明日方舟主题首屏、角色立绘与工业 HUD 视觉。',
      '完成金属光年、归档、分类、标签、友链、朋友圈、咖啡厅、统计等页面。',
      '加入音乐播放器、搜索、主题切换、强调色、动效开关与粒子背景。',
    ],
  },
  {
    version: 'v0.9.0',
    date: '2026-11-10',
    title: '旧站结构整理',
    tag: 'REFACTOR',
    items: ['修复大量图片路径缺失导致的空白卡片。', '统一记录与页面数据来源。', '移动端导航与侧栏重排。'],
  },
  {
    version: 'v0.5.0',
    date: '2026-07-08',
    title: '第一版个人主页',
    tag: 'START',
    items: ['搭建首屏、项目卡片与金属光年。', '确定个人介绍与视觉方向。'],
  },
];
