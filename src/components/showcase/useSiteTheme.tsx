import { useEffect, useState } from 'react';
import type { WorkBadge } from '@/data/siteData';

export type SiteTheme = 'light' | 'dark';

function readDomTheme(): SiteTheme {
  if (typeof document === 'undefined') return 'light';
  const root = document.documentElement;
  if (root.dataset.theme === 'dark' || root.classList.contains('dark')) return 'dark';
  return 'light';
}

export function useSiteTheme(): SiteTheme {
  const [theme, setTheme] = useState<SiteTheme>(() => readDomTheme());

  useEffect(() => {
    const sync = () => setTheme(readDomTheme());
    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail === 'dark' || detail === 'light') {
        setTheme(detail);
      } else {
        sync();
      }
    };

    sync();
    window.addEventListener('ae-theme-change', onCustom);
    document.addEventListener('ae:theme-change', onCustom);

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });

    return () => {
      window.removeEventListener('ae-theme-change', onCustom);
      document.removeEventListener('ae:theme-change', onCustom);
      observer.disconnect();
    };
  }, []);

  return theme;
}

export function openSiteModal(type: 'video' | 'image', src: string, title: string) {
  if (typeof window === 'undefined') return;
  window.__aeAudio?.play('shutter');
  if (window.openMediaModal) {
    window.openMediaModal(type, src, title);
  } else {
    window.open(src, '_blank', 'noopener,noreferrer');
  }
}

export function triggerGlassRefresh() {
  if (typeof window === 'undefined') return;
  requestAnimationFrame(() => {
    window.dispatchEvent(new Event('resize'));
  });
}

export function MicroBadge({
  badge,
  className = '',
}: {
  badge: WorkBadge;
  className?: string;
}) {
  if (badge === 'New') {
    return (
      <span
        className={`inline-flex items-center rounded-full border border-[#3291ff]/30 bg-[#3291ff]/12 px-1.5 py-[2px] font-mono text-[10px] leading-none font-medium tracking-[0.02em] text-[#0a6cff] dark:border-[#3291ff]/35 dark:bg-[#3291ff]/18 dark:text-[#7cb0ff] ${className}`}
      >
        New
      </span>
    );
  }
  if (badge === 'Updated') {
    return (
      <span
        className={`inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/12 px-1.5 py-[2px] font-mono text-[10px] leading-none font-medium tracking-[0.02em] text-amber-700 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300 ${className}`}
      >
        Updated
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-emerald-600/25 bg-emerald-500/12 px-1.5 py-[2px] font-mono text-[10px] leading-none font-medium tracking-[0.02em] text-[#007044] dark:border-emerald-400/30 dark:bg-emerald-400/15 dark:text-[#4fd6a0] ${className}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      Live
    </span>
  );
}
