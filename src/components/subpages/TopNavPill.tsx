import { useEffect, useState } from 'react';
import { GlassTabs, type GlassTabOption } from '@/components/liquid-glass';

export type NavId = 'home' | 'works' | 'demos' | 'writing' | 'about';

const NAV_ITEMS: readonly (GlassTabOption<NavId> & { href: string })[] = [
  { value: 'home', label: '首页', href: '/' },
  { value: 'works', label: '作品', href: '/works/' },
  { value: 'demos', label: '实验室', href: '/demos/' },
  { value: 'writing', label: '文章', href: '/writing/' },
  { value: 'about', label: '关于', href: '/about/' },
];

function navFromPathname(pathname: string): NavId {
  if (pathname.startsWith('/works')) return 'works';
  if (pathname.startsWith('/demos')) return 'demos';
  if (pathname.startsWith('/writing')) return 'writing';
  if (pathname.startsWith('/about')) return 'about';
  return 'home';
}

export interface TopNavPillProps {
  activeNav?: NavId;
}

export default function TopNavPill({ activeNav = 'home' }: TopNavPillProps) {
  const [current, setCurrent] = useState<NavId>(activeNav);

  useEffect(() => {
    const syncFromLocation = () => {
      setCurrent(navFromPathname(window.location.pathname));
    };
    syncFromLocation();
    document.addEventListener('astro:page-load', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      document.removeEventListener('astro:page-load', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  const handleNavChange = (next: NavId) => {
    window.__aeAudio?.play('tick');
    setCurrent(next);
    if (typeof window === 'undefined') return;
    const target = NAV_ITEMS.find((item) => item.value === next);
    if (!target) return;
    if (navFromPathname(window.location.pathname) === next && window.location.pathname === target.href) {
      return;
    }
    // Trigger a real anchor click so Astro's <ClientRouter /> runs a smooth View Transition
    // while this persisted GlassTabs lens glides cleanly to the selected tab.
    const link = document.createElement('a');
    link.href = target.href;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <GlassTabs<NavId>
      aria-label="主导航"
      value={current}
      onValueChange={handleNavChange}
      options={NAV_ITEMS}
      size="md"
    />
  );
}
