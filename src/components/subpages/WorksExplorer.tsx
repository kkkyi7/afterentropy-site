import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowUpRight,
  Expand,
  Film,
  Layers,
  Moon,
  Package,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Wrench,
  Factory,
  Palette,
} from 'lucide-react';
import { GlassButton, GlassTabs, type GlassTabOption } from '@/components/liquid-glass';
import { GlassInput } from '@/components/liquid-glass/glass-input';
import {
  CATEGORY_FILTERS,
  WORKS,
  type WorkBadge,
  type WorkCategory,
  type WorkItem,
} from '@/data/siteData';

type FilterId = 'all' | WorkCategory;

const TAB_LABEL_OVERRIDE: Partial<Record<FilterId, string>> = {
  all: '全部',
  packaging: '新国潮包装',
  tools: '交互工具',
};

const TAB_ICONS: Record<FilterId, ReactNode> = {
  all: <Layers className="size-3.5" />,
  packaging: <Package className="size-3.5" />,
  cinema: <Film className="size-3.5" />,
  tools: <Wrench className="size-3.5" />,
  creative: <Palette className="size-3.5" />,
  'supply-chain': <Factory className="size-3.5" />,
};

function badgeClass(badge: WorkBadge): string {
  if (badge === 'New') {
    return 'border-[color-mix(in_srgb,var(--kind-new)_38%,transparent)] bg-[color-mix(in_srgb,var(--kind-new)_12%,var(--surface))] text-[var(--kind-new)]';
  }
  if (badge === 'Live') {
    return 'border-[color-mix(in_srgb,var(--brand)_42%,transparent)] bg-[color-mix(in_srgb,var(--brand)_12%,var(--surface))] text-[var(--brand-strong)]';
  }
  return 'border-[color-mix(in_srgb,var(--kind-improved)_40%,transparent)] bg-[color-mix(in_srgb,var(--kind-improved)_12%,var(--surface))] text-[var(--kind-improved)]';
}

function openModal(type: 'video' | 'image', src: string, title: string) {
  window.__aeAudio?.play('shutter');
  window.openMediaModal?.(type, src, title);
}

interface WorkCardProps {
  work: WorkItem;
  isDark: boolean;
  isHighlighted: boolean;
}

function WorkCard({ work, isDark, isHighlighted }: WorkCardProps) {
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState<number | null>(null);
  const [videoHovering, setVideoHovering] = useState(false);

  const hasGallery = Boolean(work.gallery && work.gallery.length > 1);

  const activeImage = useMemo(() => {
    if (selectedGalleryIdx !== null && work.gallery?.[selectedGalleryIdx]) {
      return work.gallery[selectedGalleryIdx].image;
    }
    if (work.lightImage) {
      return isDark ? work.image : work.lightImage;
    }
    return work.image;
  }, [isDark, selectedGalleryIdx, work.gallery, work.image, work.lightImage]);

  const activeCaption = useMemo(() => {
    if (selectedGalleryIdx !== null && work.gallery?.[selectedGalleryIdx]) {
      return work.gallery[selectedGalleryIdx].label;
    }
    if (work.lightImage) {
      return isDark ? '深色主题实机界面（自动跟随站点主题）' : '浅色主题实机界面（自动跟随站点主题）';
    }
    return work.title;
  }, [isDark, selectedGalleryIdx, work.gallery, work.lightImage, work.title]);

  const activeGalleryIdx = useMemo(() => {
    if (selectedGalleryIdx !== null) return selectedGalleryIdx;
    if (!work.gallery) return 0;
    const matched = work.gallery.findIndex((g) => g.image === activeImage);
    return matched >= 0 ? matched : 0;
  }, [activeImage, selectedGalleryIdx, work.gallery]);

  const isActionMedia = Boolean(
    work.actionHref && (work.actionHref.endsWith('.webp') || work.actionHref.endsWith('.mp4'))
  );
  const isActionVideo = Boolean(work.actionHref && work.actionHref.endsWith('.mp4'));

  return (
    <article
      id={`work-${work.id}`}
      className={`group flex flex-col overflow-hidden rounded-[22px] border bg-[var(--surface)] transition-[border-color,box-shadow,transform] duration-200 scroll-mt-24 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)] ${
        isHighlighted
          ? 'border-[var(--brand)] ring-2 ring-[var(--brand)]/25'
          : 'border-[var(--border)]'
      }`}
    >
      {/* Visual Preview Stage */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--stage)]"
        onMouseEnter={() => {
          if (work.video) setVideoHovering(true);
        }}
        onMouseLeave={() => {
          if (work.video) setVideoHovering(false);
        }}
      >
        <button
          type="button"
          onClick={() => openModal('image', activeImage, `${work.title} · ${activeCaption}`)}
          className="relative block h-full w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--brand)]"
          aria-label={`放大查看 ${work.title}`}
        >
          <img
            src={activeImage}
            alt={activeCaption}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {work.video && videoHovering && (
            <video
              src={work.video}
              muted
              loop
              autoPlay
              playsInline
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
        </button>

        {/* Top-left Category & Status Badges */}
        <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
            {work.categoryLabel}
          </span>
          {work.badge && (
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold backdrop-blur-md ${badgeClass(
                work.badge
              )}`}
            >
              <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
              {work.badge}
            </span>
          )}
        </div>

        {/* Top-right Theme Sync Indicator or Zoom Button */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          {work.lightImage && selectedGalleryIdx === null && (
            <span className="pointer-events-none inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/68 px-2.5 py-1 font-mono text-[10.5px] text-white backdrop-blur-md">
              {isDark ? <Moon className="size-3" /> : <Sun className="size-3" />}
              {isDark ? 'Dark UI' : 'Light UI'}
            </span>
          )}
          <button
            type="button"
            onClick={() => openModal('image', activeImage, `${work.title} · ${activeCaption}`)}
            title="高清灯箱查看"
            aria-label={`高清查看 ${work.title}`}
            className="press inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/68 text-white backdrop-blur-md transition-colors hover:bg-black/85"
          >
            <Expand className="size-3.5" />
          </button>
        </div>

        {/* Bottom Caption & Video Play CTA */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-end justify-between gap-2">
          <span className="truncate rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md">
            {work.year}
            {hasGallery ? ` · ${activeGalleryIdx + 1}/${work.gallery!.length}` : ''}
          </span>

          {work.video && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openModal('video', work.video!, work.title);
              }}
              className="press pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-black/78 px-3 py-1.5 font-mono text-[11.5px] font-medium text-white shadow-sm backdrop-blur-md transition-colors hover:border-[var(--brand)] hover:bg-[var(--brand)]"
            >
              <Play className="size-3 fill-current" />
              有声播放
            </button>
          )}
        </div>
      </div>

      {/* Multi-Image Gallery Thumbnail Strip */}
      {hasGallery && work.gallery && (
        <div className="flex items-center gap-2 overflow-x-auto border-b border-[var(--border)] bg-[var(--muted)]/70 px-4 py-2.5">
          {work.gallery.map((item, idx) => {
            const active = idx === activeGalleryIdx;
            return (
              <button
                key={item.image}
                type="button"
                onClick={() => {
                  window.__aeAudio?.play('tick');
                  setSelectedGalleryIdx(idx);
                }}
                title={item.label}
                className={`press group/thumb flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border p-1 pr-2.5 text-left transition-all ${
                  active
                    ? 'border-[var(--brand)] bg-[var(--surface)] text-[var(--foreground)] shadow-xs'
                    : 'border-[var(--border)] bg-[var(--surface)]/65 text-[var(--muted-foreground)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.label}
                  loading="lazy"
                  className="h-7 w-11 rounded-lg object-cover"
                />
                <span className="max-w-[130px] truncate text-[11.5px] font-medium">
                  {item.label.split(' · ')[0]}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
          {work.metrics.map((metric) => (
            <span
              key={metric}
              className="inline-flex items-center rounded-full border border-[color-mix(in_srgb,var(--brand)_28%,transparent)] bg-[color-mix(in_srgb,var(--brand)_9%,var(--surface))] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--brand-strong)]"
            >
              {metric}
            </span>
          ))}
        </div>

        <h2 className="m-0 font-display text-[20px] leading-[1.3] font-normal tracking-[-0.015em] text-[var(--foreground)]">
          {work.title}
        </h2>
        <p className="mt-1.5 mb-0 text-[13px] leading-snug font-medium text-[var(--brand-strong)]">
          {work.subtitle}
        </p>
        <p className="mt-3 mb-5 flex-1 text-[14px] leading-[1.68] text-[var(--muted-foreground)]">
          {work.summary}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {work.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--muted)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted-foreground)]"
              >
                {tag}
              </span>
            ))}
          </div>

          {work.actionHref && work.actionLabel && (
            isActionMedia ? (
              <button
                type="button"
                onClick={() => openModal(isActionVideo ? 'video' : 'image', work.actionHref!, work.title)}
                className="press inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--muted)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand-strong)]"
              >
                {isActionVideo ? <Play className="size-3" /> : <Expand className="size-3" />}
                <span>{work.actionLabel}</span>
              </button>
            ) : (
              <a
                href={work.actionHref}
                target={work.external ? '_blank' : undefined}
                rel={work.external ? 'noopener noreferrer' : undefined}
                className="press inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--muted)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand-strong)]"
              >
                <span>{work.actionLabel}</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            )
          )}
        </div>
      </div>
    </article>
  );
}

export default function WorksExplorer() {
  const [category, setCategory] = useState<FilterId>('all');
  const [query, setQuery] = useState('');
  const [onlyNew, setOnlyNew] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.dataset.theme === 'dark';
  });

  // Sync light/dark theme for theme-aware cards (e.g., agent-workbench light/dark swap)
  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.dataset.theme === 'dark');
    };
    syncTheme();
    const onThemeEvent = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail === 'dark' || detail === 'light') {
        setIsDark(detail === 'dark');
      } else {
        syncTheme();
      }
    };
    window.addEventListener('ae-theme-change', onThemeEvent);
    const mo = new MutationObserver(syncTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    return () => {
      window.removeEventListener('ae-theme-change', onThemeEvent);
      mo.disconnect();
    };
  }, []);

  // Support deep links like /works/#work-kungfupunk-cinema from sidebar / homepage
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith('#work-')) return;
    const workId = hash.slice('#work-'.length);
    setHighlightedId(workId);
    const timer = window.setTimeout(() => {
      const target = document.getElementById(`work-${workId}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
    return () => window.clearTimeout(timer);
  }, []);

  const counts = useMemo(() => {
    const map: Record<FilterId, number> = {
      all: WORKS.length,
      packaging: 0,
      cinema: 0,
      tools: 0,
      creative: 0,
      'supply-chain': 0,
    };
    for (const w of WORKS) {
      map[w.category] += 1;
    }
    return map;
  }, []);

  const tabOptions = useMemo<GlassTabOption<FilterId>[]>(() => {
    return CATEGORY_FILTERS.map((f) => {
      const baseLabel = TAB_LABEL_OVERRIDE[f.id] ?? f.label;
      return {
        value: f.id,
        icon: TAB_ICONS[f.id],
        label: (
          <span className="inline-flex items-center gap-1.5">
            <span>{baseLabel}</span>
            <span className="font-mono text-[11px] opacity-65">{counts[f.id]}</span>
          </span>
        ),
        'aria-label': `${baseLabel} (${counts[f.id]})`,
      };
    });
  }, [counts]);

  const filteredWorks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WORKS.filter((w) => {
      if (category !== 'all' && w.category !== category) return false;
      if (onlyNew && w.badge !== 'New' && w.badge !== 'Updated') return false;
      if (!q) return true;
      const haystack = [
        w.title,
        w.subtitle,
        w.summary,
        w.categoryLabel,
        w.year,
        ...w.tags,
        ...w.metrics,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, onlyNew, query]);

  const hasFilters = category !== 'all' || query.trim() !== '' || onlyNew;

  const resetFilters = () => {
    window.__aeAudio?.play('toggle');
    setCategory('all');
    setQuery('');
    setOnlyNew(false);
  };

  return (
    <div className="space-y-8">
      {/* Liquid Glass Filter & Search Stage */}
      <div className="relative overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--stage)] p-4 sm:p-6">
        {/* Real child div so WebGL2 dom-snapshot captures and refracts the 40px architectural grid */}
        <div className="stage-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Scroll-safe container around real WebGL2 GlassTabs */}
            <div className="-mx-1 max-w-full overflow-x-auto px-1 py-1.5">
              <GlassTabs<FilterId>
                aria-label="作品分类筛选"
                value={category}
                onValueChange={(next) => {
                  window.__aeAudio?.play('tick');
                  setCategory(next);
                }}
                options={tabOptions}
                size="md"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <GlassInput
                value={query}
                onValueChange={(next) => setQuery(next)}
                placeholder="搜索作品、标签、技术栈…"
                aria-label="搜索全部 16 项作品"
                clearLabel="清空搜索关键词"
                size="md"
                start={<Search className="size-4" />}
                className="w-full sm:w-72"
              />
              <GlassButton
                size="md"
                material={onlyNew ? 'tinted' : 'clear'}
                icon={<Sparkles className="size-3.5" />}
                iconPosition="start"
                onClick={() => {
                  window.__aeAudio?.play('toggle');
                  setOnlyNew((v) => !v);
                }}
                className={
                  onlyNew
                    ? 'bg-[#0a6cff] text-white dark:bg-[#3291ff] dark:text-white'
                    : ''
                }
              >
                2026.12 上新
              </GlassButton>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rail)] pt-3 text-[12px] text-[var(--muted-foreground)]">
            <div className="flex flex-wrap items-center gap-2 font-mono">
              <span>
                显示 <strong className="text-[var(--foreground)]">{filteredWorks.length}</strong> / {WORKS.length} 项作品
              </span>
              <span className="opacity-40">·</span>
              <span>点击卡片大图可灯箱放大，多图项目支持底部缩略图切换</span>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="press inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 font-mono text-[11.5px] text-[var(--foreground)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand-strong)]"
              >
                <RotateCcw className="size-3" />
                重置筛选
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Works Cards Grid (opacity: 1 immediately, zero .reveal classes!) */}
      {filteredWorks.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredWorks.map((work) => (
            <WorkCard
              key={work.id}
              work={work}
              isDark={isDark}
              isHighlighted={highlightedId === work.id}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-[22px] border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-6 py-16 text-center">
          <p className="m-0 font-display text-[20px] text-[var(--foreground)]">
            没有找到匹配「{query || '当前条件'}」的作品
          </p>
          <p className="mt-2 mb-6 text-[14px] text-[var(--muted-foreground)]">
            试试清空搜索词、切换分类标签，或者查看全部 {WORKS.length} 项作品档案。
          </p>
          <GlassButton
            material="tinted"
            size="md"
            icon={<RotateCcw className="size-4" />}
            iconPosition="start"
            onClick={resetFilters}
            className="bg-[#0b0b0c] text-white dark:bg-[#f4f4f5] dark:text-[#08090a]"
          >
            恢复显示全部作品
          </GlassButton>
        </div>
      )}
    </div>
  );
}
