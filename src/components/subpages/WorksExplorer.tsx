import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowUpRight,
  Expand,
  Factory,
  FileText,
  Film,
  Layers,
  Moon,
  Package,
  Palette,
  Play,
  RotateCcw,
  Search,
  Sun,
  Wrench,
} from 'lucide-react';
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassTabs,
  type GlassTabOption,
} from '@/components/liquid-glass';
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog';
import { GlassInput } from '@/components/liquid-glass/glass-input';
import { GlassSelect } from '@/components/liquid-glass/glass-select';
import {
  CATEGORY_FILTERS,
  WORKS,
  type WorkBadge,
  type WorkCategory,
  type WorkItem,
} from '@/data/siteData';

type FilterId = 'all' | WorkCategory;
type ScopeMode = 'all' | 'dec2026' | 'interactive';
type SortMode = 'curated' | 'newest' | 'gallery';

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

const BADGE_META: Record<WorkBadge, { label: string; dotClass: string }> = {
  New: { label: '新作', dotClass: 'bg-[#4fd6a0]' },
  Live: { label: '在线', dotClass: 'bg-[#4fd6a0]' },
  Updated: { label: '更新', dotClass: 'bg-white/75' },
};

function openModal(type: 'video' | 'image', src: string, title: string) {
  window.__aeAudio?.play('shutter');
  window.openMediaModal?.(type, src, title);
}

interface WorkCardProps {
  work: WorkItem;
  isDark: boolean;
  isHighlighted: boolean;
  onInspect: (work: WorkItem) => void;
}

function WorkCard({ work, isDark, isHighlighted, onInspect }: WorkCardProps) {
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
  const badgeInfo = work.badge ? BADGE_META[work.badge] : null;

  return (
    <article
      id={`work-${work.id}`}
      className={`group flex flex-col overflow-hidden rounded-[22px] border bg-[var(--surface)] transition-[border-color,box-shadow,transform] duration-200 scroll-mt-24 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card)] ${
        isHighlighted
          ? 'border-[var(--foreground)] ring-2 ring-[var(--foreground)]/15'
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
          className="relative block h-full w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--foreground)]"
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

        {/* Top-left Category & Calm Monochrome Status Badges */}
        <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-black/72 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md">
            {work.categoryLabel}
          </span>
          {badgeInfo && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-black/72 px-2.5 py-1 font-mono text-[11px] font-medium text-white/95 backdrop-blur-md">
              <span className={`size-1.5 rounded-full ${badgeInfo.dotClass}`} aria-hidden="true" />
              {badgeInfo.label}
            </span>
          )}
        </div>

        {/* Top-right Theme Sync Indicator or Zoom Button */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          {work.lightImage && selectedGalleryIdx === null && (
            <span className="pointer-events-none inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/68 px-2.5 py-1 font-mono text-[10.5px] text-white backdrop-blur-md">
              {isDark ? <Moon className="size-3" /> : <Sun className="size-3" />}
              {isDark ? '深色实机' : '浅色实机'}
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
          <span className="truncate rounded-full bg-black/58 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md">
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
              className="press pointer-events-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-black/78 px-3 py-1.5 font-mono text-[11.5px] font-medium text-white shadow-sm backdrop-blur-md transition-colors hover:border-white/55 hover:bg-black/92"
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
                    ? 'border-[var(--foreground)]/55 bg-[var(--surface)] text-[var(--foreground)] shadow-xs'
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
        {/* Swiss-Monochrome Architectural Spec Cells */}
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          {work.metrics.map((metric) => (
            <span
              key={metric}
              className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--muted)]/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--foreground)]/88"
            >
              {metric}
            </span>
          ))}
        </div>

        <h2 className="m-0 font-display text-[20px] leading-[1.3] font-normal tracking-[-0.015em] text-[var(--foreground)]">
          {work.title}
        </h2>
        <p className="mt-1.5 mb-0 text-[13px] leading-snug font-medium text-[var(--foreground)]/72">
          {work.subtitle}
        </p>
        <p className="mt-3 mb-5 flex-1 text-[14px] leading-[1.68] text-[var(--muted-foreground)]">
          {work.summary}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {work.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--muted)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted-foreground)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <GlassButtonGroup
            aria-label={`${work.title} 操作`}
            material="clear"
            size="sm"
          >
            <GlassButtonGroupItem
              onClick={() => {
                window.__aeAudio?.play('tick');
                onInspect(work);
              }}
            >
              <FileText className="size-3.5" />
              档案规格
            </GlassButtonGroupItem>

            {work.actionHref && work.actionLabel && (
              <>
                <GlassButtonGroupSeparator />
                {isActionMedia ? (
                  <GlassButtonGroupItem
                    onClick={() =>
                      openModal(isActionVideo ? 'video' : 'image', work.actionHref!, work.title)
                    }
                  >
                    {isActionVideo ? <Play className="size-3" /> : <Expand className="size-3" />}
                    {work.actionLabel}
                  </GlassButtonGroupItem>
                ) : (
                  <GlassButtonGroupItem asChild>
                    <a
                      href={work.actionHref}
                      target={work.external ? '_blank' : undefined}
                      rel={work.external ? 'noopener noreferrer' : undefined}
                    >
                      <span>{work.actionLabel}</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </GlassButtonGroupItem>
                )}
              </>
            )}
          </GlassButtonGroup>
        </div>
      </div>
    </article>
  );
}

export default function WorksExplorer() {
  const [category, setCategory] = useState<FilterId>('all');
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<ScopeMode>('all');
  const [sortMode, setSortMode] = useState<SortMode>('curated');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [inspectedWork, setInspectedWork] = useState<WorkItem | null>(null);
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
    const list = WORKS.filter((w) => {
      if (category !== 'all' && w.category !== category) return false;
      if (scope === 'dec2026' && w.badge !== 'New' && w.badge !== 'Updated') return false;
      if (scope === 'interactive' && w.badge !== 'Live' && !w.video) return false;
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

    if (sortMode === 'newest') {
      return [...list].sort((a, b) => b.year.localeCompare(a.year));
    }
    if (sortMode === 'gallery') {
      return [...list].sort((a, b) => (b.gallery?.length ?? 0) - (a.gallery?.length ?? 0));
    }
    return list;
  }, [category, query, scope, sortMode]);

  const hasFilters =
    category !== 'all' || query.trim() !== '' || scope !== 'all' || sortMode !== 'curated';

  const resetFilters = () => {
    window.__aeAudio?.play('toggle');
    setCategory('all');
    setQuery('');
    setScope('all');
    setSortMode('curated');
  };

  return (
    <div className="space-y-8">
      {/* Liquid Glass Filter, Search, Scope Group & Select Stage */}
      <div className="relative overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--stage)] p-4 sm:p-6">
        <div className="stage-grid pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 flex flex-col gap-4">
          {/* Row 1: GlassTabs Category Lens */}
          <div className="-mx-1 max-w-full overflow-x-auto px-1 py-1">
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

          {/* Row 2: GlassInput + GlassButtonGroup Scope + GlassSelect Sort */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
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

              <GlassButtonGroup aria-label="档案范围切换" material="clear" size="md">
                <GlassButtonGroupItem
                  onClick={() => {
                    window.__aeAudio?.play('tick');
                    setScope('all');
                  }}
                  className={scope === 'all' ? 'font-bold underline underline-offset-4' : 'opacity-75'}
                >
                  全部档案
                </GlassButtonGroupItem>
                <GlassButtonGroupSeparator />
                <GlassButtonGroupItem
                  onClick={() => {
                    window.__aeAudio?.play('tick');
                    setScope((s) => (s === 'dec2026' ? 'all' : 'dec2026'));
                  }}
                  className={scope === 'dec2026' ? 'font-bold underline underline-offset-4' : 'opacity-75'}
                >
                  2026.12 新作
                </GlassButtonGroupItem>
                <GlassButtonGroupSeparator />
                <GlassButtonGroupItem
                  onClick={() => {
                    window.__aeAudio?.play('tick');
                    setScope((s) => (s === 'interactive' ? 'all' : 'interactive'));
                  }}
                  className={scope === 'interactive' ? 'font-bold underline underline-offset-4' : 'opacity-75'}
                >
                  在线与成片
                </GlassButtonGroupItem>
              </GlassButtonGroup>
            </div>

            <div className="w-full sm:w-52">
              <GlassSelect
                label={<span className="sr-only">排序方式</span>}
                tempo="quick"
                value={sortMode}
                onValueChange={(v) => {
                  if (v === 'curated' || v === 'newest' || v === 'gallery') {
                    window.__aeAudio?.play('tick');
                    setSortMode(v);
                  }
                }}
                options={[
                  { value: 'curated', label: '排序：精选主推序' },
                  { value: 'newest', label: '排序：时间由近及远' },
                  { value: 'gallery', label: '排序：多图全案优先' },
                ]}
                className="!w-full !gap-0 [&>label]:sr-only [&_button]:!h-10 [&_button]:!text-[13.5px]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rail)] pt-3 text-[12px] text-[var(--muted-foreground)]">
            <div className="flex flex-wrap items-center gap-2 font-mono">
              <span>
                当前呈现 <strong className="text-[var(--foreground)]">{filteredWorks.length}</strong> / {WORKS.length} 项档案
              </span>
              <span className="opacity-40">·</span>
              <span>点击主图可全屏灯箱放大，点击「档案规格」可打开玻璃规格卡</span>
            </div>

            {hasFilters && (
              <GlassButton
                size="sm"
                material="clear"
                icon={<RotateCcw className="size-3.5" />}
                iconPosition="start"
                onClick={resetFilters}
              >
                重置筛选
              </GlassButton>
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
              onInspect={setInspectedWork}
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

      {/* Controlled Liquid Glass Spec Sheet Dialog */}
      <GlassDialog
        open={inspectedWork !== null}
        onOpenChange={(open) => {
          if (!open) setInspectedWork(null);
        }}
      >
        <GlassDialogContent className="!w-[min(34rem,calc(100%-2rem))]">
          {inspectedWork && (
            <>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] opacity-65">
                <span>
                  {inspectedWork.categoryLabel} · {inspectedWork.year}
                </span>
                <span>ARCHIVE SPEC</span>
              </div>
              <GlassDialogTitle className="!text-[19px] !leading-snug">
                {inspectedWork.title}
              </GlassDialogTitle>
              <GlassDialogDescription className="!text-[13.5px] !leading-relaxed">
                {inspectedWork.subtitle}
              </GlassDialogDescription>

              <div className="min-h-0 space-y-3.5 overflow-y-auto pr-0.5">
                <div className="flex flex-wrap gap-1.5">
                  {inspectedWork.metrics.map((m) => (
                    <span
                      key={m}
                      className="rounded-lg border border-current/12 bg-current/[0.06] px-2.5 py-1 font-mono text-[11.5px] font-medium"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <p className="m-0 text-[13.5px] leading-[1.7] opacity-85">
                  {inspectedWork.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {inspectedWork.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-current/12 px-2.5 py-0.5 font-mono text-[11px] opacity-75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <GlassDialogFooter>
                <GlassDialogClose variant="quiet">关闭</GlassDialogClose>
                {inspectedWork.video ? (
                  <GlassDialogClose
                    variant="solid"
                    onClick={() => openModal('video', inspectedWork.video!, inspectedWork.title)}
                  >
                    <Play className="size-4 fill-current" />
                    有声播放成片
                  </GlassDialogClose>
                ) : inspectedWork.actionHref &&
                  !inspectedWork.actionHref.endsWith('.webp') &&
                  !inspectedWork.actionHref.endsWith('.mp4') ? (
                  <GlassDialogClose
                    variant="solid"
                    onClick={() => {
                      window.location.href = inspectedWork.actionHref!;
                    }}
                  >
                    {inspectedWork.actionLabel ?? '打开项目'}
                  </GlassDialogClose>
                ) : (
                  <GlassDialogClose
                    variant="solid"
                    onClick={() =>
                      openModal(
                        'image',
                        inspectedWork.lightImage && !isDark
                          ? inspectedWork.lightImage
                          : inspectedWork.image,
                        inspectedWork.title
                      )
                    }
                  >
                    <Expand className="size-4" />
                    高清灯箱预览
                  </GlassDialogClose>
                )}
              </GlassDialogFooter>
            </>
          )}
        </GlassDialogContent>
      </GlassDialog>
    </div>
  );
}
