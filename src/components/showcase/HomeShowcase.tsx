import type { ReactNode } from 'react';
import { StudioHero } from './StudioHero';
import { PackagingChapter } from './PackagingChapter';
import { CinemaChapter } from './CinemaChapter';
import { SystemsChapter } from './SystemsChapter';
import { ObjectsAndWritingChapter } from './ObjectsAndWritingChapter';
import { useSiteTheme } from './useSiteTheme';

export function HomeShowcase(_props?: { children?: ReactNode }) {
  const theme = useSiteTheme();

  return (
    <div className="w-full bg-background text-foreground">
      {/* Chapter 00 — Editorial Studio Hero + Living Showreel Plinth + Architectural Index Bar */}
      <StudioHero />

      {/* Chapter 01 — 01 / BRAND & STRUCTURAL PACKAGING · 老字号新国潮包装全案四部曲 */}
      <PackagingChapter />

      {/* Chapter 02 — 02 / CINEMA & NARRATIVE · AI 影视与代码化制片 */}
      <CinemaChapter theme={theme} />

      {/* Chapter 03 — 03 / SOFTWARE & INDUSTRIAL SYSTEMS · 独立软件、多 Agent 与工业排程 */}
      <SystemsChapter theme={theme} />

      {/* Chapter 04 — 04 / IP, OBJECTS & WRITING · 原创 IP 与深度专栏 */}
      <ObjectsAndWritingChapter />
    </div>
  );
}

export default HomeShowcase;
