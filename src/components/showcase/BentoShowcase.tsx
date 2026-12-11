import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Cpu,
  Expand,
  Film,
  Play,
  ShieldCheck,
  SlidersHorizontal,
  Subtitles,
} from 'lucide-react';
import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassTabs,
} from '@/components/liquid-glass';
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider';
import { Switch } from '@/components/liquid-glass/controls/Switch';
import { MicroBadge, openSiteModal, triggerGlassRefresh, type SiteTheme } from './useSiteTheme';

type CinemaKey = 'leica' | 'kungfupunk';

interface CinemaItem {
  key: CinemaKey;
  tabLabel: string;
  title: string;
  subtitle: string;
  poster: string;
  secondaryThumb: string;
  secondaryLabel: string;
  video: string;
  modalTitle: string;
  specs: string[];
  badge?: 'New';
  detailHref: string;
  detailLabel: string;
}

const CINEMA_ITEMS: Record<CinemaKey, CinemaItem> = {
  leica: {
    key: 'leica',
    tabLabel: '《雨夜东京》徕卡大片',
    title: '《雨夜东京》徕卡 3D + AI 商业大片',
    subtitle: 'Blender 4.5 1080p 光追锚定黑漆露铜机身 × 满血 20 步 MiniMax H3 33B 原生立体声',
    poster: '/images/leica-hero.webp',
    secondaryThumb: '/images/leica-h3-raindrop.webp',
    secondaryLabel: 'H3 机顶雨珠实拍帧',
    video: '/media/leica-directors-cut.mp4',
    modalTitle: '《雨夜东京》徕卡复古商业大片（16.5s · 1080p 原生立体声）',
    specs: ['16.5s · 1080p/24fps', '~0.80 CU · Colab L4', 'MiniMax H3 33B 立体声'],
    detailHref: '/writing/colab-leica-cinema/',
    detailLabel: '阅读万字实测账单',
  },
  kungfupunk: {
    key: 'kungfupunk',
    tabLabel: '《功夫朋克》电影预演',
    title: '《功夫朋克》反形式主义 AI 电影预演',
    subtitle: '巨构黄铜机关印匣主视觉锚点 × Blender 24fps 8s 白模动作预演 × MiniMax H3 Ref2VA 管线',
    poster: '/images/kungfupunk-hero.webp',
    secondaryThumb: '/images/kungfupunk-clay.webp',
    secondaryLabel: 'Blender 白模第 136 帧',
    video: '/media/kungfupunk-clay.mp4',
    modalTitle: '《功夫朋克》AI 电影白模动作预演（8s · 24fps · 720p）',
    specs: ['8s · 24fps 白模预演', '16:9 宽银幕构图', 'Blender Previs + H3'],
    badge: 'New',
    detailHref: '/works/#work-kungfupunk-cinema',
    detailLabel: '查看电影工程档案',
  },
};

const LIVESUB_SAMPLES = [
  {
    en: 'Finite-capacity scheduling trades setup time against rush-order tardiness in real time.',
    zh: '有限产能排程本质上是在换线损耗与急单延误之间做实时权衡。',
    latency: '142 ms',
  },
  {
    en: 'Capture only the target browser process via Win11 Process Loopback without system noise.',
    zh: '通过 Win11 单应用进程回环精准抓音，完全隔离系统提示音与背景干扰。',
    latency: '118 ms',
  },
  {
    en: 'Local sherpa-onnx Parakeet-TDT handles ASR offline before streaming context to the LLM.',
    zh: '本地 sherpa-onnx 离线完成端点语音识别，再携带上下文送入翻译模型。',
    latency: '165 ms',
  },
];

const PILL_TRACK_CSS = `
@keyframes ae-pill-drift-a {
  0%, 100% { transform: translateX(-18px); }
  50% { transform: translateX(34px); }
}
@keyframes ae-pill-drift-b {
  0%, 100% { transform: translateX(28px); }
  50% { transform: translateX(-28px); }
}
.ae-pill-row-a {
  animation: ae-pill-drift-a 7.2s ease-in-out infinite;
}
.ae-pill-row-b {
  animation: ae-pill-drift-b 8.6s ease-in-out infinite;
}
@media (prefers-reduced-motion: reduce) {
  .ae-pill-row-a,
  .ae-pill-row-b {
    animation: none;
  }
}
`;

export function BentoShowcase({ theme }: { theme: SiteTheme }) {
  const [cinemaTab, setCinemaTab] = useState<CinemaKey>('leica');
  const [clickThrough, setClickThrough] = useState(true);
  const [singleAppCapture, setSingleAppCapture] = useState(true);
  const [subIdx, setSubIdx] = useState(0);
  const [glassBlur, setGlassBlur] = useState(6);
  const [auditCount, setAuditCount] = useState(0);

  const activeCinema = CINEMA_ITEMS[cinemaTab];
  const activeSub = LIVESUB_SAMPLES[subIdx];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSubIdx((prev) => (prev + 1) % LIVESUB_SAMPLES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const handleCinemaChange = (val: CinemaKey) => {
    setCinemaTab(val);
    window.__aeAudio?.play('tick');
    triggerGlassRefresh();
  };

  const runPrivacySelfCheck = async () => {
    window.__aeAudio?.play('toggle');
    await new Promise((resolve) => setTimeout(resolve, 850));
    setAuditCount((c) => c + 1);
  };

  return (
    <section id="recent-drops" className="scroll-mt-20 border-b border-rail px-5 py-9 sm:px-8 sm:py-11">
      <style>{PILL_TRACK_CSS}</style>

      {/* Section Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase">
            <span>01 · Interactive Showcase</span>
            <MicroBadge badge="New" />
          </div>
          <h2 className="mt-1.5 font-display text-[24px] leading-tight font-normal tracking-[-0.02em] text-foreground sm:text-[28px]">
            2026.12 最新上架与 WebGL2 交互展台
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            每一个控件都运行真实 WebGL2 液态玻璃折射引擎——切换片场、拖动折射模糊度，或拨动开关实时观察卡片边缘对运动色块的光学弯曲。
          </p>
        </div>
        <a
          href="/works/"
          className="inline-flex items-center gap-1 font-mono text-[12px] text-brand-strong transition-colors hover:underline"
        >
          <span>查看全部 16 项作品</span>
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      {/* 2-Column Bento Stage Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* ================================================================
            TILE 1 (md:col-span-2): Cinema Stage — GlassTabs + GlassButton
            ================================================================ */}
        <article
          id="work-kungfupunk-cinema"
          className="relative overflow-hidden rounded-[28px] border border-border bg-stage p-4 scroll-mt-24 sm:p-6 md:col-span-2"
        >
          <div aria-hidden="true" className="stage-grid pointer-events-none absolute inset-0" />

          {/* Top Bar: Title + WebGL2 GlassTabs */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-8 items-center justify-center rounded-xl border border-border bg-surface text-foreground">
                <Film className="size-4 text-brand-strong" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] tracking-[0.05em] text-muted-foreground uppercase">
                    Cinema Stage · 3D + AI Pipeline
                  </span>
                  {activeCinema.badge && <MicroBadge badge={activeCinema.badge} />}
                </div>
                <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-foreground sm:text-[17px]">
                  {activeCinema.title}
                </h3>
              </div>
            </div>

            <GlassTabs<CinemaKey>
              aria-label="切换影视大片与预演"
              value={cinemaTab}
              onValueChange={handleCinemaChange}
              size="md"
              options={[
                { value: 'leica', label: '《雨夜东京》徕卡大片' },
                {
                  value: 'kungfupunk',
                  label: (
                    <span className="inline-flex items-center gap-1.5">
                      <span>《功夫朋克》预演</span>
                      <span className="rounded-full bg-[#3291ff]/15 px-1.5 py-[1px] font-mono text-[9.5px] font-semibold text-[#0a6cff] dark:bg-[#3291ff]/25 dark:text-[#7cb0ff]">
                        New
                      </span>
                    </span>
                  ),
                },
              ]}
            />
          </div>

          {/* Cinema High-Res Poster Viewport */}
          <div className="relative z-10 mt-4 overflow-hidden rounded-[20px] border border-border-strong bg-[#08090a]">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                key={activeCinema.poster}
                src={activeCinema.poster}
                alt={activeCinema.title}
                className="size-full object-cover transition-transform duration-500"
              />
              {/* Bottom editorial legibility gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
                style={{
                  background:
                    'linear-gradient(to top, rgba(8,9,10,0.86) 0%, rgba(8,9,10,0.42) 55%, transparent 100%)',
                }}
              />

              {/* Floating WebGL2 GlassBadge on New cinema item */}
              {activeCinema.badge && (
                <div className="absolute top-3.5 right-3.5 z-20">
                  <GlassBadge className="bg-[#3291FF] text-white" speed={0.42}>
                    New
                  </GlassBadge>
                </div>
              )}

              {/* Bottom Overlay Controls on Cinema Frame */}
              <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-end justify-between gap-3 p-4 sm:p-5">
                <div className="max-w-xl">
                  <p className="m-0 text-[13px] leading-snug text-white/88 sm:text-[14px]">
                    {activeCinema.subtitle}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {activeCinema.specs.map((spec) => (
                      <span
                        key={spec}
                        className="inline-flex items-center rounded-full border border-white/18 bg-black/48 px-2.5 py-0.5 font-mono text-[11px] text-white/90 backdrop-blur-md"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <GlassButton
                    material="clear"
                    size="md"
                    tint={0.26}
                    icon={<Play className="fill-current" />}
                    iconPosition="start"
                    className="text-white"
                    onClick={() =>
                      openSiteModal('video', activeCinema.video, activeCinema.modalTitle)
                    }
                  >
                    播放视频成片
                  </GlassButton>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Meta Row with Secondary Frame Lightbox & Detail Link */}
          <div className="relative z-10 mt-3.5 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                openSiteModal(
                  'image',
                  activeCinema.secondaryThumb,
                  `${activeCinema.title} — ${activeCinema.secondaryLabel}`,
                )
              }
              className="press group inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-surface/85 p-1.5 pr-3 text-left transition-colors hover:border-border-strong hover:bg-surface"
            >
              <img
                src={activeCinema.secondaryThumb}
                alt={activeCinema.secondaryLabel}
                className="h-9 w-16 rounded-lg object-cover"
              />
              <div>
                <div className="font-mono text-[10.5px] text-muted-foreground">点击放大关键帧</div>
                <div className="flex items-center gap-1 text-[12.5px] font-medium text-foreground">
                  <span>{activeCinema.secondaryLabel}</span>
                  <Expand className="size-3 text-muted-foreground transition-colors group-hover:text-brand-strong" />
                </div>
              </div>
            </button>

            <a
              href={activeCinema.detailHref}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-[12.5px] font-medium text-foreground transition-colors hover:border-border-strong hover:bg-muted"
            >
              <span>{activeCinema.detailLabel}</span>
              <ArrowUpRight className="size-3.5 text-brand-strong" />
            </a>
          </div>
        </article>

        {/* ================================================================
            TILE 2: LiveSub — Iconic GlassCard(live) over Moving Vivid Pills + Switches
            ================================================================ */}
        <article
          id="work-livesub-translator"
          className="relative flex flex-col justify-between rounded-[28px] border border-border bg-stage p-5 scroll-mt-24 sm:p-6"
        >
          {/* Clipped background container for the 40px grid so Switches aren't clipped */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
          >
            <div className="stage-grid absolute inset-0" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-lg border border-border bg-surface text-brand-strong">
                  <Subtitles className="size-4" />
                </span>
                <span className="font-mono text-[11px] tracking-[0.04em] text-muted-foreground uppercase">
                  Desktop Utility
                </span>
                <MicroBadge badge="New" />
              </div>
              <span className="font-mono text-[11px] text-faint">Win11 · sherpa-onnx</span>
            </div>

            <h3 className="mt-2.5 text-[18px] font-semibold tracking-[-0.015em] text-foreground">
              LiveSub · 实时悬浮字幕翻译器
            </h3>
            <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
              单应用回环抓音 + 本地 Parakeet-TDT ASR + 上下文大模型翻译，透明鼠标穿透置顶并导出{' '}
              <code className="rounded border border-border bg-surface px-1 py-[1px] font-mono text-[11.5px] text-foreground">
                .srt
              </code>
              。
            </p>
          </div>

          {/* Iconic liquidglass.onemorethink.dev Stage: Moving Color Pills behind WebGL2 GlassCard(live) */}
          <div className="relative z-10 my-5 flex min-h-[196px] items-center justify-center overflow-hidden rounded-[22px] border border-border bg-surface/65 p-4 dark:bg-[#0d0e10]">
            {/* Real DOM moving colorful pill rows (refracted live every frame by GlassCard!) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col justify-between overflow-hidden py-3"
            >
              <div className="ae-pill-row-a flex items-center gap-3 px-2">
                <div className="h-9 w-28 shrink-0 rounded-full bg-[#3291ff]" />
                <div className="h-9 w-24 shrink-0 rounded-full bg-[#f97316]" />
                <div className="h-9 w-32 shrink-0 rounded-full bg-[#10b981]" />
                <div className="h-9 w-24 shrink-0 rounded-full bg-[#ec4899]" />
              </div>
              <div className="ae-pill-row-b flex items-center gap-3 px-4">
                <div className="h-10 w-32 shrink-0 rounded-full bg-[#6366f1]" />
                <div className="h-10 w-28 shrink-0 rounded-full bg-[#06b6d4]" />
                <div className="h-10 w-28 shrink-0 rounded-full bg-[#f59e0b]" />
                <div className="h-10 w-24 shrink-0 rounded-full bg-[#ef4444]" />
              </div>
              <div className="ae-pill-row-a flex items-center gap-3 px-1">
                <div className="h-9 w-24 shrink-0 rounded-full bg-[#14b8a6]" />
                <div className="h-9 w-36 shrink-0 rounded-full bg-[#3b82f6]" />
                <div className="h-9 w-24 shrink-0 rounded-full bg-[#a855f7]" />
                <div className="h-9 w-28 shrink-0 rounded-full bg-[#f43f5e]" />
              </div>
            </div>

            {/* Real WebGL2 GlassCard refracting the animated colorful pills */}
            <GlassCard
              live
              blur={3.5}
              tint={theme === 'dark' ? 0.64 : 0.78}
              className="relative z-10 w-full rounded-[22px] p-4"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] opacity-75">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`size-1.5 rounded-full ${singleAppCapture ? 'bg-emerald-500' : 'bg-amber-500'}`}
                  />
                  <span>
                    {singleAppCapture ? 'Process Loopback · Chrome.exe' : 'WASAPI Global Loopback'}
                  </span>
                </span>
                <span>{activeSub.latency}</span>
              </div>

              <p className="mt-2.5 text-[12px] leading-snug font-medium opacity-75">
                {activeSub.en}
              </p>
              <p className="mt-1 text-[14px] leading-snug font-semibold">
                {activeSub.zh}
              </p>

              <div className="mt-2.5 flex items-center justify-between border-t border-current/10 pt-2 font-mono text-[10.5px] opacity-75">
                <span>
                  {clickThrough ? 'WS_EX_TRANSPARENT · 鼠标穿透' : '窗口可拖拽 · 固定置顶'}
                </span>
                <button
                  type="button"
                  onClick={() => setSubIdx((prev) => (prev + 1) % LIVESUB_SAMPLES.length)}
                  className="cursor-pointer underline decoration-current/40 underline-offset-2 hover:opacity-100"
                >
                  下一句 ↻
                </button>
              </div>
            </GlassCard>
          </div>

          {/* Real Liquid Glass Switch Controls (overflow-visible so WebGL lens canvas never clips) */}
          <div className="relative z-20 flex flex-col gap-3 overflow-visible pt-1">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/80 px-3.5 py-2.5">
              <Switch
                checked={clickThrough}
                onChange={(next) => {
                  setClickThrough(next);
                  window.__aeAudio?.play('toggle');
                }}
                theme={theme}
                size="sm"
                label="Win32 鼠标穿透模式"
                description="置顶不遮挡底部点击操作"
              />
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface/80 px-3.5 py-2.5">
              <Switch
                checked={singleAppCapture}
                onChange={(next) => {
                  setSingleAppCapture(next);
                  window.__aeAudio?.play('toggle');
                }}
                theme={theme}
                size="sm"
                color="#10b981"
                label="Process Loopback 单应用抓音"
                description="仅采集指定进程音频流"
              />
            </div>
          </div>
        </article>

        {/* ================================================================
            TILE 3: Glass Optics & APS Lab — Live Blur RangeSlider + GlassActionButton
            ================================================================ */}
        <article
          id="live-demos"
          className="relative flex flex-col justify-between rounded-[28px] border border-border bg-stage p-5 scroll-mt-24 sm:p-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
          >
            <div className="stage-grid absolute inset-0" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex size-7 items-center justify-center rounded-lg border border-border bg-surface text-brand-strong">
                  <SlidersHorizontal className="size-4" />
                </span>
                <span className="font-mono text-[11px] tracking-[0.04em] text-muted-foreground uppercase">
                  Glass Optics &amp; APS Lab
                </span>
                <MicroBadge badge="Live" />
              </div>
              <span className="font-mono text-[11px] text-faint">blur={glassBlur}px</span>
            </div>

            <h3 className="mt-2.5 text-[18px] font-semibold tracking-[-0.015em] text-foreground">
              实时光学调参 · 脱敏自检与在线实验室
            </h3>
            <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
              拖动下方液态玻璃滑块实时调节卡片 WebGL2 雾化模糊（0–20px），或触发合并液滴按钮执行全站隐私脱敏校验。
            </p>
          </div>

          {/* Interactive Optics Preview Card over Crisp Geometric Color Bars */}
          <div className="relative z-10 my-5 overflow-hidden rounded-[22px] border border-border bg-surface/65 p-4 dark:bg-[#0d0e10]">
            {/* Crisp high-contrast real DOM geometric stripes so blur 0->20px is unmistakable */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-around px-3 py-4"
            >
              <div className="h-full w-6 rounded-full bg-[#3291ff]" />
              <div className="h-full w-6 rounded-full bg-[#06b6d4]" />
              <div className="h-full w-6 rounded-full bg-[#10b981]" />
              <div className="h-full w-6 rounded-full bg-[#f59e0b]" />
              <div className="h-full w-6 rounded-full bg-[#ec4899]" />
              <div className="h-full w-6 rounded-full bg-[#6366f1]" />
            </div>

            <GlassCard
              blur={glassBlur}
              tint={theme === 'dark' ? 0.54 : 0.66}
              className="relative z-10 rounded-[20px] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold">
                  <ShieldCheck className="size-3.5 text-brand-strong" />
                  <span>Fail-Closed 脱敏门禁</span>
                </span>
                <span className="font-mono text-[11px] opacity-75">
                  {auditCount > 0 ? `已校验 ${auditCount} 次` : '16 作品 · 25 图集'}
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-3">
                <GlassActionButton
                  material="tinted"
                  size="sm"
                  className="bg-neutral-900 text-white dark:bg-[#3291FF] dark:text-white"
                  pendingLabel="校验中…"
                  successLabel="0 敏感词 · 通过"
                  resetAfter={4500}
                  onAction={runPrivacySelfCheck}
                >
                  执行全站脱敏自检
                </GlassActionButton>
              </div>
            </GlassCard>
          </div>

          {/* Live WebGL2 RangeSlider + Direct Lab Launch CTAs */}
          <div className="relative z-20 flex flex-col gap-4 overflow-visible">
            <div className="overflow-visible rounded-2xl border border-border bg-surface/80 px-4 py-3">
              <RangeSlider
                value={glassBlur}
                onChange={setGlassBlur}
                min={0}
                max={20}
                step={1}
                size="sm"
                theme={theme}
                label="卡片玻璃雾化 · Blur (px)"
                showValue
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <GlassButton
                asChild
                material="tinted"
                size="sm"
                icon={<Cpu />}
                iconPosition="start"
                className="bg-[#0a6cff] text-white dark:bg-[#3291FF]"
              >
                <a href="/demos/aps-replay/">启动 APS 排程回放</a>
              </GlassButton>

              <GlassButton
                asChild
                material="clear"
                size="sm"
                tint={0.35}
                icon={<ArrowUpRight />}
              >
                <a href="/demos/pmo-viewer/">打开离线 PMO 甘特</a>
              </GlassButton>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default BentoShowcase;
