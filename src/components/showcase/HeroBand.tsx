import { useState } from 'react';
import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { GlassBadge, GlassButton, GlassSlideToConfirm } from '@/components/liquid-glass';

export function HeroBand() {
  const [explored, setExplored] = useState(false);

  const handleSlideConfirm = async () => {
    window.__aeAudio?.play('collapse');
    await new Promise((resolve) => setTimeout(resolve, 420));
    setExplored(true);
    const target = document.getElementById('recent-drops');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="w-full border-b border-rail bg-background scroll-mt-16">
      <div className="rail-shell px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">
        <i aria-hidden="true" className="rivet rivet-tl" />
        <i aria-hidden="true" className="rivet rivet-tr" />
        <i aria-hidden="true" className="rivet rivet-bl" />
        <i aria-hidden="true" className="rivet rivet-br" />

        {/* Editorial Headline Header */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-[11.5px] tracking-[0.04em] text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <span className="size-1.5 rounded-full bg-brand" />
            <span>Afterentropy · v3.0 · 2026.12</span>
          </div>

          <h1 className="mt-5 font-display text-[32px] leading-[1.15] font-normal tracking-[-0.025em] text-foreground sm:text-[44px] lg:text-[52px]">
            熵增之后，把混沌折射成秩序。
          </h1>

          <p className="mt-3.5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-[16.5px]">
            工业供应链 APS 顾问 × AI 影视导演 × 独立工具与新国潮品牌实验者
          </p>
        </div>

        {/* Flagship Liquid Glass Optical Hero Stage */}
        <div className="relative mt-8 overflow-hidden rounded-[28px] border border-border bg-stage sm:mt-10">
          {/* Real DOM colorful optical pill bands (no pseudo-elements, no CSS rotate) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Upper optical spectrum pills */}
            <div
              className="absolute top-[11%] left-[5%] h-14 w-44 rounded-full opacity-80 dark:opacity-55 sm:w-56"
              style={{ background: 'linear-gradient(90deg, #3291ff 0%, #60a5fa 55%, #818cf8 100%)' }}
            />
            <div
              className="absolute top-[15%] right-[6%] h-12 w-36 rounded-full opacity-75 dark:opacity-50 sm:w-48"
              style={{ background: 'linear-gradient(90deg, #f97316 0%, #fb7185 100%)' }}
            />
            {/* Center chromatic bands positioned right behind SlideToConfirm & CTAs */}
            <div
              className="absolute top-[41%] left-[12%] h-16 w-[30%] rounded-full opacity-65 dark:opacity-40"
              style={{ background: 'linear-gradient(90deg, #0ea5e9 0%, #3291ff 50%, #6366f1 100%)' }}
            />
            <div
              className="absolute top-[43%] left-[38%] h-14 w-[28%] rounded-full opacity-60 dark:opacity-38"
              style={{ background: 'linear-gradient(90deg, #10b981 0%, #2dd4bf 55%, #38bdf8 100%)' }}
            />
            <div
              className="absolute top-[40%] right-[10%] h-16 w-[26%] rounded-full opacity-65 dark:opacity-42"
              style={{ background: 'linear-gradient(90deg, #f59e0b 0%, #ec4899 100%)' }}
            />
            {/* Lower subtle horizon strips */}
            <div
              className="absolute bottom-[13%] left-[18%] h-10 w-52 rounded-full opacity-55 dark:opacity-35 sm:w-72"
              style={{ background: 'linear-gradient(90deg, #6366f1 0%, #3291ff 55%, #06b6d4 100%)' }}
            />
            <div
              className="absolute right-[16%] bottom-[14%] h-10 w-44 rounded-full opacity-55 dark:opacity-35 sm:w-64"
              style={{ background: 'linear-gradient(90deg, #14b8a6 0%, #f59e0b 100%)' }}
            />
            {/* Soft veil so typography & dark/light contrast stay razor sharp while keeping rich refraction */}
            <div className="absolute inset-0 bg-[#ececee]/58 dark:bg-[#121315]/64" />
          </div>

          {/* Real DOM 40px architectural grid above veil so WebGL2 dom-snapshot refracts crisp lines */}
          <div aria-hidden="true" className="stage-grid pointer-events-none absolute inset-0" />

          {/* Floating Real WebGL2 Flowing Badge */}
          <div className="relative z-10 flex items-center justify-between px-5 pt-4 sm:px-7 sm:pt-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
              <Sparkles className="size-3.5 text-brand-strong" />
              <span>WEBGL2 LIQUID GLASS STAGE · REAL-TIME REFRACTION</span>
            </div>
            <GlassBadge className="bg-[#3291FF] text-white" speed={0.38}>
              New
            </GlassBadge>
          </div>

          {/* Centerpiece Interactive Glass Controls */}
          <div className="relative z-10 flex flex-col items-center px-5 pt-7 pb-8 sm:px-8 sm:pt-9 sm:pb-10">
            <div className="w-full max-w-[360px]">
              <GlassSlideToConfirm
                size="lg"
                mirror
                resetAfter={2800}
                pendingLabel="正在折射进入…"
                successLabel="已定位至 2026 新作展厅"
                fillClassName="bg-[#3291FF] text-white"
                onConfirm={handleSlideConfirm}
                className="w-full"
              >
                滑动探索 2026 作品集
              </GlassSlideToConfirm>
            </div>

            {/* Crisp confirmation feedback */}
            <div className="mt-3 min-h-[20px] font-mono text-[11.5px] text-muted-foreground">
              {explored ? (
                <span className="inline-flex items-center gap-1.5 text-brand-strong">
                  <span className="size-1.5 rounded-full bg-brand-strong" />
                  折射完成 · 已定位至 2026.12 最新上架展台
                </span>
              ) : (
                <span>拖动液态玻璃滑块至终点，或直接进入在线实验室与作品库</span>
              )}
            </div>

            {/* Paired WebGL2 GlassButton CTAs */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <GlassButton
                asChild
                material="tinted"
                size="lg"
                icon={<ArrowRight />}
                className="bg-[#0a6cff] text-white dark:bg-[#3291FF] dark:text-white"
              >
                <a href="/demos/aps-replay/">体验 APS 排程回放</a>
              </GlassButton>

              <GlassButton
                asChild
                material="clear"
                size="lg"
                icon={<Layers />}
                iconPosition="start"
                tint={0.32}
              >
                <a href="/works/">浏览全部 16 项作品</a>
              </GlassButton>
            </div>
          </div>

          {/* Bottom Architectural Spec Strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface/65 px-5 py-2.5 font-mono text-[11px] text-muted-foreground backdrop-blur-md sm:px-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <Compass className="size-3 text-brand-strong" />
                <span>4 项老字号包装全案</span>
              </span>
              <span>·</span>
              <span>2 项零后端在线实验室</span>
              <span>·</span>
              <span>6 项 12 月全新上架</span>
            </div>
            <button
              type="button"
              onClick={() => window.__aePalette?.open('cmd')}
              className="press cursor-pointer rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] text-foreground transition-colors hover:border-border-strong hover:bg-muted"
            >
              ⌘K 检索全站
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBand;
