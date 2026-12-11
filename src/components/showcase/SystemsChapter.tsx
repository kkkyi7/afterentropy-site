import { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, Moon, RefreshCw, Sun } from 'lucide-react';
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassTabs,
} from '@/components/liquid-glass';
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider';
import { Switch } from '@/components/liquid-glass/controls/Switch';
import { openSiteModal, triggerGlassRefresh, type SiteTheme } from './useSiteTheme';

const LIVESUB_LINES = [
  {
    course: 'MIT 15.762 · Supply Chain Planning — Lecture 07',
    en: 'Finite-capacity scheduling trades setup loss against rush-order tardiness in real time.',
    zh: '有限产能排程本质上是在换线损耗与急单延误之间做实时权衡。',
    latency: '118ms',
  },
  {
    course: 'Win32 Audio Architecture · Process Loopback Stream',
    en: 'Capture only the target browser process via Process Loopback without system notification noise.',
    zh: '通过 Win11 单应用进程回环精准抓音，彻底隔离系统提示音与背景干扰。',
    latency: '134ms',
  },
  {
    course: 'Local Edge Inference · sherpa-onnx + Silero VAD',
    en: 'Local Parakeet-TDT finishes endpoint ASR offline before streaming context to the translation LLM.',
    zh: '本地 Parakeet-TDT 离线完成端点识别，再携带上下文语境送入翻译大模型。',
    latency: '152ms',
  },
] as const;

const WAVEFORM_BARS = [28, 52, 38, 74, 62, 30, 84, 58, 42, 70, 90, 48, 34, 66, 54, 40, 72, 36];

const APS_STAGES = [
  {
    step: 1,
    code: '层',
    name: 'BOM 齐套分层',
    detail: '按低位码自底向上校验半成品与采购件齐套时间窗，锁定 0–4h 近期冻结区。',
  },
  {
    step: 2,
    code: '序',
    name: '交期优先级排序',
    detail: '综合客户交期紧迫度（EDD）与下游齐套松弛时间，生成候选工单队列。',
  },
  {
    step: 3,
    code: '批',
    name: '同模族合并省换线',
    detail: '识别相同工装夹具族（WO-104 / WO-108），连排节省 45 分钟换模清洗损耗。',
  },
  {
    step: 4,
    code: '机',
    name: '有限产能机台指派',
    detail: '在 M-01 精加工、M-02 组装线与 M-03 测试台之间评估并行速度矩阵与最早完工时刻。',
  },
  {
    step: 5,
    code: '尾',
    name: '急单插单与收尾',
    detail: '急单 RUSH-09 紧贴冻结区右缘插入 M-01，自动顺延非关键路径工单且零破约。',
  },
] as const;

const WORKBENCH_PIPELINE = [
  { num: '01', stage: '总管', desc: '拆解目标与路由派活' },
  { num: '02', stage: '多岗协同', desc: '数据 / 文案 / 点子并行' },
  { num: '03', stage: '审查官复核', desc: '必须改 / 建议 / 没核实' },
  { num: '04', stage: '拍板验收', desc: '沉淀岗位规矩与评测集' },
] as const;

export function SystemsChapter({ theme }: { theme: SiteTheme }) {
  // Instrument 01: LiveSub interactive product states
  const [lineIdx, setLineIdx] = useState(0);
  const [bilingual, setBilingual] = useState(true);
  const [clickThrough, setClickThrough] = useState(true);
  const [subScale, setSubScale] = useState(100);

  // Instrument 02: Multi-Agent Workbench theme sync + manual inspection override
  const [workbenchTheme, setWorkbenchTheme] = useState<SiteTheme>(theme);
  useEffect(() => {
    setWorkbenchTheme(theme);
  }, [theme]);

  // Instrument 03: APS 5-stage algorithm walkthrough step
  const [apsStep, setApsStep] = useState(5);

  const activeLine = LIVESUB_LINES[lineIdx];
  const activeAps = APS_STAGES[Math.min(5, Math.max(1, apsStep)) - 1];

  const workbenchSrc =
    workbenchTheme === 'dark'
      ? '/images/agent-workbench-dark.webp'
      : '/images/agent-workbench-light.webp';
  const workbenchTitle =
    workbenchTheme === 'dark'
      ? '自用多角色 Agent 协作工作台 · 深色主题界面'
      : '自用多角色 Agent 协作工作台 · 浅色主题界面';

  return (
    <section
      id="chapter-systems"
      className="relative w-full border-b border-rail bg-background scroll-mt-16"
    >
      <span id="tools" aria-hidden="true" className="pointer-events-none absolute -top-16 left-0" />
      <span
        id="live-demos"
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-0"
      />

      <div className="rail-shell px-6 py-14 sm:px-10 md:py-20 lg:px-12">
        <i aria-hidden="true" className="rivet rivet-bl" />
        <i aria-hidden="true" className="rivet rivet-br" />

        {/* Editorial Chapter Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
              03 / SOFTWARE &amp; INDUSTRIAL SYSTEMS
            </div>
            <h2 className="mt-2 font-display text-[26px] leading-[1.2] font-normal tracking-[-0.025em] text-foreground sm:text-[32px]">
              解决真实摩擦的原生工具与工业排程系统
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.72] text-muted-foreground sm:text-[15px]">
              无论是桌面单进程实时译制、多角色 Agent 验收闭环，还是制造业有限产能排程推演，每一件工具都源自高频实战中的具体阻力。
            </p>
          </div>

          <a
            href="/demos/"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>进入在线实验室</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        {/* Clean 2x2 Architectural Instrument Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 lg:grid-cols-2">
          {/* ================================================================
              INSTRUMENT 01: LiveSub · Windows 11 桌面实时悬浮字幕翻译器
              ================================================================ */}
          <article
            id="work-livesub-translator"
            className="flex flex-col justify-between rounded-[28px] border border-border bg-stage p-5 scroll-mt-20 sm:p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                <span>01 · DESKTOP NATIVE UTILITY</span>
                <span>Win11 · sherpa-onnx · .srt</span>
              </div>

              <h3 className="mt-2 font-display text-[21px] leading-snug font-normal tracking-[-0.02em] text-foreground sm:text-[22px]">
                LiveSub · Windows 11 桌面实时悬浮字幕翻译器
              </h3>

              <p className="mt-2 text-[13.5px] leading-[1.7] text-muted-foreground">
                基于 Process Loopback 单应用抓音与本地 Parakeet-TDT 离线语音识别，串联上下文大模型翻译，以 Win32 鼠标穿透悬浮窗置顶呈现。
              </p>

              {/* Authentic Minimalist Desktop Video / Lecture Viewport */}
              <div className="dark relative mt-5 overflow-hidden rounded-[20px] border border-black/15 bg-[#0c0d10] p-4 sm:p-5 dark:border-white/10">
                {/* Subtle Top Telemetry Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-neutral-400">
                  <span className="inline-flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    <span>chrome.exe · Process Loopback · {activeLine.latency}</span>
                  </span>
                  <span>
                    {clickThrough ? 'WS_EX_TRANSPARENT · 穿透置顶' : 'WINDOW UNLOCKED · 可拖拽'}
                  </span>
                </div>

                {/* Minimalist Lecture Audio Stream Frame with Fine Monochrome Waveform Bars */}
                <div className="my-4 flex items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-3">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.06em] text-neutral-500 uppercase">
                      ACTIVE AUDIO SOURCE
                    </div>
                    <div className="mt-0.5 truncate text-[12px] text-neutral-300">
                      {activeLine.course}
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="flex h-7 shrink-0 items-center gap-[3px]"
                  >
                    {WAVEFORM_BARS.map((pct, i) => (
                      <span
                        key={i}
                        className="w-[2px] rounded-full bg-white/28"
                        style={{ height: `${Math.round((pct / 100) * 26)}px` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Real WebGL2 GlassCard Acting as the Lower-Third Floating Subtitle Overlay */}
                <GlassCard
                  blur={3.5}
                  tint={clickThrough ? 0.46 : 0.66}
                  className="relative z-10 w-full rounded-[16px] px-4 py-3 text-white"
                >
                  {bilingual && (
                    <p
                      className="m-0 leading-snug font-normal text-white/72"
                      style={{ fontSize: `${Math.round(11.8 * (subScale / 100) * 10) / 10}px` }}
                    >
                      {activeLine.en}
                    </p>
                  )}
                  <p
                    className={`m-0 leading-snug font-medium text-white ${bilingual ? 'mt-1' : ''}`}
                    style={{ fontSize: `${Math.round(13.8 * (subScale / 100) * 10) / 10}px` }}
                  >
                    {activeLine.zh}
                  </p>
                </GlassCard>
              </div>
            </div>

            {/* Real Liquid Glass Controls Driving LiveSub's Subtitle State */}
            <div className="mt-4 flex flex-col gap-3 overflow-visible">
              <div className="grid grid-cols-1 gap-2.5 overflow-visible sm:grid-cols-2">
                <div className="overflow-visible rounded-2xl border border-border bg-surface px-3.5 py-2.5">
                  <Switch
                    checked={bilingual}
                    onChange={(next) => {
                      setBilingual(next);
                      window.__aeAudio?.play('toggle');
                      triggerGlassRefresh();
                    }}
                    theme={theme}
                    size="sm"
                    color={theme === 'dark' ? '#3291ff' : '#18181b'}
                    label="双语精读态"
                    description={bilingual ? 'EN 原文 + 中文译文' : '极简仅中文字幕'}
                  />
                </div>

                <div className="overflow-visible rounded-2xl border border-border bg-surface px-3.5 py-2.5">
                  <Switch
                    checked={clickThrough}
                    onChange={(next) => {
                      setClickThrough(next);
                      window.__aeAudio?.play('toggle');
                    }}
                    theme={theme}
                    size="sm"
                    color={theme === 'dark' ? '#3291ff' : '#18181b'}
                    label="鼠标穿透态"
                    description={clickThrough ? '不遮挡底层点击' : '固定窗口边框'}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 overflow-visible rounded-2xl border border-border bg-surface px-4 py-2.5">
                <div className="min-w-[190px] flex-1 overflow-visible">
                  <RangeSlider
                    value={subScale}
                    onChange={setSubScale}
                    min={85}
                    max={120}
                    step={5}
                    size="sm"
                    theme={theme}
                    color={theme === 'dark' ? '#e4e4e7' : '#18181b'}
                    label="悬浮字幕字号 (%)"
                    showValue
                  />
                </div>

                <GlassButton
                  material="clear"
                  size="sm"
                  tint={0.4}
                  icon={<RefreshCw />}
                  iconPosition="start"
                  onClick={() => {
                    setLineIdx((prev) => (prev + 1) % LIVESUB_LINES.length);
                    window.__aeAudio?.play('tick');
                    triggerGlassRefresh();
                  }}
                >
                  {`语料 ${lineIdx + 1}/${LIVESUB_LINES.length}`}
                </GlassButton>
              </div>
            </div>
          </article>

          {/* ================================================================
              INSTRUMENT 02: 自用多角色 Agent 协作工作台
              ================================================================ */}
          <article
            id="work-agent-workbench"
            className="flex flex-col justify-between rounded-[28px] border border-border bg-stage p-5 scroll-mt-20 sm:p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                  02 · MULTI-AGENT WORKBENCH
                </span>

                <GlassTabs<SiteTheme>
                  aria-label="切换工作台深浅主题截图"
                  value={workbenchTheme}
                  onValueChange={(next) => {
                    setWorkbenchTheme(next);
                    window.__aeAudio?.play('toggle');
                    triggerGlassRefresh();
                  }}
                  size="sm"
                  options={[
                    { value: 'light', label: '浅色界面', icon: <Sun className="size-3" /> },
                    { value: 'dark', label: '深色界面', icon: <Moon className="size-3" /> },
                  ]}
                />
              </div>

              <h3 className="mt-2 font-display text-[21px] leading-snug font-normal tracking-[-0.02em] text-foreground sm:text-[22px]">
                自用多角色 Agent 协作工作台
              </h3>

              <p className="mt-2 text-[13.5px] leading-[1.7] text-muted-foreground">
                把高频 AI 协作升级为 6 岗协同与验收闭环：总管派活调度，数据、文案与点子手并行交付，审查官按「必须改 / 建议 / 没核实」强制复核并沉淀规矩库。
              </p>

              {/* Clean Window Frame Automatically Syncing Light / Dark Theme */}
              <div className="group mt-5 overflow-hidden rounded-[20px] border border-border bg-surface">
                <div className="flex items-center justify-between border-b border-border bg-muted/60 px-3.5 py-2 font-mono text-[10.5px] text-faint">
                  <div className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-border-strong" />
                    <span className="size-2 rounded-full bg-border-strong" />
                    <span className="ml-1">workbench · 自动同步深浅色主题</span>
                  </div>
                  <span>{workbenchTheme === 'dark' ? 'DARK UI' : 'LIGHT UI'}</span>
                </div>

                <button
                  type="button"
                  onClick={() => openSiteModal('image', workbenchSrc, workbenchTitle)}
                  aria-label={`放大查看 ${workbenchTitle}`}
                  className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-muted text-left"
                >
                  <img
                    key={workbenchSrc}
                    src={workbenchSrc}
                    alt={workbenchTitle}
                    loading="lazy"
                    className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/58 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                    <Expand className="size-3" />
                    <span>点击放大界面</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Concise 6-Role Pipeline Summary + Liquid Glass ButtonGroup */}
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {WORKBENCH_PIPELINE.map((item) => (
                  <div
                    key={item.num}
                    className="rounded-xl border border-border bg-surface px-2.5 py-2"
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-[10px] text-faint">{item.num}</span>
                      <span className="text-[12px] font-medium text-foreground">{item.stage}</span>
                    </div>
                    <p className="m-0 mt-0.5 text-[11px] leading-snug text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <span className="font-mono text-[11px] text-faint">
                  6 专职岗位 · 独立评测集回归
                </span>
                <GlassButtonGroup aria-label="工作台操作" material="clear" size="sm" tint={0.42}>
                  <GlassButtonGroupItem
                    onClick={() => openSiteModal('image', workbenchSrc, workbenchTitle)}
                  >
                    <Expand />
                    <span>高清界面</span>
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem asChild>
                    <a href="/works/#work-agent-workbench">完整档案</a>
                  </GlassButtonGroupItem>
                </GlassButtonGroup>
              </div>
            </div>
          </article>

          {/* ================================================================
              INSTRUMENT 03: APS 有限产能排程交互回放器
              ================================================================ */}
          <article
            id="work-aps-replay"
            className="flex flex-col justify-between rounded-[28px] border border-border bg-stage p-5 scroll-mt-20 sm:p-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                <span>03 · FINITE-CAPACITY SCHEDULING</span>
                <span>/demos/aps-replay</span>
              </div>

              <h3 className="mt-2 font-display text-[21px] leading-snug font-normal tracking-[-0.02em] text-foreground sm:text-[22px]">
                APS 有限产能排程交互回放器
              </h3>

              <p className="mt-2 text-[13.5px] leading-[1.7] text-muted-foreground">
                把黑盒排程算法拆解为「层 → 序 → 批 → 机 → 尾」五维可视推演，单步还原急单插单、冻结区约束与换线时间权衡。
              </p>

              {/* Clean Architectural Schematic Mini-Gantt Diagram */}
              <div className="mt-5 rounded-[20px] border border-border bg-surface p-4 sm:p-5">
                {/* 5-Stage Pipeline Nodes */}
                <div className="grid grid-cols-5 gap-1.5">
                  {APS_STAGES.map((s) => {
                    const active = s.step === apsStep;
                    const passed = s.step < apsStep;
                    return (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => {
                          setApsStep(s.step);
                          window.__aeAudio?.play('tick');
                        }}
                        className={`press cursor-pointer rounded-xl border px-2 py-2 text-center transition-colors ${
                          active
                            ? 'border-foreground bg-foreground text-background'
                            : passed
                              ? 'border-border-strong bg-muted/70 text-foreground'
                              : 'border-border bg-background text-muted-foreground hover:border-border-strong'
                        }`}
                      >
                        <div className="font-mono text-[10px] opacity-70">0{s.step}</div>
                        <div className="mt-0.5 text-[13px] font-semibold">{s.code}</div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Stage Explanation */}
                <div className="mt-3 rounded-xl border border-border bg-muted/45 px-3 py-2 text-[12px]">
                  <span className="font-mono text-[11px] font-semibold text-foreground">
                    Step 0{activeAps.step} · {activeAps.name}：
                  </span>
                  <span className="text-muted-foreground">{activeAps.detail}</span>
                </div>

                {/* 3-Machine Finite-Capacity Mini-Gantt Schematic */}
                <div className="mt-4 space-y-2 border-t border-rail pt-3.5 font-mono text-[10.5px]">
                  <div className="flex items-center justify-between text-[10px] text-faint">
                    <span>MACHINE</span>
                    <span>FREEZE (0–4h)</span>
                    <span>T+08h</span>
                    <span>T+16h</span>
                    <span>T+24h</span>
                  </div>

                  {/* M-01 */}
                  <div className="grid grid-cols-[62px_1fr] items-center gap-2.5">
                    <span className="text-muted-foreground">M-01 精加</span>
                    <div className="relative flex h-7 items-center overflow-hidden rounded-lg border border-border bg-muted/40 p-0.5">
                      <div className="flex h-full w-[22%] items-center justify-center rounded-md border border-dashed border-border-strong bg-muted text-[9.5px] text-faint">
                        冻结区
                      </div>
                      {apsStep >= 5 && (
                        <div className="ml-1 flex h-full w-[24%] items-center justify-center rounded-md bg-foreground px-1.5 text-[9.5px] font-medium text-background">
                          RUSH 急单
                        </div>
                      )}
                      <div
                        className={`ml-1 flex h-full flex-1 items-center justify-center rounded-md border px-1.5 text-[9.5px] transition-colors ${
                          apsStep >= 3
                            ? 'border-border-strong bg-surface text-foreground'
                            : 'border-border bg-surface/60 text-muted-foreground'
                        }`}
                      >
                        {apsStep >= 3 ? 'WO-104+108 合批 (-45m)' : 'WO-104 · 换线 · WO-108'}
                      </div>
                    </div>
                  </div>

                  {/* M-02 */}
                  <div className="grid grid-cols-[62px_1fr] items-center gap-2.5">
                    <span className="text-muted-foreground">M-02 组装</span>
                    <div className="relative flex h-7 items-center overflow-hidden rounded-lg border border-border bg-muted/40 p-0.5">
                      <div className="flex h-full w-[22%] items-center justify-center rounded-md border border-dashed border-border-strong bg-muted text-[9.5px] text-faint">
                        WO-101
                      </div>
                      <div
                        className={`ml-1 flex h-full w-[42%] items-center justify-center rounded-md border px-1.5 text-[9.5px] ${
                          apsStep >= 4
                            ? 'border-border-strong bg-surface text-foreground'
                            : 'border-border bg-surface/60 text-muted-foreground'
                        }`}
                      >
                        WO-112 负荷均衡
                      </div>
                      <div className="ml-1 flex h-full flex-1 items-center justify-center rounded-md border border-border bg-muted/60 text-[9.5px] text-faint">
                        SETUP 20m
                      </div>
                    </div>
                  </div>

                  {/* M-03 */}
                  <div className="grid grid-cols-[62px_1fr] items-center gap-2.5">
                    <span className="text-muted-foreground">M-03 测试</span>
                    <div className="relative flex h-7 items-center overflow-hidden rounded-lg border border-border bg-muted/40 p-0.5">
                      <div className="ml-[28%] flex h-full w-[52%] items-center justify-center rounded-md border border-border bg-surface text-[9.5px] text-foreground">
                        WO-104 齐套下序终检
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Liquid Glass RangeSlider Scrubbing APS Steps 1-5 + Launch CTA */}
            <div className="mt-4 flex flex-col gap-3 overflow-visible">
              <div className="overflow-visible rounded-2xl border border-border bg-surface px-4 py-2.5">
                <RangeSlider
                  value={apsStep}
                  onChange={setApsStep}
                  min={1}
                  max={5}
                  step={1}
                  size="sm"
                  theme={theme}
                  color={theme === 'dark' ? '#e4e4e7' : '#18181b'}
                  label="排程决策链单步推演 (1 层 → 5 尾)"
                  showValue
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-faint">
                  脱敏通用示范版 · 3 策略实时对比
                </span>
                <GlassButton
                  asChild
                  material="tinted"
                  size="sm"
                  icon={<ArrowUpRight />}
                  className="bg-[#141518] text-white dark:bg-[#26282e] dark:text-white"
                >
                  <a href="/demos/aps-replay/">启动完整回放器</a>
                </GlassButton>
              </div>
            </div>
          </article>

          {/* ================================================================
              INSTRUMENT 04: 离线 PMO 项目甘特工作台 & 工程工具矩阵
              ================================================================ */}
          <article
            id="work-pmo-offline"
            className="flex flex-col justify-between rounded-[28px] border border-border bg-stage p-5 scroll-mt-20 sm:p-6"
          >
            {/* Upper Half: Offline PMO Workbench */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                <span>04 · LOCAL-FIRST PMO &amp; TOOLING MATRIX</span>
                <span>/demos/pmo-viewer</span>
              </div>

              <h3 className="mt-2 font-display text-[21px] leading-snug font-normal tracking-[-0.02em] text-foreground sm:text-[22px]">
                离线 PMO 项目计划与甘特工作台
              </h3>

              <p className="mt-2 text-[13.5px] leading-[1.7] text-muted-foreground">
                一份项目数据、一处改处处改的纯前端零后端 PMO 工作台：支持 WBS 树形编辑、中国法定节假日工作日历推算、Excel 双向读写与风险预警。
              </p>

              {/* Crisp WBS Schematic Preview */}
              <div className="mt-4 rounded-[20px] border border-border bg-surface p-4">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.08em] text-faint uppercase">
                  <span>WBS HIERARCHY · 法定工作日历联动</span>
                  <span>0 BACKEND · SHEETJS</span>
                </div>

                <div className="mt-3 space-y-2 font-mono text-[11px]">
                  {[
                    { code: '1.1', task: '主数据字典与工艺约束基线校准', span: 'w-[42%]', offset: 'ml-0', tag: '100%' },
                    { code: '2.1', task: '有限产能排程沙盘与插单联调', span: 'w-[48%]', offset: 'ml-[24%]', tag: '关键路径' },
                    { code: '3.1', task: '双轨并行核对与用户验收切换', span: 'w-[34%]', offset: 'ml-[62%]', tag: 'M3 里程碑' },
                  ].map((row) => (
                    <div
                      key={row.code}
                      className="grid grid-cols-1 gap-1.5 rounded-xl border border-border bg-muted/35 px-3 py-2 sm:grid-cols-[1.15fr_0.85fr] sm:items-center"
                    >
                      <div className="truncate text-foreground">
                        <span className="mr-2 text-faint">{row.code}</span>
                        <span className="font-sans text-[12px]">{row.task}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                          <div className={`h-full rounded-full bg-foreground/80 ${row.offset} ${row.span}`} />
                        </div>
                        <span className="shrink-0 text-[10px] text-faint">{row.tag}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-rail pt-3">
                  <span className="font-mono text-[11px] text-faint">开源仓库 · kkkyi7/pmo-offline</span>
                  <GlassButtonGroup aria-label="PMO 工作台操作" material="clear" size="sm" tint={0.42}>
                    <GlassButtonGroupItem asChild>
                      <a href="/demos/pmo-viewer/">
                        <span>打开 PMO 工作台</span>
                        <ArrowUpRight />
                      </a>
                    </GlassButtonGroupItem>
                    <GlassButtonGroupSeparator />
                    <GlassButtonGroupItem asChild>
                      <a href="/works/#work-pmo-offline">详情</a>
                    </GlassButtonGroupItem>
                  </GlassButtonGroup>
                </div>
              </div>
            </div>

            {/* Lower Half: Compact 2-Item Engineering Tooling Strip */}
            <div className="mt-5 border-t border-border pt-4">
              <div className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                ENGINEERING MATRIX · 调研套件与建模治理
              </div>

              <div className="mt-2.5 grid grid-cols-1 gap-2.5">
                {/* Item A: AI 跨源选题雷达 & 帧级视频拉片工坊 */}
                <div
                  id="work-director-radar-kit"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 scroll-mt-20"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[13.5px] font-medium text-foreground">
                      AI 跨源选题雷达 &amp; 帧级视频拉片工坊
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                      Python 3.12 零依赖信源监控（SPDX 分级）× PySceneDetect 故事板
                    </div>
                  </div>
                  <a
                    href="/works/#work-director-radar-kit"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11.5px] text-foreground transition-opacity hover:opacity-70"
                  >
                    <span>档案</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>

                {/* Item B: 工业供应链 × AI 建模治理体系 */}
                <div
                  id="work-aps-agent-methodology"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 scroll-mt-20"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[13.5px] font-medium text-foreground">
                      工业供应链 × AI 建模治理体系
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
                      15+ 制造场景沉淀 · Schema 自动提取 · 模板零漂移与脱敏网关
                    </div>
                  </div>
                  <a
                    href="/writing/multi-agent-retrospective/"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[11.5px] text-foreground transition-opacity hover:opacity-70"
                  >
                    <span>工程复盘</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default SystemsChapter;
