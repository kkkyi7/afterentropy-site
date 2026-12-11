import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  CalendarRange,
  Cpu,
  Expand,
  Film,
  Moon,
  Play,
  Radar,
  Sparkles,
  Sun,
} from 'lucide-react';
import { GlassButton, GlassTabs } from '@/components/liquid-glass';
import { MicroBadge, openSiteModal, triggerGlassRefresh, type SiteTheme } from './useSiteTheme';

const AGENT_ROLES = [
  { name: '总管', desc: '拆解任务与派活调度' },
  { name: '审查官', desc: '必须改 / 建议 / 没核实复核' },
  { name: '核查员', desc: '事实与数据交叉验真' },
  { name: '数据工程师', desc: '清洗建表与脚本交付' },
  { name: '文案', desc: '结构化叙事与发布成稿' },
  { name: '点子手', desc: '反向发散与备选方案' },
];

export function ToolsAndMatrix({ theme }: { theme: SiteTheme }) {
  // Automatically mirrors the global site theme (ae-theme-change), while allowing manual inspection override
  const [previewTheme, setPreviewTheme] = useState<SiteTheme>(theme);

  useEffect(() => {
    setPreviewTheme(theme);
  }, [theme]);

  const workbenchSrc =
    previewTheme === 'dark'
      ? '/images/agent-workbench-dark.webp'
      : '/images/agent-workbench-light.webp';

  const workbenchLabel =
    previewTheme === 'dark'
      ? '自用多角色 Agent 协作工作台 · 深色主题界面'
      : '自用多角色 Agent 协作工作台 · 浅色主题界面';

  return (
    <section id="tools" className="scroll-mt-20 border-b border-rail px-5 py-9 sm:px-8 sm:py-11">
      {/* Section Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase">
            <span>03 · Systems, Tools &amp; Selected Matrix</span>
            <MicroBadge badge="New" />
          </div>
          <h2 className="mt-1.5 font-display text-[24px] leading-tight font-normal tracking-[-0.02em] text-foreground sm:text-[28px]">
            自用多角色 Agent 工作台 &amp; 精选项目矩阵
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            从多岗协同与验收闭环的个人 AI 工作台，到零后端工业排程实验室、原创 IP 与纪实短片——所有交付均可直接点击试玩或播放成片。
          </p>
        </div>
        <a
          href="/works/"
          className="inline-flex items-center gap-1 font-mono text-[12px] text-brand-strong hover:underline"
        >
          <span>进入完整作品库</span>
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      {/* ====================================================================
          FEATURED DUAL-THEME CARD: Multi-Role Agent Workbench
          ==================================================================== */}
      <article
        id="work-agent-workbench"
        className="relative overflow-hidden rounded-[28px] border border-border bg-stage p-4 scroll-mt-24 sm:p-6"
      >
        <div aria-hidden="true" className="stage-grid pointer-events-none absolute inset-0" />

        {/* Header Row + Dual-Theme GlassTabs Switcher */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-8 items-center justify-center rounded-xl border border-border bg-surface text-brand-strong">
              <Bot className="size-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] tracking-[0.05em] text-muted-foreground uppercase">
                  Multi-Agent Workflow · 自动跟随深浅主题
                </span>
                <MicroBadge badge="New" />
              </div>
              <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-foreground">
                自用多角色 Agent 协作工作台
              </h3>
            </div>
          </div>

          <GlassTabs<SiteTheme>
            aria-label="切换工作台深浅色界面预览"
            value={previewTheme}
            onValueChange={(next) => {
              setPreviewTheme(next);
              window.__aeAudio?.play('toggle');
              triggerGlassRefresh();
            }}
            size="sm"
            options={[
              { value: 'light', label: '浅色界面', icon: <Sun className="size-3.5" /> },
              { value: 'dark', label: '深色界面', icon: <Moon className="size-3.5" /> },
            ]}
          />
        </div>

        {/* Screenshot + Role Topology */}
        <div className="relative z-10 mt-4 grid grid-cols-1 gap-5 xl:grid-cols-[1.25fr_0.75fr]">
          {/* Left Column: Tight-Fit Dual-Theme Screenshot + Delivery Acceptance Loop Strip */}
          <div className="flex flex-col justify-between gap-3">
            <div className="group relative overflow-hidden rounded-[20px] border border-border-strong bg-surface">
              <button
                type="button"
                onClick={() => openSiteModal('image', workbenchSrc, workbenchLabel)}
                className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-muted text-left"
                aria-label={`放大查看 ${workbenchLabel}`}
              >
                <img
                  key={workbenchSrc}
                  src={workbenchSrc}
                  alt={workbenchLabel}
                  className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/62 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                  <Expand className="size-3" />
                  <span>{previewTheme === 'dark' ? '深色界面 · 点击放大' : '浅色界面 · 点击放大'}</span>
                </span>
              </button>
            </div>

            <div className="rounded-[20px] border border-border bg-surface/92 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                  Acceptance Pipeline · 交付验收闭环
                </span>
                <span className="font-mono text-[11px] text-brand-strong">
                  {previewTheme === 'dark' ? 'Dark UI Active' : 'Light UI Active'} · 自动跟随全站主题
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { step: '01', label: '总管派活', note: '任务拆解与路由' },
                  { step: '02', label: '多岗并行', note: '数据/文案/点子' },
                  { step: '03', label: '强制复核', note: '必须改/建议/核实' },
                  { step: '04', label: '沉淀规矩', note: '一键入库+评测' },
                ].map((stage) => (
                  <div
                    key={stage.step}
                    className="rounded-xl border border-border bg-muted/50 px-2.5 py-2"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] font-semibold text-brand-strong">
                        {stage.step}
                      </span>
                      <span className="text-[12px] font-semibold text-foreground">
                        {stage.label}
                      </span>
                    </div>
                    <p className="m-0 mt-0.5 text-[11px] leading-snug text-muted-foreground">
                      {stage.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 6-Role Workflow Architecture Card */}
          <div className="flex flex-col justify-between rounded-[20px] border border-border bg-surface/92 p-4 sm:p-5">
            <div>
              <p className="m-0 text-[13.5px] leading-relaxed text-muted-foreground">
                把高频 AI 协作从单线程聊天升级为多岗协同与验收闭环：总管派活调度、专岗并行交付、审查官强制复核，满意做法一键沉淀进岗位规矩库与评测集。
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {AGENT_ROLES.map((role, idx) => (
                  <div
                    key={role.name}
                    className="rounded-xl border border-border bg-muted/55 px-3 py-2"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[12.5px] font-semibold text-foreground">
                        {role.name}
                      </span>
                      <span className="font-mono text-[10px] text-faint">0{idx + 1}</span>
                    </div>
                    <p className="m-0 mt-0.5 text-[11.5px] leading-snug text-muted-foreground">
                      {role.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3.5">
              <div className="flex flex-wrap gap-1.5 font-mono text-[10.5px] text-muted-foreground">
                <span className="rounded-full border border-border bg-muted px-2 py-0.5">
                  6 专职岗位
                </span>
                <span className="rounded-full border border-border bg-muted px-2 py-0.5">
                  规矩库 + 评测集
                </span>
              </div>
              <GlassButton
                material="clear"
                size="sm"
                tint={0.35}
                onClick={() => openSiteModal('image', workbenchSrc, workbenchLabel)}
              >
                高清查看界面
              </GlassButton>
            </div>
          </div>
        </div>
      </article>

      {/* ====================================================================
          2-COLUMN SELECTED PROJECTS MATRIX (6 Highlight Cards)
          ==================================================================== */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* 1. APS 排程回放器 */}
        <article className="group flex flex-col justify-between rounded-[22px] border border-border bg-surface p-5 transition-colors hover:border-border-strong">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <Cpu className="size-3.5 text-brand-strong" />
                <span>/demos/aps-replay</span>
              </span>
              <MicroBadge badge="Live" />
            </div>
            <h3 className="mt-2.5 text-[17px] font-semibold tracking-[-0.01em] text-foreground">
              APS 有限产能排程交互式回放器
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
              把黑盒排程算法拆成「层 → 序 → 批 → 机 → 尾」五维可视推演，支持急单插单、冻结区与 3 种调度策略即时重算对比。
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-muted-foreground">
              <span className="rounded-full border border-border bg-muted px-2.5 py-0.5">单步回放</span>
              <span className="rounded-full border border-border bg-muted px-2.5 py-0.5">交互猜机台</span>
              <span className="rounded-full border border-border bg-muted px-2.5 py-0.5">脱敏通用版</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3.5">
            <span className="font-mono text-[11px] text-faint">0 后端 · 本地计算</span>
            <a
              href="/demos/aps-replay/"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-brand-strong hover:underline"
            >
              <span>立即在线体验</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </article>

        {/* 2. 离线 PMO 甘特图 */}
        <article className="group flex flex-col justify-between rounded-[22px] border border-border bg-surface p-5 transition-colors hover:border-border-strong">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <CalendarRange className="size-3.5 text-brand-strong" />
                <span>/demos/pmo-viewer</span>
              </span>
              <MicroBadge badge="Live" />
            </div>
            <h3 className="mt-2.5 text-[17px] font-semibold tracking-[-0.01em] text-foreground">
              离线 PMO 项目计划与甘特图工作台
            </h3>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
              一份数据、一处改处处改的纯前端开源 PMO 工具：支持 WBS 树形编辑、中国法定节假日推算、Excel 双向读写与风险扫描。
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-muted-foreground">
              <span className="rounded-full border border-border bg-muted px-2.5 py-0.5">SheetJS 双向</span>
              <span className="rounded-full border border-border bg-muted px-2.5 py-0.5">TanStack Table</span>
              <span className="rounded-full border border-border bg-muted px-2.5 py-0.5">开源</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3.5">
            <span className="font-mono text-[11px] text-faint">kkkyi7/pmo-offline</span>
            <a
              href="/demos/pmo-viewer/"
              className="inline-flex items-center gap-1 text-[13px] font-medium text-brand-strong hover:underline"
            >
              <span>打开在线工作台</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </article>

        {/* 3. 余温工坊 IP */}
        <article
          id="work-yuwen-workshop-ip"
          className="group flex flex-col overflow-hidden rounded-[22px] border border-border bg-surface scroll-mt-24 transition-colors hover:border-border-strong"
        >
          <button
            type="button"
            onClick={() =>
              openSiteModal('image', '/images/yuwen-world.webp', '余温工坊 · 《茶雾陶土镇》世界观全景 KV')
            }
            className="relative aspect-[16/9] w-full cursor-zoom-in overflow-hidden bg-muted text-left"
          >
            <img
              src="/images/yuwen-world.webp"
              alt="余温工坊 · 茶雾陶土镇世界观全景"
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute top-3 left-3">
              <MicroBadge badge="New" className="bg-surface/90 backdrop-blur-md" />
            </span>
          </button>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <Sparkles className="size-3 text-brand-strong" />
                <span>原创 IP · 23 张 3D 渲染规范</span>
              </div>
              <h3 className="mt-1.5 text-[16.5px] font-semibold text-foreground">
                余温工坊 · 原创陶釉温泉 IP 世界观
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                《茶雾陶土镇》素陶生灵「咕嘟」与伴生汽球「啵啵」，完整交付 5 色物理材质圣经、8 镜分镜及潮玩夜灯衍生。
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <button
                type="button"
                onClick={() =>
                  openSiteModal('image', '/images/yuwen-gudu.webp', '余温工坊 · 主角「咕嘟」素陶潮玩定妆 KV')
                }
                className="cursor-pointer font-mono text-[12px] text-brand-strong hover:underline"
              >
                查看主角「咕嘟」定妆 →
              </button>
              <a
                href="/works/#work-yuwen-workshop-ip"
                className="font-mono text-[11.5px] text-muted-foreground hover:text-foreground"
              >
                详情
              </a>
            </div>
          </div>
        </article>

        {/* 4. 跨源选题雷达 & 帧级视频拉片 */}
        <article
          id="work-director-radar-kit"
          className="group flex flex-col overflow-hidden rounded-[22px] border border-border bg-surface scroll-mt-24 transition-colors hover:border-border-strong"
        >
          <button
            type="button"
            onClick={() =>
              openSiteModal('image', '/images/s16-contact-sheet.webp', '帧级视频拉片故事板样例')
            }
            className="relative aspect-[16/9] w-full cursor-zoom-in overflow-hidden bg-muted text-left"
          >
            <img
              src="/images/s16-contact-sheet.webp"
              alt="跨源选题雷达与帧级视频拉片工坊"
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute top-3 left-3">
              <MicroBadge badge="Updated" className="bg-surface/90 backdrop-blur-md" />
            </span>
          </button>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <Radar className="size-3 text-brand-strong" />
                <span>Python 3.12 · PySceneDetect · FFmpeg</span>
              </div>
              <h3 className="mt-1.5 text-[16.5px] font-semibold text-foreground">
                跨源选题雷达 &amp; 帧级视频拉片工坊
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                零第三方依赖扫描 GitHub / Show HN / HF Papers 并分级校验 SPDX 协议；拉片工坊自动切分物理镜头、测算节奏并导出故事板。
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
              <span className="font-mono text-[11px] text-faint">SPDX 商用分级 · 帧级切点</span>
              <a
                href="/works/#work-director-radar-kit"
                className="inline-flex items-center gap-1 font-mono text-[12px] text-brand-strong hover:underline"
              >
                <span>作品档案</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </article>

        {/* 5. 《S16》37 镜短片 */}
        <article
          id="work-s16-finals"
          className="group flex flex-col overflow-hidden rounded-[22px] border border-border bg-surface scroll-mt-24 transition-colors hover:border-border-strong"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#08090a]">
            <img
              src="/images/s16-cover.webp"
              alt="《S16：我和朋友的两场决赛》37 镜短片"
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <button
              type="button"
              onClick={() =>
                openSiteModal(
                  'video',
                  '/media/s16-finals.mp4',
                  '《S16：我和朋友的两场决赛》（3 分 16 秒 · 37 镜 1080p）',
                )
              }
              className="press absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-black/68 px-3 py-1.5 font-mono text-[11.5px] font-medium text-white backdrop-blur-md transition-colors hover:bg-[#3291ff]"
            >
              <Play className="size-3 fill-current" />
              <span>播放 37 镜成片</span>
            </button>
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <Film className="size-3 text-brand-strong" />
                <span>3m16s · 2.34 CU · Whisper 37/37</span>
              </div>
              <h3 className="mt-1.5 text-[16.5px] font-semibold text-foreground">
                《S16：我和朋友的两场决赛》
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                37 镜 1080p 电竞青春纪实动画短片：Blender 重建召唤师杯与水晶裂解，结合 F5-TTS、MusicGen 与本地 FFmpeg 零剪映装配。
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <button
                type="button"
                onClick={() =>
                  openSiteModal(
                    'video',
                    '/media/s16-finals.mp4',
                    '《S16：我和朋友的两场决赛》（3 分 16 秒 · 37 镜 1080p）',
                  )
                }
                className="cursor-pointer font-mono text-[12px] text-brand-strong hover:underline"
              >
                有声播放短片 →
              </button>
              <button
                type="button"
                onClick={() =>
                  openSiteModal('image', '/images/s16-contact-sheet.webp', '《S16》37 镜接触表')
                }
                className="cursor-pointer font-mono text-[11.5px] text-muted-foreground hover:text-foreground"
              >
                37 镜接触表
              </button>
            </div>
          </div>
        </article>

        {/* 6. Zenthy 科普 & 表情包 */}
        <article
          id="work-zenthy-series"
          className="group flex flex-col overflow-hidden rounded-[22px] border border-border bg-surface scroll-mt-24 transition-colors hover:border-border-strong"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#08090a]">
            <img
              src="/images/zenthy-009.webp"
              alt="Zenthy 科普动画与 Q 版表情包"
              loading="lazy"
              className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <button
              type="button"
              onClick={() =>
                openSiteModal('video', '/media/zenthy-009.mp4', 'Zenthy No.009 科普短视频成片')
              }
              className="press absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-black/68 px-3 py-1.5 font-mono text-[11.5px] font-medium text-white backdrop-blur-md transition-colors hover:bg-[#3291ff]"
            >
              <Play className="size-3 fill-current" />
              <span>播放 No.009</span>
            </button>
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                <Sparkles className="size-3 text-brand-strong" />
                <span>连更 9+ 期 · 16 枚动态 GIF</span>
              </div>
              <h3 className="mt-1.5 text-[16.5px] font-semibold text-foreground">
                Zenthy 科普系列 &amp; Q 版动态表情包
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                「叫不出名字的小东西」纸片手作搞笑科普连载（双来源考据），同步打造「Q 版的我」16 枚动态表情包样品。
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <button
                type="button"
                onClick={() =>
                  openSiteModal(
                    'video',
                    '/media/zenthy-stickers.mp4',
                    '「Q 版的我」16 枚动态表情包预览',
                  )
                }
                className="cursor-pointer font-mono text-[12px] text-brand-strong hover:underline"
              >
                预览 16 枚表情包 →
              </button>
              <a
                href="/works/#work-zenthy-series"
                className="font-mono text-[11.5px] text-muted-foreground hover:text-foreground"
              >
                作品详情
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default ToolsAndMatrix;
