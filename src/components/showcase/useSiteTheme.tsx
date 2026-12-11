import { useEffect, useState } from 'react';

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
