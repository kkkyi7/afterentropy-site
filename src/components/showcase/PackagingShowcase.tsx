import { useState } from 'react';
import { Expand, Package, Ruler, Sparkles } from 'lucide-react';
import { GlassBadge, GlassButton, GlassTabs } from '@/components/liquid-glass';
import { PACKAGING_SERIES, type PackagingBrand } from '@/data/siteData';
import { MicroBadge, openSiteModal, triggerGlassRefresh } from './useSiteTheme';

type BrandId = (typeof PACKAGING_SERIES)[number]['id'];
type ViewMode = 'closed' | 'open';

export function PackagingShowcase() {
  const [brandId, setBrandId] = useState<BrandId>(PACKAGING_SERIES[0].id);
  const [daoxiangcunView, setDaoxiangcunView] = useState<ViewMode>('closed');

  const brand: PackagingBrand =
    PACKAGING_SERIES.find((item) => item.id === brandId) ?? PACKAGING_SERIES[0];

  const hasSecondary = Boolean(brand.secondaryImage);
  const showingOpen = hasSecondary && daoxiangcunView === 'open';
  const activeImage = showingOpen && brand.secondaryImage ? brand.secondaryImage : brand.image;
  const activeModalTitle = `${brand.brand} · ${brand.title}${showingOpen ? '（双开博古架结构对照）' : ''}`;

  const handleBrandChange = (next: BrandId) => {
    setBrandId(next);
    setDaoxiangcunView('closed');
    window.__aeAudio?.play('tick');
    triggerGlassRefresh();
  };

  return (
    <section
      id="packaging-series"
      className="relative scroll-mt-20 border-b border-rail px-5 py-9 sm:px-8 sm:py-11"
    >
      {/* Secondary alias anchor so both #packaging and #packaging-series resolve cleanly */}
      <span id="packaging" aria-hidden="true" className="pointer-events-none absolute -top-20 left-0" />

      {/* Section Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase">
            <span>02 · Brand &amp; Structural Packaging</span>
            <MicroBadge badge="New" />
          </div>
          <h2 className="mt-1.5 font-display text-[24px] leading-tight font-normal tracking-[-0.02em] text-foreground sm:text-[28px]">
            新国潮老字号品牌全案包装设计四部曲
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            稻香村、五芳斋、沈大成、大白兔四套原创视觉重构与无磁免胶纸结构全案，均同步交付毫米级可打样 SVG 工程刀版与四口味矩阵。
          </p>
        </div>
        <span className="font-mono text-[11.5px] text-faint">
          4 大老字号 · 无磁免胶结构 · SVG 刀版
        </span>
      </div>

      {/* Signature Stage Container */}
      <div className="relative overflow-hidden rounded-[28px] border border-border bg-stage p-4 sm:p-6">
        {/* Dynamic brand-palette real DOM optical ribbons behind grid */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute -top-8 left-[8%] h-24 w-64 rounded-full opacity-35 transition-colors duration-500 dark:opacity-25"
            style={{ background: brand.palette[0]?.hex ?? '#A62C2B' }}
          />
          <div
            className="absolute right-[10%] -bottom-8 h-24 w-64 rounded-full opacity-35 transition-colors duration-500 dark:opacity-25"
            style={{ background: brand.palette[2]?.hex ?? '#234B6E' }}
          />
          <div className="absolute inset-0 bg-[#ececee]/68 dark:bg-[#121315]/74" />
        </div>
        <div aria-hidden="true" className="stage-grid pointer-events-none absolute inset-0" />

        {/* Brand Tabs Row */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="overflow-x-auto pb-1">
            <GlassTabs<BrandId>
              aria-label="切换老字号包装全案"
              value={brandId}
              onValueChange={handleBrandChange}
              size="md"
              options={PACKAGING_SERIES.map((item) => ({
                value: item.id,
                label: (
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: item.palette[0]?.hex }}
                    />
                    <span>{item.brand}</span>
                    <span className="hidden font-mono text-[10.5px] opacity-60 sm:inline">
                      {item.era.split(' · ')[0]}
                    </span>
                  </span>
                ),
              }))}
            />
          </div>

          <GlassBadge
            className="w-20 bg-[#3291FF] text-white"
            speed={0.35}
            tint={0.85}
          >
            {brand.brand}
          </GlassBadge>
        </div>

        {/* 2-Column Visual + Spec Layout */}
        <div className="relative z-10 mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1.12fr_0.88fr]">
          {/* Left: High-Res Packaging Visual + Lightbox + Secondary Open View Toggle */}
          <div className="flex flex-col gap-3">
            <div className="group relative overflow-hidden rounded-[22px] border border-border-strong bg-surface">
              <button
                type="button"
                onClick={() => openSiteModal('image', activeImage, activeModalTitle)}
                aria-label={`点击高清放大查看 ${activeModalTitle}`}
                className="relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-muted text-left"
              >
                <img
                  key={activeImage}
                  src={activeImage}
                  alt={activeModalTitle}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/62 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                  <Expand className="size-3" />
                  <span>点击高清放大</span>
                </span>
              </button>
            </div>

            {/* Secondary Structure View Switcher when 稻香村 is active */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-border bg-surface/85 px-3.5 py-2.5">
              {hasSecondary ? (
                <>
                  <span className="font-mono text-[11.5px] text-muted-foreground">
                    结构视角切换 · 稻香村双开对照
                  </span>
                  <GlassTabs<ViewMode>
                    aria-label="切换稻香村闭合与展开视图"
                    value={daoxiangcunView}
                    onValueChange={(next) => {
                      setDaoxiangcunView(next);
                      window.__aeAudio?.play('tick');
                    }}
                    size="sm"
                    options={[
                      { value: 'closed', label: '闭合礼匣' },
                      { value: 'open', label: '双开博古架' },
                    ]}
                  />
                </>
              ) : (
                <>
                  <span className="font-mono text-[11.5px] text-muted-foreground">
                    {brand.era} · {brand.styleTag}
                  </span>
                  <span className="font-mono text-[11px] text-faint">
                    同步交付 1:1 SVG 矢量刀版
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Right: Editorial Details, Hex Swatches, Specs, Flavors */}
          <div className="flex flex-col justify-between rounded-[22px] border border-border bg-surface/92 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
                <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-foreground">
                  {brand.era}
                </span>
                <span className="inline-flex items-center gap-1 text-brand-strong">
                  <Sparkles className="size-3" />
                  {brand.styleTag}
                </span>
              </div>

              <h3 className="mt-3 font-display text-[22px] leading-snug font-normal tracking-[-0.015em] text-foreground">
                {brand.brand} · {brand.title}
              </h3>

              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                {brand.summary}
              </p>

              {/* Real Hex Color Swatches */}
              <div className="mt-5">
                <div className="font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                  Brand Palette · 专色色标
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {brand.palette.map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="flex items-center gap-2.5 rounded-xl border border-border bg-muted/55 px-2.5 py-2"
                    >
                      <span
                        className="size-6 shrink-0 rounded-lg border border-black/10 shadow-inner dark:border-white/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <div className="truncate text-[12px] font-medium text-foreground">
                          {swatch.name}
                        </div>
                        <div className="font-mono text-[10.5px] text-muted-foreground">
                          {swatch.hex}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Structure & Dimensions Specs */}
              <div className="mt-4 space-y-2.5 rounded-2xl border border-border bg-muted/45 p-3.5 text-[12.5px]">
                <div className="flex items-start gap-2">
                  <Package className="mt-0.5 size-3.5 shrink-0 text-brand-strong" />
                  <div>
                    <span className="font-mono text-[10.5px] text-faint uppercase">结构工艺</span>
                    <p className="m-0 mt-0.5 leading-snug text-foreground">{brand.structure}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 border-t border-border pt-2.5">
                  <Ruler className="mt-0.5 size-3.5 shrink-0 text-brand-strong" />
                  <div>
                    <span className="font-mono text-[10.5px] text-faint uppercase">成型尺寸</span>
                    <p className="m-0 mt-0.5 font-mono text-[12px] text-foreground">
                      {brand.dimensions}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4-Flavor Pills */}
              <div className="mt-4">
                <div className="font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                  4-Flavor Matrix · 四口味单品矩阵
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {brand.flavors.map((flavor) => (
                    <span
                      key={flavor}
                      className="inline-flex items-center rounded-full border border-border bg-surface px-2.5 py-1 text-[12px] font-medium text-foreground"
                    >
                      {flavor}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <GlassButton
                material="clear"
                size="sm"
                tint={0.35}
                icon={<Expand />}
                iconPosition="start"
                onClick={() => openSiteModal('image', activeImage, activeModalTitle)}
              >
                高清大图预览
              </GlassButton>
              <a
                href="/works/#work-guochao-packaging"
                className="font-mono text-[12px] text-brand-strong hover:underline"
              >
                完整作品档案 →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PackagingShowcase;
