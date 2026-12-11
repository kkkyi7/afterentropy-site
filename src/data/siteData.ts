export type WorkCategory = 'cinema' | 'packaging' | 'tools' | 'supply-chain' | 'creative';
export type WorkBadge = 'New' | 'Updated' | 'Live';

export interface WorkGalleryItem {
  label: string;
  image: string;
}

export interface WorkItem {
  id: string;
  title: string;
  subtitle: string;
  category: WorkCategory;
  categoryLabel: string;
  year: string;
  badge?: WorkBadge;
  featured?: boolean;
  image: string;
  lightImage?: string;
  video?: string;
  gallery?: WorkGalleryItem[];
  metrics: string[];
  tags: string[];
  summary: string;
  actionLabel?: string;
  actionHref?: string;
  external?: boolean;
}

export interface PackagingColor {
  name: string;
  hex: string;
}

export interface PackagingBrand {
  id: string;
  brand: string;
  era: string;
  title: string;
  styleTag: string;
  palette: PackagingColor[];
  structure: string;
  dimensions: string;
  image: string;
  secondaryImage?: string;
  flavors: string[];
  summary: string;
}

export interface RecentDrop {
  id: string;
  workId: string;
  date: string;
  title: string;
  tagline: string;
  badge: WorkBadge;
  category: WorkCategory;
  href: string;
}

export interface SidebarNavItem {
  id: string;
  label: string;
  href: string;
  badge?: WorkBadge;
  workId?: string;
}

export interface SidebarSection {
  title: string;
  items: SidebarNavItem[];
}

export const METRICS = [
  { value: '16 项', label: '跨域精选作品与工程交付', note: 'AI 影视 · 国潮包装 · 桌面与 Web 工具 · 脱敏工业供应链' },
  { value: '4 套', label: '老字号全案包装与工程刀版', note: '稻香村 · 五芳斋 · 沈大成 · 大白兔（无磁免胶结构 + 四口味矩阵）' },
  { value: '0.80 CU', label: '单卡 L4 商用级 3D + AI 出片', note: 'Blender 4.5 预演/光追 + 满血 20 步 MiniMax H3 33B 立体声' },
  { value: '15+', label: '跨行业 APS / MRP 建模场景', note: '精密电子 · 新能源 · 快消 · 流程制造（全脱敏沉淀）' },
];

export const CATEGORY_FILTERS: { id: 'all' | WorkCategory; label: string }[] = [
  { id: 'all', label: '全部作品' },
  { id: 'packaging', label: '包装设计' },
  { id: 'cinema', label: 'AI 影视' },
  { id: 'tools', label: '交互与工程工具' },
  { id: 'creative', label: 'IP 与自媒体' },
  { id: 'supply-chain', label: '工业方法论' },
];

export const PACKAGING_SERIES: PackagingBrand[] = [
  {
    id: 'daoxiangcun',
    brand: '稻香村',
    era: '1773 · 苏州',
    title: '朱砂御膳双门礼匣',
    styleTag: '新中式漆器珐琅',
    palette: [
      { name: '宫墙朱砂', hex: '#A62C2B' },
      { name: '杏仁宣白', hex: '#F7F1E3' },
      { name: '珐琅黛青', hex: '#234B6E' },
      { name: '泥金', hex: '#D8A84E' },
    ],
    structure: '「朱门百宝」无磁双开门手提茶点匣 + 如意云头环保纸扣 + 2×2 博古架内屉',
    dimensions: '212×154×96 mm（含拱桥提手总高 198 mm）',
    image: '/images/pkg-daoxiangcun.webp',
    secondaryImage: '/images/pkg-daoxiangcun-open.webp',
    flavors: ['经典枣花酥', '椒盐牛舌饼', '酸甜山楂锅盔', '清甜抹茶酥'],
    summary:
      '宫墙朱砂配对称拱形植物纤维素花窗，以如意云头纯纸扣替代磁铁；双门展开即成桌面 2×2 博古茶点陈列架，同步交付可打样 SVG 工程刀版与 5 款同源文创。',
  },
  {
    id: 'wufangzhai',
    brand: '五芳斋',
    era: '1921 · 嘉兴',
    title: '箬叶几何折棱提笼',
    styleTag: '东方几何原生态民艺',
    palette: [
      { name: '箬叶深绿', hex: '#2C5E3B' },
      { name: '竹纤牛皮', hex: '#E8DEC8' },
      { name: '蛋黄暖橘', hex: '#D97724' },
      { name: '赤豆绛红', hex: '#A44242' },
    ],
    structure: '「箬影折棱」免胶锁底一体提笼 + 对角 X 型风车内托 + 4 枚等腰直角三角柱粽盒',
    dimensions: '208×208×136 mm（4 盒密铺空间利用率 92%+）',
    image: '/images/pkg-wufangzhai.webp',
    flavors: ['经典鲜肉粽', '蛋黄鲜肉粽', '细沙甜豆粽', '栗子八宝粽'],
    summary:
      '原浆竹纤牛皮纸叠加箬叶编织几何纹，正面菱形可降解视窗透见内盒撞色；4 枚等腰直角三角柱单盒在方笼内形成 92%+ 高效密铺结构，零胶水自动锁底。',
  },
  {
    id: 'shendacheng',
    brand: '沈大成',
    era: '1875 · 上海',
    title: '江南新青绿圆窗提梁',
    styleTag: '宋韵新青绿极简东方',
    palette: [
      { name: '艾草青绿', hex: '#4A7C59' },
      { name: '糯米温白', hex: '#F6F2E9' },
      { name: '豆沙胭脂', hex: '#B85A56' },
      { name: '桂花琥珀', hex: '#C99746' },
    ],
    structure: '「江南提梁月洞鲜糕匣」双层青绿 T 翼穿槽免胶提梁 + Ø76 mm 月洞视窗 + 侧抽四格内屉',
    dimensions: '216×112×108 mm（含拱形提梁总高 168 mm）',
    image: '/images/pkg-shendacheng.webp',
    flavors: ['蛋黄肉松青团', '豆沙条头糕', '芝麻双酿团', '桂花松糕'],
    summary:
      '把江南园林月洞窗与宋韵艾草青绿转译为鲜糕手信结构：T 翼穿槽免胶承重提梁、侧抽防压四格内屉，兼顾节庆伴手礼仪式感与单盒轻享体验。',
  },
  {
    id: 'dabaitu',
    brand: '大白兔',
    era: '1959 · 上海',
    title: '摩登波普兔耳提篮',
    styleTag: '摩登波普复古奶霜',
    palette: [
      { name: '克莱因蓝', hex: '#1446A0' },
      { name: '复古朱红', hex: '#DC362E' },
      { name: '宇治抹茶', hex: '#3D8B58' },
      { name: '焦糖摩卡', hex: '#7B4B32' },
    ],
    structure: '「立体兔耳」单张卡纸一体模切提篮 + 护手互锁折舌 + 跃动白兔剪影视窗 + 四翼锁底',
    dimensions: '224×148×92 mm（立起立体兔耳总高 258 mm）',
    image: '/images/pkg-dabaitu.webp',
    flavors: ['经典原味奶糖', '清香抹茶', '甜蜜红豆', '醇厚咖啡'],
    summary:
      '单张卡纸一体模切出挺立双兔耳提手与自动锁底，正面跃动大白兔镂空纤维素窗透见四色波普斜条纹立盒，免塑料袋即拎即走。',
  },
];

export const WORKS: WorkItem[] = [
  {
    id: 'guochao-packaging',
    title: '新国潮老字号全案包装设计系列（四部曲）',
    subtitle: '稻香村 · 五芳斋 · 沈大成 · 大白兔 — 视觉重构、无磁免胶纸结构与矢量工程刀版',
    category: 'packaging',
    categoryLabel: '包装设计',
    year: '2026.12',
    badge: 'New',
    featured: true,
    image: '/images/pkg-daoxiangcun.webp',
    gallery: [
      { label: '稻香村 · 朱砂御膳双门礼匣', image: '/images/pkg-daoxiangcun.webp' },
      { label: '稻香村 · 双开博古架结构对照', image: '/images/pkg-daoxiangcun-open.webp' },
      { label: '五芳斋 · 箬叶几何提笼与三角粽盒', image: '/images/pkg-wufangzhai.webp' },
      { label: '沈大成 · 江南新青绿圆窗提梁', image: '/images/pkg-shendacheng.webp' },
      { label: '大白兔 · 摩登波普兔耳提篮', image: '/images/pkg-dabaitu.webp' },
    ],
    metrics: ['4 大中华老字号', '无磁免胶环保纸扣', 'SVG 工程刀版'],
    tags: ['包装结构', '工程刀版', '新国潮', '四口味矩阵', '文创延展'],
    summary:
      '涵盖稻香村「朱砂御膳双门礼匣」、五芳斋「箬叶几何提笼」、沈大成「江南新青绿圆窗提梁」与大白兔「摩登波普兔耳提篮」四套完整视觉与结构全案，均配毫米级矢量工程刀版、无磁环保纸扣与四口味单品矩阵。',
    actionLabel: '浏览四部曲交互展柜',
    actionHref: '/#packaging-series',
  },
  {
    id: 'kungfupunk-cinema',
    title: '《功夫朋克》反形式主义 AI 电影预演',
    subtitle: 'Blender 3D 白模动作预演 × 暴雨黄铜机关世界观 × Colab L4 MiniMax H3 管线',
    category: 'cinema',
    categoryLabel: 'AI 影视',
    year: '2026.12',
    badge: 'New',
    featured: true,
    image: '/images/kungfupunk-hero.webp',
    video: '/media/kungfupunk-clay.mp4',
    gallery: [
      { label: '巨构黄铜印匣 · 主视觉锚点', image: '/images/kungfupunk-hero.webp' },
      { label: 'Blender 白模预演 · 第 136 帧斩击爆破', image: '/images/kungfupunk-clay.webp' },
    ],
    metrics: ['8s · 24fps 白模预演', '16:9 宽银幕', 'MiniMax H3 Ref2VA'],
    tags: ['Blender Previs', '功夫朋克', 'Hero Frame', 'MiniMax H3', 'AI 电影'],
    summary:
      '以「去伪存真的凌厉破局」为精神母题的原创系列短片工程：先锁定暴雨古刹、巨型黄铜机关印匣与斗笠刀客的电影级主视觉锚点，再用 Blender 24fps 白模动作预演钉死镜头走位与斩击爆破节奏，为首集《救人先盖八个章》建立可控的 AI 成片骨架。',
    actionLabel: '播放 8s 白模预演',
    actionHref: '/media/kungfupunk-clay.mp4',
  },
  {
    id: 'livesub-translator',
    title: 'LiveSub · Windows 11 桌面实时悬浮字幕翻译器',
    subtitle: 'Win11 单应用抓音 + sherpa-onnx 本地 ASR + 上下文大模型翻译 + Win32 鼠标穿透悬浮条',
    category: 'tools',
    categoryLabel: '交互工具',
    year: '2026.12',
    badge: 'New',
    featured: true,
    image: '/images/leica-h3-tokyo.webp',
    metrics: ['单应用精准抓音', '本地 ASR + VAD', '.srt 实时导出'],
    tags: ['Windows 11', 'Process Loopback', 'sherpa-onnx', 'Parakeet-TDT', 'Silero VAD'],
    summary:
      '面向外语公开课、海外播客与技术会议的桌面原生实时字幕工具：基于 Win11 Process Loopback 单应用抓音与 WASAPI Loopback 全局采集，本地运行 sherpa-onnx（NVIDIA Parakeet-TDT 0.6B v3 / SenseVoice-Small）+ Silero VAD 端点检测，串联 Gemini Live / DeepSeek / OpenAI 上下文翻译，并通过 Win32 鼠标穿透透明悬浮条置顶呈现、一键导出 .srt 字幕。',
  },
  {
    id: 'agent-workbench',
    title: '自用多角色 Agent 协作工作台',
    subtitle: '总管统筹 · 审查官复核 · 核查员 · 数据工程师 · 文案 · 点子手多岗协同与验收闭环',
    category: 'tools',
    categoryLabel: '交互工具',
    year: '2026.12',
    badge: 'New',
    featured: true,
    image: '/images/agent-workbench-dark.webp',
    lightImage: '/images/agent-workbench-light.webp',
    gallery: [
      { label: '多岗协作话题页 · 深色主题', image: '/images/agent-workbench-dark.webp' },
      { label: '多岗协作话题页 · 浅色主题', image: '/images/agent-workbench-light.webp' },
    ],
    metrics: ['6 大专职岗位', '审查官多轮复核', '规矩沉淀 + 评测集'],
    tags: ['Multi-Agent', '交付验收闭环', '岗位规矩库', '评测集', 'Dark / Light'],
    summary:
      '把高频 AI 协作从单线程聊天升级为多岗协同工作台：总管统一派活调度，数据工程师、文案、点子手并行交付，审查官与核查员按「必须改 / 建议 / 没核实」强制复核；支持人工一键验收、将满意做法自动沉淀为岗位规矩，并配独立评测集持续回归验证。',
    actionLabel: '查看浅色界面对照',
    actionHref: '/images/agent-workbench-light.webp',
  },
  {
    id: 'yuwen-workshop-ip',
    title: '余温工坊 · 原创陶釉温泉 IP 世界观',
    subtitle: '《茶雾陶土镇》素陶生灵「咕嘟」与伴生汽球「啵啵」的 23 张三维视觉规范体系',
    category: 'creative',
    categoryLabel: 'IP 与自媒体',
    year: '2026.12',
    badge: 'New',
    featured: true,
    image: '/images/yuwen-world.webp',
    gallery: [
      { label: '茶雾陶土镇 · 世界观全景 KV', image: '/images/yuwen-world.webp' },
      { label: '主角「咕嘟」· 素陶潮玩定妆 KV', image: '/images/yuwen-gudu.webp' },
    ],
    metrics: ['23 张 3D 渲染 KV', '5 色物理材质圣经', '2.5 头身潮玩体系'],
    tags: ['原创 IP', '世界观圣经', '微缩潮玩', '陶釉材质', '分镜 KV'],
    summary:
      '围绕寒潮笼罩的瓷裂峡谷构建温感微缩世界：胸腔燃着活体炭光核的素陶生灵「咕嘟」携伴生汽球「啵啵」采集地热茶雾，借头顶气阀排散暖汽滋养苔藓与瓷花。完整交付 5 色材质与冷暖光照圣经、三视图、8 镜起承转合分镜及桌面按压夜灯盲盒衍生。',
    actionLabel: '查看主角「咕嘟」定妆',
    actionHref: '/images/yuwen-gudu.webp',
  },
  {
    id: 'director-radar-kit',
    title: 'AI 跨源选题雷达 & 帧级视频拉片工坊',
    subtitle: '纯 Python 3.12 零依赖海外一手信源雷达 × PySceneDetect / FFmpeg 导演级逐帧拉片',
    category: 'tools',
    categoryLabel: '交互工具',
    year: '2026.12',
    badge: 'Updated',
    image: '/images/s16-contact-sheet.webp',
    metrics: ['纯 Python 标准库', 'SPDX 协议分级', '帧级分镜故事板'],
    tags: ['Python 3.12', 'PySceneDetect', 'OpenCV', 'FFmpeg', '开源信源雷达'],
    summary:
      '内容调研与影像拆解双套件：选题雷达零第三方依赖每日扫描 GitHub Trending / Show HN / Product Hunt / HF Daily Papers 与海外技术播客，自动校验 SPDX 商用协议并生成交互式 HTML 看板；视频拉片工坊自动检测物理分镜切点、测算剪辑节奏并输出带时间戳的故事板大图与独立音轨。',
  },
  {
    id: 'leica-tokyo',
    title: '《雨夜东京》徕卡复古商业大片',
    subtitle: 'Blender 4.5 1080p 3D 渲染 × 满血 20 步 MiniMax H3 33B 原生立体声',
    category: 'cinema',
    categoryLabel: 'AI 影视',
    year: '2026.11',
    featured: true,
    image: '/images/leica-hero.webp',
    video: '/media/leica-directors-cut.mp4',
    metrics: ['16.5s · 1080p/24fps', '~0.80 CU', 'Colab L4 单卡'],
    tags: ['Blender 4.5', 'MiniMax H3 33B', 'Pika H3 Flex', 'ComfyUI'],
    summary:
      '用 3D 光追锁死黑漆露铜旁轴相机的工业细节与铭文，再通过 MiniMax H3 Ref2VA 将主体放进雨夜东京三镜头剧情，自带雨声、机械快门与钢琴立体声。含 LTX-2.3 / Wan 2.2 翻车同卡横评。',
    actionLabel: '阅读万字实测账单',
    actionHref: '/writing/colab-leica-cinema/',
  },
  {
    id: 's16-finals',
    title: '《S16：我和朋友的两场决赛》',
    subtitle: '37 镜 1080p 电竞青春纪实动画短片（全程代码化零剪映合成）',
    category: 'cinema',
    categoryLabel: 'AI 影视',
    year: '2026.11',
    image: '/images/s16-cover.webp',
    video: '/media/s16-finals.mp4',
    metrics: ['3 分 16 秒 · 37 镜', '2.34 CU 总算力', 'Whisper 37/37 质检'],
    tags: ['Blender Cycles', 'F5-TTS', 'MusicGen-Stereo', 'Real-ESRGAN', 'FFmpeg'],
    summary:
      '从 2024 到 2026 两场投屏酒店观赛的真实记忆。用 Blender 重建纯银蓝宝石召唤师杯与蓝色方基地水晶裂解，结合 F5-TTS 语音克隆、Whisper 逐句防吞字门禁与本地 FFmpeg 精确音画装配。',
    actionLabel: '查看 37 镜接触表',
    actionHref: '/images/s16-contact-sheet.webp',
  },
  {
    id: 'aps-replay',
    title: 'APS 有限产能排程交互式回放器',
    subtitle: '把黑盒排程算法拆解为「层 → 序 → 批 → 机 → 尾」五维可视推演',
    category: 'tools',
    categoryLabel: '交互工具',
    year: '2026.10',
    badge: 'Live',
    featured: true,
    image: '/images/leica-macro-topplate.webp',
    metrics: ['在线单步回放', '3 种策略对比', '交互猜机台'],
    tags: ['APS / MRP', '有限产能排程', '交互可视化', '脱敏通用版'],
    summary:
      '源自一线制造排程项目实战的脱敏通用示范版。支持单步回放急单插单、冻结区约束与换线时间权衡，直观展示每一道工序为什么选这台设备，而不是只看最终静态甘特图。',
    actionLabel: '立即在线体验',
    actionHref: '/demos/aps-replay/',
  },
  {
    id: 'pmo-offline',
    title: '离线 PMO 项目计划与甘特图工作台',
    subtitle: '一份项目数据、一处改处处改的纯前端零后端 PMO 工具',
    category: 'tools',
    categoryLabel: '交互工具',
    year: '2026.09',
    badge: 'Live',
    featured: true,
    image: '/images/leica-macro-craft.webp',
    metrics: ['打开即用 · 0 后端', 'Excel 双向读写', '风险规则库'],
    tags: ['React', 'TypeScript', 'TanStack Table', 'Zustand', 'SheetJS'],
    summary:
      '面向复杂交付项目的轻量级本地计划工具：支持 WBS 树形编辑、拖拽式甘特图排期、中国法定节假日工作日历推算、多场景对比与风险规则预警。已在 GitHub 开源并内置在线版。',
    actionLabel: '打开在线工作台',
    actionHref: '/demos/pmo-viewer/',
  },
  {
    id: 'aps-agent-methodology',
    title: '工业供应链 × AI 建模治理体系',
    subtitle: 'Schema 驱动建模 · 模板零漂移校验 · 本地优先脱敏智能体架构',
    category: 'supply-chain',
    categoryLabel: '工业方法论',
    year: '2026.06–11',
    image: '/images/leica-macro-lens.webp',
    metrics: ['15+ 制造场景沉淀', 'Fail-Closed 脱敏', '外键零误差闭环'],
    tags: ['APS', 'DDMRP', 'Python', 'Schema Guard', 'Multi-Agent'],
    summary:
      '针对制造企业多级替代 BOM、Y 型汇聚工艺、长周期物料预采冲销与跨工厂产能协同，建立 Schema 自动提取、template_guard 模板保真校验与 fail-closed 本地隐私网关（所有案例均严格脱敏）。',
    actionLabel: '阅读工程复盘',
    actionHref: '/writing/multi-agent-retrospective/',
  },
  {
    id: 'zenthy-series',
    title: 'Zenthy · 「叫不出名字的小东西」系列',
    subtitle: '白板/纸片手作科普短视频（001–009 连更）+ Q 版动态表情包套装',
    category: 'creative',
    categoryLabel: 'IP 与自媒体',
    year: '2026.09–11',
    image: '/images/zenthy-009.webp',
    video: '/media/zenthy-009.mp4',
    metrics: ['连续更新 9+ 期', '单条 4,499+ 播放', '16 枚动态 GIF'],
    tags: ['内容创作', '纸片手作动画', '词源考据', '表情包'],
    summary:
      '聚焦日常天天用却叫不出名字的小物件与身体冷知识（咖啡杯套、易拉罐拉环、弯吸管、下巴、舌头、眉毛、屁股），每期双来源考据，并同步打造「Q 版的我」16 枚动态表情包样品。',
    actionLabel: '预览动态表情包',
    actionHref: '/media/zenthy-stickers.mp4',
  },
  {
    id: 'taolizi-ip',
    title: '桃栗子（TAOLIZI）品牌视觉系统 & 动效片',
    subtitle: '从拟人化吉祥物规范、辅助图形到 Remotion 代码化 7 秒宣传片',
    category: 'creative',
    categoryLabel: 'IP 与自媒体',
    year: '2026.05',
    image: '/images/taolizi-brand.webp',
    video: '/media/taolizi-promo.mp4',
    metrics: ['完整品牌手册', 'Remotion 宣传片', '全链路交付'],
    tags: ['Brand System', 'Mascot Design', 'Remotion', 'AI Workflow'],
    summary:
      '探索「AI 辅助设计系统 + 前端代码化视频渲染」的轻量品牌交付闭环：覆盖角色规范、辅助图形、海报延展与 7 秒动态宣传片。',
  },
  {
    id: 'procurement-anomaly',
    title: '异常驱动式制造采购监控原型',
    subtitle: '11 张业务源表 → 30 项 KPI 引擎 → 规则 + 统计双层异常下钻',
    category: 'supply-chain',
    categoryLabel: '工业方法论',
    year: '2026.07',
    image: '/images/leica-h3-tokyo.webp',
    metrics: ['30 项采购 KPI', '双层异常检测', '根因下钻闭环'],
    tags: ['Python', 'Supply Chain', 'Anomaly Detection', 'KPI Engine'],
    summary:
      '基于完全模拟的 11 张制造采购数据表构建异常驱动式管理原型，自动识别交期漂移、价格异动与齐套风险，并串联供应商画像与处置建议闭环。',
  },
  {
    id: 'pal-companion',
    title: 'Pal Companion · 幻兽帕鲁二屏助手',
    subtitle: 'Next.js 本地真实知识库驱动的游戏检索助手（拒绝过时模型幻觉）',
    category: 'tools',
    categoryLabel: '交互工具',
    year: '2026.07',
    image: '/images/leica-pika-hd.webp',
    metrics: ['中英双语', '1.0 真实库检索', 'Next.js'],
    tags: ['Next.js', 'TypeScript', 'Local KB', 'Anti-Hallucination'],
    summary:
      '专为双屏游玩设计的轻量助手：所有配种、词条与道具查询强制命中本地校准后的 1.0 结构化知识库与工具链，彻底避免大模型用过时训练记忆胡说八道。',
  },
  {
    id: 'personal-finance-kg',
    title: 'Ontology-First 个人财经知识图谱',
    subtitle: '公司 / 产业链 / 事件三层本体建模与全息交互可视化原型',
    category: 'tools',
    categoryLabel: '交互工具',
    year: '2026.07',
    image: '/images/leica-h3-raindrop.webp',
    metrics: ['Ontology-First', '前后端 Docker 化', '事件传导图谱'],
    tags: ['Knowledge Graph', 'FastAPI', 'React', 'Docker'],
    summary:
      '把产业链上下游、公司实体与突发事件以显式本体关系组织起来，尝试用结构化图谱替代碎片化财经资讯刷屏。',
  },
];

export const RECENT_DROPS: RecentDrop[] = [
  {
    id: 'drop-packaging',
    workId: 'guochao-packaging',
    date: '2026.12',
    title: '新国潮老字号包装四部曲',
    tagline: '稻香村 · 五芳斋 · 沈大成 · 大白兔无磁免胶结构与矢量刀版全案',
    badge: 'New',
    category: 'packaging',
    href: '#packaging-series',
  },
  {
    id: 'drop-kungfupunk',
    workId: 'kungfupunk-cinema',
    date: '2026.12',
    title: '《功夫朋克》AI 电影白模预演',
    tagline: '巨构黄铜印匣主视觉 + Blender 24fps 8s 斩击动作预演',
    badge: 'New',
    category: 'cinema',
    href: '#work-kungfupunk-cinema',
  },
  {
    id: 'drop-livesub',
    workId: 'livesub-translator',
    date: '2026.12',
    title: 'LiveSub 桌面实时悬浮字幕',
    tagline: 'Win11 单应用抓音 + sherpa-onnx 本地 ASR + 鼠标穿透双语字幕',
    badge: 'New',
    category: 'tools',
    href: '#work-livesub-translator',
  },
  {
    id: 'drop-workbench',
    workId: 'agent-workbench',
    date: '2026.12',
    title: '多角色 Agent 协作工作台',
    tagline: '总管统筹 · 审查官复核 · 多岗交付验收闭环 + 深浅双色 UI',
    badge: 'New',
    category: 'tools',
    href: '#work-agent-workbench',
  },
  {
    id: 'drop-yuwen',
    workId: 'yuwen-workshop-ip',
    date: '2026.12',
    title: '余温工坊 · 陶釉温泉 IP',
    tagline: '《茶雾陶土镇》咕嘟 & 啵啵 23 张三维渲染世界观体系',
    badge: 'New',
    category: 'creative',
    href: '#work-yuwen-workshop-ip',
  },
  {
    id: 'drop-radar',
    workId: 'director-radar-kit',
    date: '2026.12',
    title: '跨源选题雷达 & 视频拉片工坊',
    tagline: '纯 Python 标准库海外信源监控 + PySceneDetect 帧级故事板',
    badge: 'Updated',
    category: 'tools',
    href: '#work-director-radar-kit',
  },
];

export const SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    title: '概览 Overview',
    items: [
      { id: 'nav-hero', label: 'Liquid Glass 展厅', href: '#hero' },
      { id: 'nav-drops', label: '2026.12 最新上架', href: '#recent-drops', badge: 'New' },
      { id: 'nav-packaging', label: '老字号包装四部曲', href: '#packaging-series', badge: 'New', workId: 'guochao-packaging' },
      { id: 'nav-demos', label: '在线交互实验室', href: '#live-demos', badge: 'Live' },
    ],
  },
  {
    title: '精选新作 Dec 2026',
    items: [
      { id: 'nav-kungfupunk', label: '《功夫朋克》电影预演', href: '/works/#work-kungfupunk-cinema', badge: 'New', workId: 'kungfupunk-cinema' },
      { id: 'nav-livesub', label: 'LiveSub 悬浮字幕器', href: '/works/#work-livesub-translator', badge: 'New', workId: 'livesub-translator' },
      { id: 'nav-workbench', label: '多角色 Agent 工作台', href: '/works/#work-agent-workbench', badge: 'New', workId: 'agent-workbench' },
      { id: 'nav-yuwen', label: '余温工坊 · 陶釉 IP', href: '/works/#work-yuwen-workshop-ip', badge: 'New', workId: 'yuwen-workshop-ip' },
      { id: 'nav-radar', label: '选题雷达 & 拉片工坊', href: '/works/#work-director-radar-kit', badge: 'Updated', workId: 'director-radar-kit' },
    ],
  },
  {
    title: '在线工具 Live Demos',
    items: [
      { id: 'nav-aps', label: 'APS 排程交互回放器', href: '/demos/aps-replay/', badge: 'Live', workId: 'aps-replay' },
      { id: 'nav-pmo', label: '离线 PMO 甘特工作台', href: '/demos/pmo-viewer/', badge: 'Live', workId: 'pmo-offline' },
    ],
  },
  {
    title: '经典与专栏 Archive',
    items: [
      { id: 'nav-leica', label: '《雨夜东京》徕卡大片', href: '/writing/colab-leica-cinema/', workId: 'leica-tokyo' },
      { id: 'nav-s16', label: '《S16》37 镜纪实短片', href: '/works/#work-s16-finals', workId: 's16-finals' },
      { id: 'nav-retro', label: '63.8 亿 Token 工程复盘', href: '/writing/multi-agent-retrospective/', workId: 'aps-agent-methodology' },
      { id: 'nav-mantras', label: '5 条 AI 协作心法', href: '/writing/ai-mantras/' },
    ],
  },
];

export const ESSAYS = [
  {
    slug: 'colab-leica-cinema',
    title: '单卡 Colab L4 零额外花费商业大片实测：从 Blender 4.5 到满血 20 步 MiniMax H3 33B',
    date: '2026-11-23',
    readTime: '9 分钟',
    tag: 'AI 影视工程',
    summary:
      '亲测 LTX-2.3 与 Wan 2.2 4 步蒸馏翻车后，用一张 1.94 CU/时的 Colab L4 跑通 3D 光追 + 满血 MiniMax H3 33B 三镜头原生立体声广告，附 4 模型对比账单与 5 个防烧币血泪坑。',
    image: '/images/leica-h3-raindrop.webp',
  },
  {
    slug: 'ai-mantras',
    title: '我的 5 条 AI 协作心法：为什么 AI 工具不值钱，且不该靠 Prompt 驯化',
    date: '2026-11-18',
    readTime: '6 分钟',
    tag: '认知与方法论',
    summary:
      '从「思维重组」「不欠认知债」「Q1–Q4 四问拆解法」到「用笔记体系而非 Prompt 承载上下文」「钩子结构化、答案保持内化」——七个月高强度 AI 实战沉淀的底层判断准绳。',
    image: '/images/leica-hero.webp',
  },
  {
    slug: 'multi-agent-retrospective',
    title: '63.8 亿 Token 之后的反熵增复盘：多 Agent 协作与工业排程建模的真实工程陷阱',
    date: '2026-11-20',
    readTime: '8 分钟',
    tag: '供应链 × Agent',
    summary:
      '把半年多用 Codex、Claude Code 与 Antigravity 啃工业供应链建模踩过的坑摊开讲：为什么全局防幻觉规约会反噬学习阶段、30 轮会话熔断机制，以及如何把脏数据体检做成复用武器。',
    image: '/images/leica-macro-topplate.webp',
  },
];

export const MANTRAS = [
  {
    num: '01',
    title: 'AI 工具不值钱，值钱的是思维重组的那一刻',
    desc: '工具只是脚手架。堆 100 个工具名没有溢价，用 AI 把自己的业务判断、表达结构和决策过程重组一遍才有复利。',
  },
  {
    num: '02',
    title: '不欠与目标相关那一层的认知债',
    desc: '借用超出理解范围的黑盒，当下省事、未来遇边界必爆雷。能不能用大白话讲清因果与边界，是还清认知债的唯一标准。',
  },
  {
    num: '03',
    title: '面对任何结论，无差别追问 Q1–Q4',
    desc: 'Q1 依据什么原理？Q2 隐含什么前提？Q3 什么场景会失效？Q4 提出者有什么动机与偏见（包括 AI 自己）？',
  },
  {
    num: '04',
    title: 'AI 不该靠 Prompt 驯化，而该靠笔记体系',
    desc: '模型和工具半年一换，结构化的个人知识库才是跨工具携带的长期认知资产。',
  },
  {
    num: '05',
    title: '钩子结构化，答案保持内化',
    desc: '把提醒、清单与反问写进模板反复触发思考；把真正的判断留在自己脑子里消化，绝不让文档替代思考。',
  },
];
