import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUp, ArrowUpRight, Layers, Sparkles, UserCheck } from 'lucide-react';
import { METRICS, SIDEBAR_SECTIONS } from '@/data/siteData';
import { HeroBand } from './HeroBand';
import { BentoShowcase } from './BentoShowcase';
import { PackagingShowcase } from './PackagingShowcase';
import { ToolsAndMatrix } from './ToolsAndMatrix';
import { MantrasAndEssays } from './MantrasAndEssays';
import { MicroBadge, useSiteTheme } from './useSiteTheme';

const TOC_ITEMS = [
  { id: 'hero', label: '液态玻璃展厅' },
  { id: 'overview', label: '关键数据概览' },
  { id: 'recent-drops', label: '12 月新作与交互台' },
  { id: 'packaging-series', label: '老字号包装四部曲' },
  { id: 'tools', label: 'Agent 工作台与矩阵' },
  { id: 'mantras', label: '反熵增心法与专栏' },
] as const;

const OBSERVED_IDS = [
  'hero',
  'overview',
  'recent-drops',
  'live-demos',
  'packaging-series',
  'tools',
  'mantras',
] as const;

export function HomeShowcase(_props?: { children?: ReactNode }) {
  const theme = useSiteTheme();
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const elements = OBSERVED_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const visible = new Map<string, IntersectionObserverEntry>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry);
          } else {
            visible.delete(entry.target.id);
          }
        }
        if (visible.size > 0) {
          // Pick the topmost intersecting section in document order
          for (const id of OBSERVED_IDS) {
            if (visible.has(id)) {
              setActiveId(id);
              break;
            }
          }
        }
      },
      {
        rootMargin: '-76px 0px -56% 0px',
        threshold: [0, 0.15, 0.4],
      },
    );

    for (const el of elements) io.observe(el);
    return () => io.disconnect();
  }, []);

  const tocActiveId = activeId === 'live-demos' ? 'recent-drops' : activeId;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-background text-foreground">
      {/* 1. Flagship Hero Band (Full-width seam + Rail Shell + 4 Rivets) */}
      <HeroBand />

      {/* 2. 3-Column Docs-Style Showcase Body */}
      <div className="w-full">
        <div className="rail-shell grid grid-cols-1 lg:grid-cols-[236px_minmax(0,1fr)] xl:grid-cols-[236px_minmax(0,1fr)_196px]">
          <i aria-hidden="true" className="rivet rivet-tl" />
          <i aria-hidden="true" className="rivet rivet-tr" />
          <i aria-hidden="true" className="rivet rivet-bl" />
          <i aria-hidden="true" className="rivet rivet-br" />

          {/* ==============================================================
              LEFT STICKY SIDEBAR (liquidglass.onemorethink.dev/docs rail)
              ============================================================== */}
          <aside
            aria-label="文档式展厅导航"
            className="hidden lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col lg:border-r lg:border-rail"
          >
            <nav className="flex-1 overflow-y-auto px-3.5 py-6">
              <div className="space-y-6">
                {SIDEBAR_SECTIONS.map((section) => (
                  <div key={section.title}>
                    <div className="px-2.5 font-mono text-[10.5px] font-medium tracking-[0.06em] text-faint uppercase">
                      {section.title}
                    </div>
                    <ul className="mt-2 space-y-0.5">
                      {section.items.map((item) => {
                        const targetHash = item.href.startsWith('#') ? item.href.slice(1) : null;
                        const isActive =
                          targetHash !== null &&
                          (activeId === targetHash ||
                            (targetHash === 'hero' && activeId === 'overview'));
                        return (
                          <li key={item.id}>
                            <a
                              href={item.href}
                              className={`group flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors ${
                                isActive
                                  ? 'bg-muted font-medium text-foreground shadow-[inset_0_0_0_1px_var(--border)]'
                                  : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
                              }`}
                            >
                              <span className="truncate">{item.label}</span>
                              {item.badge && <MicroBadge badge={item.badge} className="shrink-0" />}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>

            {/* Pinned Bottom What's New Status Card */}
            <div className="shrink-0 border-t border-rail p-3.5">
              <a
                href="#recent-drops"
                className="group block rounded-2xl border border-border bg-surface p-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-border-strong hover:bg-muted/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-foreground">
                    <Sparkles className="size-3 text-brand-strong" />
                    <span>What&apos;s new · v3.0</span>
                  </span>
                  <MicroBadge badge="New" />
                </div>
                <p className="m-0 mt-1.5 text-[12px] leading-snug text-muted-foreground">
                  6 项 12 月新作 · WebGL2 液态玻璃
                </p>
                <div className="mt-2 flex items-center justify-between font-mono text-[10.5px] text-brand-strong">
                  <span>直达 12 月展台</span>
                  <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </div>
          </aside>

          {/* ==============================================================
              CENTER MAIN SHOWCASE COLUMN
              ============================================================== */}
          <div className="min-w-0">
            {/* Compact Mobile Quick-Jump Bar (< lg only) */}
            <div className="flex items-center gap-1.5 overflow-x-auto border-b border-rail px-5 py-2.5 lg:hidden">
              {TOC_ITEMS.slice(1).map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[11.5px] transition-colors ${
                    tocActiveId === item.id
                      ? 'border-brand/40 bg-brand/10 text-brand-strong'
                      : 'border-border bg-surface text-muted-foreground'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* #overview: Clean 4-Column Tabular Metrics Strip */}
            <section id="overview" className="scroll-mt-20 border-b border-rail">
              <div className="grid grid-cols-1 divide-y divide-rail sm:grid-cols-2 sm:divide-y-0 xl:grid-cols-4">
                {METRICS.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`p-5 sm:p-6 ${
                      idx % 2 === 1 ? 'sm:border-l sm:border-rail' : ''
                    } ${idx >= 2 ? 'sm:border-t sm:border-rail xl:border-t-0' : ''} ${
                      idx > 0 ? 'xl:border-l xl:border-rail' : ''
                    }`}
                  >
                    <div className="font-mono text-[24px] leading-none font-semibold tracking-[-0.02em] text-brand-strong tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-2.5 text-[13.5px] font-semibold text-foreground">
                      {metric.label}
                    </div>
                    <p className="m-0 mt-1 text-[12px] leading-relaxed text-muted-foreground">
                      {metric.note}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* #recent-drops & #live-demos: 2-Column Bento WebGL2 Stage Grid */}
            <BentoShowcase theme={theme} />

            {/* #packaging-series (#packaging): 4-Brand Heritage Packaging Stage */}
            <PackagingShowcase />

            {/* #tools: Dual-Theme Multi-Role Agent Workbench + 6 Highlight Cards */}
            <ToolsAndMatrix theme={theme} />

            {/* #mantras: WebGL2 GlassAccordion Mantras + 3 Deep Essays */}
            <MantrasAndEssays />
          </div>

          {/* ==============================================================
              RIGHT STICKY ASIDE (On this page TOC + Back to top + Links Card)
              ============================================================== */}
          <aside
            aria-label="本页目录与快捷入口"
            className="hidden xl:sticky xl:top-16 xl:flex xl:h-[calc(100vh-4rem)] xl:flex-col xl:justify-between xl:border-l xl:border-rail xl:px-4 xl:py-6"
          >
            <div>
              <div className="font-mono text-[10.5px] font-medium tracking-[0.06em] text-faint uppercase">
                On this page
              </div>
              <ul className="mt-3 space-y-1 border-l border-rail">
                {TOC_ITEMS.map((item) => {
                  const active = tocActiveId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`-ml-px block border-l-2 py-1 pl-3 text-[12.5px] leading-snug transition-colors ${
                          active
                            ? 'border-brand-strong font-medium text-foreground'
                            : 'border-transparent text-muted-foreground hover:border-border-strong hover:text-foreground'
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <button
                type="button"
                onClick={scrollToTop}
                className="press mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-border-strong hover:bg-muted hover:text-foreground"
              >
                <ArrowUp className="size-3" />
                <span>Back to top</span>
              </button>
            </div>

            {/* Compact KIzty / Afterentropy Links Card */}
            <div className="rounded-2xl border border-border bg-surface p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                KIzty / Afterentropy
              </div>
              <div className="mt-2.5 flex flex-col gap-2 text-[12.5px]">
                <a
                  href="https://github.com/kkkyi7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden="true">
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.96 10.96 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                    <span>GitHub kkkyi7</span>
                  </span>
                  <ArrowUpRight className="size-3 opacity-60" />
                </a>
                <a
                  href="/works/"
                  className="inline-flex items-center justify-between gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="size-3.5" />
                    <span>全部 16 项作品</span>
                  </span>
                  <ArrowUpRight className="size-3 opacity-60" />
                </a>
                <a
                  href="/about/"
                  className="inline-flex items-center justify-between gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <UserCheck className="size-3.5" />
                    <span>关于与边界</span>
                  </span>
                  <ArrowUpRight className="size-3 opacity-60" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default HomeShowcase;
