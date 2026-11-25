export interface WorkItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'cinema' | 'tools' | 'supply-chain' | 'creative';
  categoryLabel: string;
  year: string;
  image: string;
  video?: string;
  metrics: string[];
  tags: string[];
  summary: string;
  actionLabel?: string;
  actionHref?: string;
  external?: boolean;
}

export const METRICS = [
  { value: '15+', label: '跨行业 APS / MRP 建模场景', note: '精密电子 · 新能源 · 快消 · 流程制造（全脱敏沉淀）' },
  { value: '0.80 CU', label: '单卡 L4 商用级 3D + AI 大片成本', note: 'Blender 4.5 1080p + 满血 20 步 MiniMax H3 33B' },
  { value: '37 镜', label: '全流程无剪映 AI 叙事短片', note: 'S16 纪录短片 3m16s · Blender + F5-TTS + Whisper 质检' },
  { value: '20+', label: '独立开源工具与 AI 工程实验', note: '离线甘特图 · 排程回放器 · 知识图谱 · 情报 Agent' },
];

export const WORKS: WorkItem[] = [
  {
    id: 'leica-tokyo',
    title: '《雨夜东京》徕卡复古商业大片',
    subtitle: 'Blender 4.5 1080p 3D 渲染 × 满血 20 步 MiniMax H3 33B 原生立体声',
    category: 'cinema',
    categoryLabel: 'AI 影视',
    year: '2026.11',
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
