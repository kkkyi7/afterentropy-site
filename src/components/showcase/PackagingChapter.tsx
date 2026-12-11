import { useState } from 'react';
import { ArrowUpRight, Expand, Layers } from 'lucide-react';
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassTabs,
} from '@/components/liquid-glass';
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover';
import { PACKAGING_SERIES, type PackagingBrand } from '@/data/siteData';
import { openSiteModal, triggerGlassRefresh } from './useSiteTheme';

type BrandId = (typeof PACKAGING_SERIES)[number]['id'];
type ViewMode = 'closed' | 'open';

const CRAFT_DIE_SPECS: Record<
  BrandId,
  { stock: string; finish: string; lock: string; deliverable: string }
> = {
  daoxiangcun: {
    stock: '350g 特种棉纤触感卡 + 1200g 高密度灰板裱糊',
    finish: '宫墙朱砂专色满版哑油 · 泥金烫印 · 植物纤维素拱窗',
    lock: '如意云头双插舌纯纸扣（0 磁铁、0 塑胶）',
    deliverable: '1:1 刀线/压痕分层 SVG 矢量刀版 + 5 款同源文创延展',
  },
  wufangzhai: {
    stock: '380g 原浆竹纤本色牛皮卡（FSC 可回收认证）',
    finish: '箬叶深绿大豆油墨套印 · 模切菱形可降解透明窗',
    lock: '一体折棱自动锁底 + X 型对角风车防撞内托（零胶水成型）',
    deliverable: '外提笼 + 等腰直角三角柱单盒（92%+ 密铺率）全套 SVG 刀版',
  },
  shendacheng: {
    stock: '350g 宋韵微涂雅白艺术卡 + 防油食品级内托卡',
    finish: '艾草青绿专色柔印 · Ø76mm 园林月洞镂空视窗',
    lock: '双层 T 翼穿槽免胶承重提梁 + 侧抽四格防压滑屉',
    deliverable: '提梁外匣 + 四格分味内屉 1:1 可打样 SVG 矢量工程图',
  },
  dabaitu: {
    stock: '400g 高挺度食品级白卡（单张一体模切成型）',
    finish: '克莱因蓝与复古朱红高饱和专色印制 · 跃动白兔镂空窗',
    lock: '立体双兔耳护手互锁折舌 + 底部四翼自动咬合锁底',
    deliverable: '免手提袋一体提篮刀版 + 四色波普斜纹内盒 SVG 矩阵',
  },
};

export function PackagingChapter() {
  const [brandId, setBrandId] = useState<BrandId>(PACKAGING_SERIES[0].id);
  const [daoxiangcunView, setDaoxiangcunView] = useState<ViewMode>('closed');

  const brand: PackagingBrand =
    PACKAGING_SERIES.find((item) => item.id === brandId) ?? PACKAGING_SERIES[0];
  const craftSpec = CRAFT_DIE_SPECS[brand.id] ?? CRAFT_DIE_SPECS.daoxiangcun;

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
      id="chapter-packaging"
      className="relative w-full border-b border-rail bg-background scroll-mt-16"
    >
      {/* Alias anchors so existing deep links (#packaging-series / #packaging) resolve seamlessly */}
      <span
        id="packaging-series"
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-0"
      />
      <span
        id="packaging"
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
              01 / BRAND &amp; STRUCTURAL PACKAGING
            </div>
            <h2 className="mt-2 font-display text-[26px] leading-[1.2] font-normal tracking-[-0.025em] text-foreground sm:text-[32px]">
              老字号新国潮品牌与纸结构全案
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.72] text-muted-foreground sm:text-[15px]">
              从视觉体系重构到无磁免胶毫米级工程刀版——为四大中华老字号建立兼具东方器物秩序与工业量产可行性的礼盒体系。
            </p>
          </div>

          <a
            href="/works/#work-guochao-packaging"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>完整四部曲档案</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        {/* Spacious Matte Gallery Plinth */}
        <div className="mt-8 rounded-[28px] border border-border bg-stage p-4 md:mt-10 md:p-7">
          {/* Top Bar: WebGL2 GlassTabs across 4 Heritage Brands */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="max-w-full overflow-x-auto pb-0.5">
              <GlassTabs<BrandId>
                aria-label="切换老字号包装全案"
                value={brandId}
                onValueChange={handleBrandChange}
                size="md"
                options={PACKAGING_SERIES.map((item) => {
                  const yearOnly = item.era.split(' · ')[0];
                  return {
                    value: item.id,
                    label: (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="size-2 rounded-full border border-black/10 dark:border-white/15"
                          style={{ backgroundColor: item.palette[0]?.hex }}
                        />
                        <span>
                          {item.brand} · {yearOnly}
                        </span>
                      </span>
                    ),
                  };
                })}
              />
            </div>

            <div className="font-mono text-[11px] tracking-[0.06em] text-faint">
              {brand.era} — {brand.styleTag}
            </div>
          </div>

          {/* 12-Col Exhibition Grid: Studio Photography + Craft Spec Sheet */}
          <div className="mt-5 grid grid-cols-1 items-center gap-6 md:mt-6 lg:grid-cols-12 lg:gap-8">
            {/* Left (7 cols): Crisp Studio Photography Frame */}
            <div className="flex flex-col gap-3.5 lg:col-span-7">
              <div className="group relative overflow-hidden rounded-[22px] border border-border bg-surface">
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
                    onLoad={triggerGlassRefresh}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.018]"
                  />
                  <span className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/58 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                    <Expand className="size-3" />
                    <span>点击审阅大图</span>
                  </span>
                </button>
              </div>

              {/* Liquid Glass Control Bar: View Switcher + Lightbox Action */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                {hasSecondary ? (
                  <>
                    <GlassTabs<ViewMode>
                      aria-label="切换稻香村闭合礼匣与双开博古架视图"
                      value={daoxiangcunView}
                      onValueChange={(next) => {
                        setDaoxiangcunView(next);
                        window.__aeAudio?.play('tick');
                        triggerGlassRefresh();
                      }}
                      size="sm"
                      options={[
                        { value: 'closed', label: '闭合礼匣' },
                        { value: 'open', label: '双开博古架' },
                      ]}
                    />
                    <GlassButtonGroup aria-label="包装检视操作" material="clear" size="sm" tint={0.42}>
                      <GlassButtonGroupItem
                        onClick={() => openSiteModal('image', activeImage, activeModalTitle)}
                      >
                        <Expand />
                        <span>高清检视</span>
                      </GlassButtonGroupItem>
                      <GlassButtonGroupSeparator />
                      <GlassButtonGroupItem asChild>
                        <a href="/works/#work-guochao-packaging">完整图集</a>
                      </GlassButtonGroupItem>
                    </GlassButtonGroup>
                  </>
                ) : (
                  <>
                    <span className="font-mono text-[11.5px] text-muted-foreground">
                      零磁铁免胶成型 · 1:1 可打样矢量 SVG 工程刀版
                    </span>
                    <GlassButtonGroup aria-label="包装检视操作" material="clear" size="sm" tint={0.42}>
                      <GlassButtonGroupItem
                        onClick={() => openSiteModal('image', activeImage, activeModalTitle)}
                      >
                        <Expand />
                        <span>高清检视</span>
                      </GlassButtonGroupItem>
                      <GlassButtonGroupSeparator />
                      <GlassButtonGroupItem asChild>
                        <a href="/works/#work-guochao-packaging">完整图集</a>
                      </GlassButtonGroupItem>
                    </GlassButtonGroup>
                  </>
                )}
              </div>
            </div>

            {/* Right (5 cols): Architectural Craft Spec Sheet */}
            <div className="rounded-[22px] border border-border bg-surface p-5 sm:p-6 lg:col-span-5">
              <div className="font-mono text-[11px] tracking-[0.06em] text-faint">
                {brand.era} · {brand.styleTag}
              </div>

              <h3 className="mt-2 font-display text-[22px] leading-snug font-normal tracking-[-0.02em] text-foreground sm:text-[24px]">
                {brand.brand} · {brand.title}
              </h3>

              <p className="mt-2.5 text-[13.5px] leading-[1.72] text-muted-foreground">
                {brand.summary}
              </p>

              {/* Mineral / Heritage Color Swatches */}
              <div className="mt-5 border-t border-rail pt-4">
                <div className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                  HERITAGE PALETTE · 传统矿物与植物专色
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {brand.palette.map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="flex items-center gap-2.5 rounded-xl border border-border bg-muted/45 px-2.5 py-2"
                    >
                      <span
                        className="size-6 shrink-0 rounded-lg border border-black/10 dark:border-white/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <div className="truncate text-[12px] font-medium text-foreground">
                          {swatch.name}
                        </div>
                        <div className="font-mono text-[10.5px] text-faint">{swatch.hex}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Box Structure & Millimeter Dimensions */}
              <div className="mt-4 space-y-3 border-t border-rail pt-4 text-[12.5px]">
                <div>
                  <div className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                    STRUCTURAL CRAFT · 盒型结构工艺
                  </div>
                  <p className="m-0 mt-1 leading-relaxed text-foreground">{brand.structure}</p>
                </div>
                <div>
                  <div className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                    DIMENSIONS · 成型毫米尺寸
                  </div>
                  <p className="m-0 mt-1 font-mono text-[12px] text-foreground">
                    {brand.dimensions}
                  </p>
                </div>
              </div>

              {/* 4-Flavor Matrix + Real GlassPopover Die-line Spec Inspector */}
              <div className="mt-4 border-t border-rail pt-4">
                <div className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                  FLAVOR MATRIX · 四口味单品矩阵
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {brand.flavors.map((flavor) => (
                    <span
                      key={flavor}
                      className="inline-flex items-center rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[12px] text-foreground"
                    >
                      {flavor}
                    </span>
                  ))}
                </div>

                {/* Morphing Liquid Glass Popover for Print & Die-line Craft Specs */}
                <div className="mt-4 flex items-center justify-between gap-2 pt-1">
                  <GlassPopover tempo="quick" from="bottom">
                    <GlassPopoverTrigger className="h-9 px-4 text-[12.5px]">
                      <Layers />
                      <span>审阅印前与刀版参数</span>
                    </GlassPopoverTrigger>
                    <GlassPopoverContent over="edge" side="top" align="start" className="w-80">
                      <GlassPopoverTitle>{brand.brand} · 量产刀版与印前规范</GlassPopoverTitle>
                      <GlassPopoverDescription>
                        无磁免胶工程打样交付清单
                      </GlassPopoverDescription>
                      <div className="space-y-2 rounded-2xl bg-current/[0.05] p-3 text-[12px] leading-relaxed">
                        <div>
                          <span className="font-mono text-[10.5px] opacity-60">纸张基材 · </span>
                          <span>{craftSpec.stock}</span>
                        </div>
                        <div>
                          <span className="font-mono text-[10.5px] opacity-60">表面工艺 · </span>
                          <span>{craftSpec.finish}</span>
                        </div>
                        <div>
                          <span className="font-mono text-[10.5px] opacity-60">锁扣结构 · </span>
                          <span>{craftSpec.lock}</span>
                        </div>
                        <div>
                          <span className="font-mono text-[10.5px] opacity-60">工程交付 · </span>
                          <span>{craftSpec.deliverable}</span>
                        </div>
                      </div>
                      <GlassPopoverClose variant="quiet" className="h-9 text-[12.5px]">
                        收起参数卡
                      </GlassPopoverClose>
                    </GlassPopoverContent>
                  </GlassPopover>

                  <span className="font-mono text-[11px] text-faint">SVG 1:1 矢量</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PackagingChapter;
