import { ArrowUpRight, BookOpen, Compass } from 'lucide-react';
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion';
import { ESSAYS, MANTRAS } from '@/data/siteData';

export function MantrasAndEssays() {
  return (
    <section id="mantras" className="scroll-mt-20 px-5 py-9 sm:px-8 sm:py-11">
      {/* Section Header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase">
            <span>04 · Operating Principles &amp; Deep Writing</span>
          </div>
          <h2 className="mt-1.5 font-display text-[24px] leading-tight font-normal tracking-[-0.02em] text-foreground sm:text-[28px]">
            5 条反熵增心法 &amp; 深度专栏
          </h2>
          <p className="mt-1.5 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
            点击每一条液态玻璃瓷砖展开底层判断准绳；下方三篇专栏均附完整实测日志、算力账单与一线复盘。
          </p>
        </div>
        <a
          href="/writing/"
          className="inline-flex items-center gap-1 font-mono text-[12px] text-brand-strong hover:underline"
        >
          <span>阅读全部专栏</span>
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>

      {/* Interactive WebGL2 GlassAccordion Stage over Grid & Subtle Optical Backdrop */}
      <div className="relative overflow-hidden rounded-[28px] border border-border bg-stage p-4 sm:p-6">
        {/* Real DOM colorful optical strips behind the parting WebGL2 glass tiles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="absolute top-[14%] left-[6%] h-14 w-56 rounded-full opacity-45 dark:opacity-28"
            style={{ background: 'linear-gradient(90deg, #3291ff 0%, #6366f1 100%)' }}
          />
          <div
            className="absolute top-[48%] right-[6%] h-14 w-60 rounded-full opacity-40 dark:opacity-26"
            style={{ background: 'linear-gradient(90deg, #10b981 0%, #0ea5e9 100%)' }}
          />
          <div
            className="absolute bottom-[12%] left-[22%] h-12 w-52 rounded-full opacity-40 dark:opacity-24"
            style={{ background: 'linear-gradient(90deg, #f59e0b 0%, #ec4899 100%)' }}
          />
          <div className="absolute inset-0 bg-[#ececee]/55 dark:bg-[#121315]/62" />
        </div>
        <div aria-hidden="true" className="stage-grid pointer-events-none absolute inset-0" />

        <div className="relative z-10 mb-4 flex items-center justify-between gap-2 px-1">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.05em] text-muted-foreground uppercase">
            <Compass className="size-3.5 text-brand-strong" />
            <span>Anti-Entropy Mantras · GlassAccordion Tiles</span>
          </div>
          <a
            href="/writing/ai-mantras/"
            className="font-mono text-[11.5px] text-brand-strong hover:underline"
          >
            展开全文心法 →
          </a>
        </div>

        <div className="relative z-10">
          <GlassAccordion variant="tiles" defaultValue={['01']} tempo="quick" blur={9}>
            {MANTRAS.map((mantra) => (
              <GlassAccordionItem key={mantra.num} value={mantra.num}>
                <GlassAccordionTrigger className="py-3.5 text-[15px] sm:text-[15.5px]">
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[12px] font-semibold text-brand-strong">
                      {mantra.num}
                    </span>
                    <span className="leading-snug">{mantra.title}</span>
                  </span>
                </GlassAccordionTrigger>
                <GlassAccordionContent className="pb-4 pl-7 text-[14px] leading-relaxed">
                  {mantra.desc}
                </GlassAccordionContent>
              </GlassAccordionItem>
            ))}
          </GlassAccordion>
        </div>
      </div>

      {/* 3-Card Deep Essays Row */}
      <div className="mt-6">
        <div className="mb-3.5 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-muted-foreground uppercase">
            <BookOpen className="size-3.5 text-brand-strong" />
            <span>Featured Essays · 一手实测专栏</span>
          </span>
          <span className="font-mono text-[11px] text-faint">Q1–Q4 可复现记录</span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ESSAYS.map((essay) => (
            <a
              key={essay.slug}
              href={`/writing/${essay.slug}/`}
              className="group flex flex-col overflow-hidden rounded-[22px] border border-border bg-surface transition-colors hover:border-border-strong"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-muted">
                <img
                  src={essay.image}
                  alt={essay.title}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full border border-white/15 bg-black/62 px-2.5 py-0.5 font-mono text-[10.5px] text-white backdrop-blur-md">
                  {essay.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="font-mono text-[11px] text-faint">
                    {essay.date} · {essay.readTime}
                  </div>
                  <h3 className="mt-1.5 text-[15px] leading-snug font-semibold text-foreground transition-colors group-hover:text-brand-strong">
                    {essay.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted-foreground">
                    {essay.summary}
                  </p>
                </div>

                <div className="mt-3.5 inline-flex items-center gap-1 font-mono text-[11.5px] text-brand-strong">
                  <span>阅读全文</span>
                  <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MantrasAndEssays;
