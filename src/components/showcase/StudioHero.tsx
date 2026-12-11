import { useState } from 'react';
import { ArrowUpRight, Expand, Play } from 'lucide-react';
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass';
import { METRICS } from '@/data/siteData';
import { openSiteModal, triggerGlassRefresh } from './useSiteTheme';

type ShowreelKey = 'leica' | 'daoxiangcun' | 'kungfupunk';

interface ShowreelSlide {
  key: ShowreelKey;
  index: string;
  tabLabel: string;
  discipline: string;
  title: string;
  specs: string;
  image: string;
  actionType: 'video' | 'image';
  actionSrc: string;
  actionLabel: string;
  modalTitle: string;
}

const SHOWREEL_SLIDES: Record<ShowreelKey, ShowreelSlide> = {
  leica: {
    key: 'leica',
    index: '01 / 03',
    tabLabel: '雨夜东京 · 徕卡短片',
    discipline: 'CINEMA · 2026',
    title: '《雨夜东京》徕卡复古商业大片',
    specs: 'Blender 4.5 光追 × MiniMax H3 33B · 16.5s 原生立体声',
    image: '/images/leica-hero.webp',
    actionType: 'video',
    actionSrc: '/media/leica-directors-cut.mp4',
    actionLabel: '播放成片',
    modalTitle: '《雨夜东京》徕卡复古商业大片（16.5s · 1080p 原生立体声）',
  },
  daoxiangcun: {
    key: 'daoxiangcun',
    index: '02 / 03',
    tabLabel: '稻香村 · 朱砂御膳',
    discipline: 'PACKAGING · 1773',
    title: '稻香村 · 朱砂御膳双门礼匣',
    specs: '无磁如意云头纸扣 · 2×2 博古内屉 · 1:1 SVG 工程刀版',
    image: '/images/pkg-daoxiangcun.webp',
    actionType: 'image',
    actionSrc: '/images/pkg-daoxiangcun-open.webp',
    actionLabel: '双开结构',
    modalTitle: '稻香村 · 朱砂御膳双门礼匣（双开博古架结构对照）',
  },
  kungfupunk: {
    key: 'kungfupunk',
    index: '03 / 03',
    tabLabel: '功夫朋克 · 电影预演',
    discipline: 'PREVIS · 2026',
    title: '《功夫朋克》反形式主义电影预演',
    specs: '巨构黄铜印匣锚点 · Blender 24fps 8s 白模动作预演',
    image: '/images/kungfupunk-hero.webp',
    actionType: 'video',
    actionSrc: '/media/kungfupunk-clay.mp4',
    actionLabel: '播放预演',
    modalTitle: '《功夫朋克》AI 电影白模动作预演（8s · 24fps）',
  },
};

const DISCIPLINE_ANCHORS = [
  { num: '01', label: '老字号包装', href: '#chapter-packaging' },
  { num: '02', label: '影像制片', href: '#chapter-cinema' },
  { num: '03', label: '软件与排程', href: '#chapter-systems' },
  { num: '04', label: '器物与专栏', href: '#chapter-objects' },
] as const;

export function StudioHero() {
  const [activeKey, setActiveKey] = useState<ShowreelKey>('leica');
  const slide = SHOWREEL_SLIDES[activeKey];

  const handleSlideChange = (next: ShowreelKey) => {
    setActiveKey(next);
    window.__aeAudio?.play('tick');
    triggerGlassRefresh();
  };

  return (
    <section id="hero" className="w-full bg-background scroll-mt-16">
      {/* Upper Band: Asymmetric Editorial Split + Living Showreel Plinth */}
      <div className="w-full border-b border-rail">
        <div className="rail-shell px-6 py-12 sm:px-10 md:py-16 lg:px-12">
          <i aria-hidden="true" className="rivet rivet-tl" />
          <i aria-hidden="true" className="rivet rivet-tr" />
          <i aria-hidden="true" className="rivet rivet-bl" />
          <i aria-hidden="true" className="rivet rivet-br" />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column (5 cols): Studio Statement & CTAs */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
                <span className="size-1.5 rounded-full bg-foreground/75" />
                <span>AFTERENTROPY — STUDIO OF KIZTY</span>
              </div>

              <h1 className="mt-4 font-display text-[30px] leading-[1.16] font-normal tracking-[-0.028em] text-foreground sm:text-[38px] xl:text-[42px]">
                在混沌的业务与影像里，建立秩序。
              </h1>

              <p className="mt-4 text-[15px] leading-[1.78] text-muted-foreground sm:text-[15.5px]">
                横跨工业供应链 APS 排程建模、AI 影视全流程制片、原生桌面工具与老字号结构包装设计。拒绝概念空谈，只交付可验证的系统与器物。
              </p>

              {/* Refined WebGL2 GlassButton CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <GlassButton
                  asChild
                  material="tinted"
                  size="lg"
                  icon={<ArrowUpRight />}
                  className="bg-[#141518] text-white dark:bg-[#26282e] dark:text-white"
                >
                  <a href="/works/">浏览全部作品 (16)</a>
                </GlassButton>

                <GlassButton
                  asChild
                  material="clear"
                  size="lg"
                  tint={0.38}
                >
                  <a href="/demos/aps-replay/">体验排程回放器</a>
                </GlassButton>
              </div>

              {/* Quiet Discipline Anchor Index */}
              <nav
                aria-label="工作室章节索引"
                className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-rail pt-5 font-mono text-[12px] text-muted-foreground"
              >
                {DISCIPLINE_ANCHORS.map((item, idx) => (
                  <span key={item.num} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true" className="text-border-strong">·</span>}
                    <a
                      href={item.href}
                      className="group inline-flex items-baseline gap-1.5 transition-colors hover:text-foreground"
                    >
                      <span className="text-[11px] text-faint transition-colors group-hover:text-foreground">
                        {item.num}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </span>
                ))}
              </nav>
            </div>

            {/* Right Column (7 cols): Matte Architectural Plinth + Optical Glass Lens */}
            <div className="lg:col-span-7">
              <div className="rounded-[28px] border border-border bg-stage p-3 md:p-4">
                {/* Quiet Top Bar with Understated WebGL2 GlassTabs */}
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="max-w-full overflow-x-auto">
                    <GlassTabs<ShowreelKey>
                      aria-label="切换代表作展映"
                      value={activeKey}
                      onValueChange={handleSlideChange}
                      size="sm"
                      options={[
                        { value: 'leica', label: SHOWREEL_SLIDES.leica.tabLabel },
                        { value: 'daoxiangcun', label: SHOWREEL_SLIDES.daoxiangcun.tabLabel },
                        { value: 'kungfupunk', label: SHOWREEL_SLIDES.kungfupunk.tabLabel },
                      ]}
                    />
                  </div>

                  <div className="hidden items-center gap-2 font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase sm:inline-flex">
                    <span>{slide.discipline}</span>
                    <span>·</span>
                    <span>{slide.index}</span>
                  </div>
                </div>

                {/* Full-Bleed Crisp 16:10 Artwork Viewport */}
                <div className="dark relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-black/10 bg-[#08090a] dark:border-white/10">
                  <img
                    key={slide.image}
                    src={slide.image}
                    alt={slide.title}
                    onLoad={triggerGlassRefresh}
                    className="size-full object-cover transition-transform duration-700"
                  />

                  {/* Subtle optical edge vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(8,9,10,0.62) 0%, rgba(8,9,10,0.18) 55%, transparent 100%)',
                    }}
                  />

                  {/* Real WebGL2 GlassCard floating over and refracting the real artwork */}
                  <div className="absolute inset-x-3 bottom-3 z-10 sm:inset-x-4 sm:bottom-4">
                    <GlassCard
                      blur={4}
                      tint={0.58}
                      className="rounded-[18px] px-4 py-3 text-white sm:px-5 sm:py-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-[14.5px] font-medium tracking-[-0.01em] text-white sm:text-[15.5px]">
                            {slide.title}
                          </div>
                          <div className="mt-0.5 truncate font-mono text-[11px] text-white/72 sm:text-[11.5px]">
                            {slide.specs}
                          </div>
                        </div>

                        <GlassButton
                          material="clear"
                          size="sm"
                          tint={0.28}
                          icon={
                            slide.actionType === 'video' ? (
                              <Play className="size-3 fill-current" />
                            ) : (
                              <Expand className="size-3" />
                            )
                          }
                          iconPosition="start"
                          onClick={() =>
                            openSiteModal(slide.actionType, slide.actionSrc, slide.modalTitle)
                          }
                        >
                          {slide.actionLabel}
                        </GlassButton>
                      </div>
                    </GlassCard>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Band: Quiet 4-Cell Architectural Index Bar */}
      <div className="w-full border-b border-rail">
        <div className="rail-shell">
          <i aria-hidden="true" className="rivet rivet-bl" />
          <i aria-hidden="true" className="rivet rivet-br" />

          <div className="grid grid-cols-1 divide-y divide-rail sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`px-6 py-6 sm:px-8 sm:py-7 lg:px-8 ${
                  idx % 2 === 1 ? 'sm:border-l sm:border-rail' : ''
                } ${idx >= 2 ? 'sm:border-t sm:border-rail lg:border-t-0' : ''} ${
                  idx > 0 ? 'lg:border-l lg:border-rail' : ''
                }`}
              >
                <div className="font-mono text-[10.5px] tracking-[0.1em] text-faint uppercase">
                  0{idx + 1} / SPEC
                </div>
                <div className="mt-2 font-display text-[26px] leading-none font-normal tracking-[-0.025em] text-foreground tabular-nums sm:text-[28px]">
                  {metric.value}
                </div>
                <div className="mt-2.5 text-[13.5px] font-medium text-foreground">
                  {metric.label}
                </div>
                <p className="m-0 mt-1 text-[12px] leading-relaxed text-muted-foreground">
                  {metric.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudioHero;
