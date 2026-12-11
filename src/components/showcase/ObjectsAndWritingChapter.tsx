import { useState } from 'react';
import { ArrowUpRight, Expand, Play } from 'lucide-react';
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassTabs,
} from '@/components/liquid-glass';
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion';
import { ESSAYS, MANTRAS } from '@/data/siteData';
import { openSiteModal, triggerGlassRefresh } from './useSiteTheme';

type YuwenFrame = 'world' | 'gudu';

const YUWEN_GALLERY: Record<YuwenFrame, { src: string; title: string; label: string }> = {
  world: {
    src: '/images/yuwen-world.webp',
    title: '余温工坊 ·《茶雾陶土镇》三维世界观全景 KV',
    label: '茶雾陶土镇全景',
  },
  gudu: {
    src: '/images/yuwen-gudu.webp',
    title: '余温工坊 · 素陶生灵主角「咕嘟」潮玩定妆 KV',
    label: '主角「咕嘟」定妆',
  },
};

export function ObjectsAndWritingChapter() {
  const [yuwenFrame, setYuwenFrame] = useState<YuwenFrame>('world');
  const activeYuwen = YUWEN_GALLERY[yuwenFrame];

  return (
    <section id="chapter-objects" className="relative w-full bg-background scroll-mt-16">
      <span
        id="mantras"
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-0"
      />

      {/* ====================================================================
          TOP SUB-BAND: 3-Column Studio Shelf (IP, Science Shorts, Brand Motion)
          ==================================================================== */}
      <div className="w-full border-b border-rail">
        <div className="rail-shell px-6 py-14 sm:px-10 md:py-20 lg:px-12">
          <i aria-hidden="true" className="rivet rivet-bl" />
          <i aria-hidden="true" className="rivet rivet-br" />

          {/* Editorial Header */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
                04 / IP, OBJECTS &amp; WRITING
              </div>
              <h2 className="mt-2 font-display text-[26px] leading-[1.2] font-normal tracking-[-0.025em] text-foreground sm:text-[32px]">
                原创世界观、手作科普与长文沉淀
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-[1.72] text-muted-foreground sm:text-[15px]">
                在严肃工业系统之外，持续打磨有温度的陶釉潮玩世界观、双来源词源考据科普动画，以及经得起追问的一手工程复盘。
              </p>
            </div>

            <a
              href="/works/"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>浏览全部 16 项作品</span>
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>

          {/* 3-Column Studio Shelf */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-3">
            {/* Shelf 01: 余温工坊 */}
            <article
              id="work-yuwen-workshop-ip"
              className="flex flex-col justify-between rounded-[26px] border border-border bg-stage p-3.5 scroll-mt-20 sm:p-4"
            >
              <div>
                <div className="group relative overflow-hidden rounded-[18px] border border-border bg-surface">
                  <button
                    type="button"
                    onClick={() => openSiteModal('image', activeYuwen.src, activeYuwen.title)}
                    aria-label={`高清放大 ${activeYuwen.title}`}
                    className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-muted text-left"
                  >
                    <img
                      key={activeYuwen.src}
                      src={activeYuwen.src}
                      alt={activeYuwen.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    />
                    <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/58 px-2.5 py-0.5 font-mono text-[10.5px] text-white backdrop-blur-md">
                      <Expand className="size-3" />
                      <span>放大</span>
                    </span>
                  </button>
                </div>

                <div className="px-1 pt-4">
                  <div className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                    ORIGINAL IP · 23 张三维视觉与材质圣经
                  </div>
                  <h3 className="mt-1 text-[17px] font-medium tracking-[-0.015em] text-foreground">
                    余温工坊 · 陶釉温泉 IP 世界观
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.68] text-muted-foreground">
                    《茶雾陶土镇》素陶生灵「咕嘟」与伴生汽球「啵啵」，完整交付 5 色物理陶釉规范、8 镜叙事分镜及按压夜灯衍生。
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border px-1 pt-3">
                <GlassTabs<YuwenFrame>
                  aria-label="切换余温工坊世界观与角色视图"
                  value={yuwenFrame}
                  onValueChange={(next) => {
                    setYuwenFrame(next);
                    window.__aeAudio?.play('tick');
                    triggerGlassRefresh();
                  }}
                  size="sm"
                  options={[
                    { value: 'world', label: '世界观全景' },
                    { value: 'gudu', label: '「咕嘟」定妆' },
                  ]}
                />

                <GlassButton
                  material="clear"
                  size="sm"
                  tint={0.4}
                  onClick={() => openSiteModal('image', activeYuwen.src, activeYuwen.title)}
                >
                  大图
                </GlassButton>
              </div>
            </article>

            {/* Shelf 02: Zenthy「叫不出名字的小东西」 */}
            <article
              id="work-zenthy-series"
              className="flex flex-col justify-between rounded-[26px] border border-border bg-stage p-3.5 scroll-mt-20 sm:p-4"
            >
              <div>
                <div className="dark group relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-black/10 bg-[#08090a] dark:border-white/10">
                  <img
                    src="/images/zenthy-009.webp"
                    alt="Zenthy「叫不出名字的小东西」系列科普动画"
                    loading="lazy"
                    onLoad={triggerGlassRefresh}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                  <div className="absolute right-2.5 bottom-2.5 z-10">
                    <GlassButton
                      material="clear"
                      size="sm"
                      tint={0.34}
                      icon={<Play className="size-3 fill-current" />}
                      iconPosition="start"
                      onClick={() =>
                        openSiteModal('video', '/media/zenthy-009.mp4', 'Zenthy No.009 手作科普短片')
                      }
                    >
                      播放短片
                    </GlassButton>
                  </div>
                </div>

                <div className="px-1 pt-4">
                  <div className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                    PAPER ANIMATION · 连更 9+ 期 · 16 枚 GIF
                  </div>
                  <h3 className="mt-1 text-[17px] font-medium tracking-[-0.015em] text-foreground">
                    Zenthy ·「叫不出名字的小东西」
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.68] text-muted-foreground">
                    聚焦日常器物与身体冷知识的纸片手作科普短视频，坚持双来源词源考据，并同步打造「Q 版的我」16 枚动态表情包。
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border px-1 pt-3">
                <GlassButtonGroup aria-label="Zenthy 预览操作" material="clear" size="sm" tint={0.42}>
                  <GlassButtonGroupItem
                    onClick={() =>
                      openSiteModal('video', '/media/zenthy-009.mp4', 'Zenthy No.009 手作科普短片')
                    }
                  >
                    No.009 成片
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem
                    onClick={() =>
                      openSiteModal(
                        'video',
                        '/media/zenthy-stickers.mp4',
                        'Zenthy ·「Q 版的我」16 枚动态表情包套装',
                      )
                    }
                  >
                    16 枚表情包
                  </GlassButtonGroupItem>
                </GlassButtonGroup>
              </div>
            </article>

            {/* Shelf 03: 桃栗子品牌系统与 Remotion 动效 */}
            <article
              id="work-taolizi-ip"
              className="flex flex-col justify-between rounded-[26px] border border-border bg-stage p-3.5 scroll-mt-20 sm:p-4"
            >
              <div>
                <div className="dark group relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-black/10 bg-[#08090a] dark:border-white/10">
                  <img
                    src="/images/taolizi-brand.webp"
                    alt="桃栗子（TAOLIZI）品牌视觉系统与 Remotion 动效"
                    loading="lazy"
                    onLoad={triggerGlassRefresh}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                  <div className="absolute right-2.5 bottom-2.5 z-10">
                    <GlassButton
                      material="clear"
                      size="sm"
                      tint={0.34}
                      icon={<Play className="size-3 fill-current" />}
                      iconPosition="start"
                      onClick={() =>
                        openSiteModal(
                          'video',
                          '/media/taolizi-promo.mp4',
                          '桃栗子（TAOLIZI）Remotion 代码化 7 秒品牌动效片',
                        )
                      }
                    >
                      7s 动效片
                    </GlassButton>
                  </div>
                </div>

                <div className="px-1 pt-4">
                  <div className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                    BRAND IDENTITY · REMOTION CODE MOTION
                  </div>
                  <h3 className="mt-1 text-[17px] font-medium tracking-[-0.015em] text-foreground">
                    桃栗子品牌视觉系统与动效
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.68] text-muted-foreground">
                    从拟人化吉祥物制图规范、辅助图形延展到基于 Remotion 前端代码化渲染的 7 秒高帧率动态宣传片。
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border px-1 pt-3">
                <GlassButtonGroup aria-label="桃栗子品牌操作" material="clear" size="sm" tint={0.42}>
                  <GlassButtonGroupItem
                    onClick={() =>
                      openSiteModal(
                        'video',
                        '/media/taolizi-promo.mp4',
                        '桃栗子（TAOLIZI）Remotion 代码化 7 秒品牌动效片',
                      )
                    }
                  >
                    播放宣传片
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem
                    onClick={() =>
                      openSiteModal(
                        'image',
                        '/images/taolizi-brand.webp',
                        '桃栗子（TAOLIZI）品牌视觉识别手册总览',
                      )
                    }
                  >
                    品牌手册大图
                  </GlassButtonGroupItem>
                </GlassButtonGroup>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* ====================================================================
          BOTTOM SUB-BAND: Selected Essays (7 cols) + 5 Working Principles (5 cols)
          ==================================================================== */}
      <div className="w-full">
        <div className="rail-shell px-6 py-14 sm:px-10 md:py-20 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left (7 cols): Selected Essays — Clean Typographic Editorial List */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-rail pb-4">
                <div>
                  <div className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
                    SELECTED ESSAYS
                  </div>
                  <h3 className="mt-1.5 font-display text-[24px] leading-tight font-normal tracking-[-0.02em] text-foreground">
                    深度专栏与工程实录
                  </h3>
                </div>

                <GlassButton asChild material="clear" size="sm" tint={0.42} icon={<ArrowUpRight />}>
                  <a href="/writing/">全部文章</a>
                </GlassButton>
              </div>

              <div className="divide-y divide-rail">
                {ESSAYS.map((essay, idx) => (
                  <article key={essay.slug} className="py-6 first:pt-5 last:pb-0">
                    <a href={`/writing/${essay.slug}/`} className="group block">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-faint">
                        <span>0{idx + 1}</span>
                        <span>·</span>
                        <span>{essay.date}</span>
                        <span>·</span>
                        <span className="text-muted-foreground">{essay.tag}</span>
                        <span>·</span>
                        <span>{essay.readTime}</span>
                      </div>

                      <h4 className="mt-2 text-[17.5px] leading-[1.42] font-medium tracking-[-0.015em] text-foreground transition-opacity group-hover:opacity-75 sm:text-[19px]">
                        {essay.title}
                      </h4>

                      <p className="m-0 mt-2 text-[13.5px] leading-[1.72] text-muted-foreground">
                        {essay.summary}
                      </p>

                      <div className="mt-3 inline-flex items-center gap-1 font-mono text-[12px] text-foreground">
                        <span className="underline decoration-border-strong underline-offset-4 transition-colors group-hover:decoration-foreground">
                          阅读全文
                        </span>
                        <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            </div>

            {/* Right (5 cols): 5 Working Principles — GlassAccordion Tiles on Calm Neutral Surface */}
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-rail pb-4">
                <div>
                  <div className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
                    5 WORKING PRINCIPLES
                  </div>
                  <h3 className="mt-1.5 font-display text-[24px] leading-tight font-normal tracking-[-0.02em] text-foreground">
                    反熵增工作准则
                  </h3>
                </div>

                <a
                  href="/writing/ai-mantras/"
                  className="inline-flex items-center gap-1 font-mono text-[12px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span>全文阐释</span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>

              {/* Calm Neutral Matte Plinth + Subtle 40px Monochrome Grid (NO rainbow strips!) */}
              <div className="relative mt-5 overflow-hidden rounded-[26px] border border-border bg-stage p-3.5 sm:p-4">
                <div aria-hidden="true" className="stage-grid pointer-events-none absolute inset-0" />

                <div className="relative z-10">
                  <GlassAccordion variant="tiles" defaultValue={['01']} tempo="quick" blur={9}>
                    {MANTRAS.map((mantra) => (
                      <GlassAccordionItem key={mantra.num} value={mantra.num}>
                        <GlassAccordionTrigger className="py-3.5 text-[14.5px]">
                          <span className="flex items-baseline gap-2.5 text-left">
                            <span className="font-mono text-[11.5px] text-faint">
                              {mantra.num}
                            </span>
                            <span className="leading-snug font-medium">{mantra.title}</span>
                          </span>
                        </GlassAccordionTrigger>
                        <GlassAccordionContent className="pb-3.5 pl-6 text-[13.5px] leading-[1.7] opacity-80">
                          {mantra.desc}
                        </GlassAccordionContent>
                      </GlassAccordionItem>
                    ))}
                  </GlassAccordion>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ObjectsAndWritingChapter;
