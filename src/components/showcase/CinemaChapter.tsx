import { useState } from 'react';
import { ArrowUpRight, Expand, Play } from 'lucide-react';
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from '@/components/liquid-glass';
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider';
import { openSiteModal, triggerGlassRefresh, type SiteTheme } from './useSiteTheme';

export function CinemaChapter({ theme }: { theme: SiteTheme }) {
  // Real product control: scrubs live split curtain between Blender 4.5 3D render and MiniMax H3 33B final rain shot
  const [splitPct, setSplitPct] = useState(56);

  return (
    <section
      id="chapter-cinema"
      className="w-full border-b border-rail bg-background scroll-mt-16"
    >
      <div className="rail-shell px-6 py-14 sm:px-10 md:py-20 lg:px-12">
        <i aria-hidden="true" className="rivet rivet-bl" />
        <i aria-hidden="true" className="rivet rivet-br" />

        {/* Editorial Chapter Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
              02 / CINEMA &amp; NARRATIVE
            </div>
            <h2 className="mt-2 font-display text-[26px] leading-[1.2] font-normal tracking-[-0.025em] text-foreground sm:text-[32px]">
              把 3D 工业精度带进 AI 影像叙事
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-[1.72] text-muted-foreground sm:text-[15px]">
              以 Blender 光追与 24fps 动作白模锁定物理结构与镜头走位，再交由视频与音频模型完成材质光影和原生立体声合成，告别盲抽式生成。
            </p>
          </div>

          <a
            href="/writing/colab-leica-cinema/"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>阅读单卡 L4 制片账单</span>
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        {/* Asymmetric 12-Col Cinema Showcase */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 lg:grid-cols-12 lg:gap-7">
          {/* ================================================================
              LEFT (7 cols): Featured Wide Film Plinth — 《雨夜东京》徕卡大片
              ================================================================ */}
          <article
            id="work-leica-tokyo"
            className="flex flex-col justify-between rounded-[28px] border border-border bg-stage p-3.5 scroll-mt-20 sm:p-5 lg:col-span-7"
          >
            <div>
              {/* Split-Frame Cinema Viewport: Blender 4.5 3D Anchor vs MiniMax H3 33B Final Frame */}
              <div className="dark group relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-black/10 bg-[#08090a] dark:border-white/10">
                {/* Base Layer (Right side): MiniMax H3 33B Raindrop Final Shot */}
                <img
                  src="/images/leica-h3-raindrop.webp"
                  alt="MiniMax H3 33B 雨珠与立体声成片帧"
                  onLoad={triggerGlassRefresh}
                  className="size-full object-cover"
                />

                {/* Clipped Overlay Layer (Left side): Blender 4.5 Raytraced Anchor */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <img
                    src="/images/leica-hero.webp"
                    alt="《雨夜东京》Blender 4.5 光追锚定帧"
                    onLoad={triggerGlassRefresh}
                    className="size-full object-cover"
                  />
                </div>

                {/* Hairline Optical Split Seam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-10 w-px bg-white/65 shadow-[0_0_10px_rgba(0,0,0,0.6)]"
                  style={{ left: `${splitPct}%` }}
                />

                {/* Subtle bottom legibility gradient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(8,9,10,0.72) 0%, rgba(8,9,10,0.22) 55%, transparent 100%)',
                  }}
                />

                {/* Top Frame Labels */}
                <div className="pointer-events-none absolute top-3.5 right-3.5 left-3.5 z-10 flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.06em] text-white/85">
                  <span className="rounded-full border border-white/15 bg-black/52 px-2.5 py-1 backdrop-blur-md">
                    BLENDER 4.5 3D 锚定
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/52 px-2.5 py-1 backdrop-blur-md">
                    MINIMAX H3 雨夜成片
                  </span>
                </div>

                {/* Floating WebGL2 Liquid Glass Play Button + Action Group over Film Still */}
                <div className="absolute right-4 bottom-4 left-4 z-20 flex flex-wrap items-center justify-between gap-2.5">
                  <GlassButton
                    material="clear"
                    size="md"
                    tint={0.34}
                    icon={<Play className="size-3.5 fill-current" />}
                    iconPosition="start"
                    onClick={() =>
                      openSiteModal(
                        'video',
                        '/media/leica-directors-cut.mp4',
                        '《雨夜东京》徕卡复古商业大片（16.5s · 1080p 原生立体声）',
                      )
                    }
                  >
                    播放导演剪辑版
                  </GlassButton>

                  <GlassButtonGroup aria-label="徕卡短片检视与拆解" material="clear" size="sm" tint={0.34}>
                    <GlassButtonGroupItem
                      onClick={() =>
                        openSiteModal(
                          'image',
                          '/images/leica-h3-raindrop.webp',
                          '《雨夜东京》MiniMax H3 机顶露铜与雨珠微距帧',
                        )
                      }
                    >
                      <Expand />
                      <span>微距原帧</span>
                    </GlassButtonGroupItem>
                    <GlassButtonGroupSeparator />
                    <GlassButtonGroupItem asChild>
                      <a href="/writing/colab-leica-cinema/">制作拆解</a>
                    </GlassButtonGroupItem>
                  </GlassButtonGroup>
                </div>
              </div>

              {/* Real Liquid Glass RangeSlider scrubbing 3D vs AI Frame Comparison */}
              <div className="mt-4 overflow-visible rounded-2xl border border-border bg-surface px-4 py-3">
                <RangeSlider
                  value={splitPct}
                  onChange={setSplitPct}
                  min={8}
                  max={92}
                  step={1}
                  size="sm"
                  theme={theme}
                  color={theme === 'dark' ? '#e4e4e7' : '#18181b'}
                  label="画幅对比：3D 光追结构锚定 ↔ H3 雨夜光影演进 (%)"
                  showValue
                />
              </div>

              {/* Editorial Caption & Specs */}
              <div className="px-1.5 pt-4">
                <div className="font-mono text-[11px] tracking-[0.08em] text-faint uppercase">
                  COMMERCIAL FILM · 16.5S · 1080P/24FPS · ~0.80 CU (COLAB L4)
                </div>

                <h3 className="mt-2 font-display text-[22px] leading-snug font-normal tracking-[-0.02em] text-foreground sm:text-[25px]">
                  《雨夜东京》徕卡复古商业大片
                </h3>

                <p className="mt-2 text-[14px] leading-[1.74] text-muted-foreground">
                  用 3D 光追 100% 锁死黑漆露铜旁轴相机的工业倒角与顶盖铭文，再通过满血 20 步 MiniMax H3 Ref2VA 将主体置入雨夜东京三镜头剧情，原生合成雨声、机械快门与钢琴立体声。
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border px-1.5 pt-3.5">
              <span className="font-mono text-[11px] text-faint">
                含 LTX-2.3 / Wan 2.2 同卡实测横评账单
              </span>
              <a
                href="/writing/colab-leica-cinema/"
                className="inline-flex items-center gap-1 font-mono text-[12px] font-medium text-foreground transition-opacity hover:opacity-70"
              >
                <span>阅读万字实测账单</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </article>

          {/* ================================================================
              RIGHT (5 cols): Stacked Film Cards — 《功夫朋克》 & 《S16》
              ================================================================ */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Card 1: 《功夫朋克》反形式主义电影预演 */}
            <article
              id="work-kungfupunk-cinema"
              className="flex flex-1 flex-col justify-between rounded-[26px] border border-border bg-stage p-3.5 scroll-mt-20 sm:p-4"
            >
              <div>
                <div className="dark group relative aspect-[16/9] w-full overflow-hidden rounded-[18px] border border-black/10 bg-[#08090a] dark:border-white/10">
                  <img
                    src="/images/kungfupunk-hero.webp"
                    alt="《功夫朋克》反形式主义电影预演"
                    loading="lazy"
                    onLoad={triggerGlassRefresh}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(8,9,10,0.68) 0%, transparent 100%)',
                    }}
                  />
                  <div className="absolute right-3 bottom-3 z-10">
                    <GlassButton
                      material="clear"
                      size="sm"
                      tint={0.34}
                      icon={<Play className="size-3 fill-current" />}
                      iconPosition="start"
                      onClick={() =>
                        openSiteModal(
                          'video',
                          '/media/kungfupunk-clay.mp4',
                          '《功夫朋克》AI 电影白模动作预演（8s · 24fps）',
                        )
                      }
                    >
                      播放 8s 预演
                    </GlassButton>
                  </div>
                </div>

                <div className="px-1 pt-3.5">
                  <div className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                    ACTION PREVIS · 8S / 24FPS · HERO FRAME + CLAY
                  </div>
                  <h3 className="mt-1 text-[17px] font-medium tracking-[-0.015em] text-foreground">
                    《功夫朋克》反形式主义电影预演
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.68] text-muted-foreground">
                    锁定暴雨古刹与巨构黄铜机关印匣主视觉锚点，再用 Blender 24fps 白模预演钉死斩击爆破节奏与机位调度。
                  </p>
                </div>
              </div>

              {/* Clay Keyframe Preview + Liquid Glass ButtonGroup */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-border px-1 pt-3">
                <button
                  type="button"
                  onClick={() =>
                    openSiteModal(
                      'image',
                      '/images/kungfupunk-clay.webp',
                      '《功夫朋克》Blender 白模动作预演 · 第 136 帧斩击爆破',
                    )
                  }
                  className="press group inline-flex cursor-pointer items-center gap-2 text-left"
                >
                  <img
                    src="/images/kungfupunk-clay.webp"
                    alt="Blender 白模第 136 帧"
                    loading="lazy"
                    className="h-7 w-12 rounded-md border border-border object-cover"
                  />
                  <span className="font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
                    白模第 136 帧
                  </span>
                </button>

                <GlassButtonGroup aria-label="功夫朋克操作" material="clear" size="sm" tint={0.42}>
                  <GlassButtonGroupItem
                    onClick={() =>
                      openSiteModal(
                        'image',
                        '/images/kungfupunk-clay.webp',
                        '《功夫朋克》Blender 白模动作预演 · 第 136 帧斩击爆破',
                      )
                    }
                  >
                    白模大图
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem asChild>
                    <a href="/works/#work-kungfupunk-cinema">档案</a>
                  </GlassButtonGroupItem>
                </GlassButtonGroup>
              </div>
            </article>

            {/* Card 2: 《S16：我和朋友的两场决赛》 */}
            <article
              id="work-s16-finals"
              className="flex flex-1 flex-col justify-between rounded-[26px] border border-border bg-stage p-3.5 scroll-mt-20 sm:p-4"
            >
              <div>
                <div className="dark group relative aspect-[16/9] w-full overflow-hidden rounded-[18px] border border-black/10 bg-[#08090a] dark:border-white/10">
                  <img
                    src="/images/s16-cover.webp"
                    alt="《S16：我和朋友的两场决赛》"
                    loading="lazy"
                    onLoad={triggerGlassRefresh}
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(8,9,10,0.68) 0%, transparent 100%)',
                    }}
                  />
                  <div className="absolute right-3 bottom-3 z-10">
                    <GlassButton
                      material="clear"
                      size="sm"
                      tint={0.34}
                      icon={<Play className="size-3 fill-current" />}
                      iconPosition="start"
                      onClick={() =>
                        openSiteModal(
                          'video',
                          '/media/s16-finals.mp4',
                          '《S16：我和朋友的两场决赛》（3 分 16 秒 · 37 镜 1080p）',
                        )
                      }
                    >
                      播放 3m16s 成片
                    </GlassButton>
                  </div>
                </div>

                <div className="px-1 pt-3.5">
                  <div className="font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                    CODE-DRIVEN SHORT · 37 SHOTS · 2.34 CU · WHISPER 37/37
                  </div>
                  <h3 className="mt-1 text-[17px] font-medium tracking-[-0.015em] text-foreground">
                    《S16：我和朋友的两场决赛》
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-[1.68] text-muted-foreground">
                    全程代码化零剪映合成的 37 镜纪实动画：Blender 重建召唤师杯与水晶裂解，结合 F5-TTS 与本地 FFmpeg 精确音画装配。
                  </p>
                </div>
              </div>

              {/* 37-Shot Contact Sheet Lightbox + Liquid Glass ButtonGroup */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-border px-1 pt-3">
                <button
                  type="button"
                  onClick={() =>
                    openSiteModal(
                      'image',
                      '/images/s16-contact-sheet.webp',
                      '《S16：我和朋友的两场决赛》37 镜全片接触表',
                    )
                  }
                  className="press group inline-flex cursor-pointer items-center gap-2 text-left"
                >
                  <img
                    src="/images/s16-contact-sheet.webp"
                    alt="37 镜接触表缩略预览"
                    loading="lazy"
                    className="h-7 w-12 rounded-md border border-border object-cover"
                  />
                  <span className="font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
                    37 镜接触表
                  </span>
                </button>

                <GlassButtonGroup aria-label="S16 短片操作" material="clear" size="sm" tint={0.42}>
                  <GlassButtonGroupItem
                    onClick={() =>
                      openSiteModal(
                        'image',
                        '/images/s16-contact-sheet.webp',
                        '《S16：我和朋友的两场决赛》37 镜全片接触表',
                      )
                    }
                  >
                    接触表大图
                  </GlassButtonGroupItem>
                  <GlassButtonGroupSeparator />
                  <GlassButtonGroupItem asChild>
                    <a href="/works/#work-s16-finals">档案</a>
                  </GlassButtonGroupItem>
                </GlassButtonGroup>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CinemaChapter;
