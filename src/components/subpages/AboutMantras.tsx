import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion';
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from '@/components/liquid-glass';
import { MANTRAS } from '@/data/siteData';

export default function AboutMantras() {
  return (
    <div className="flex flex-col gap-5">
      <div className="relative overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--stage)] p-4 sm:p-5">
        <div className="stage-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative z-10">
          <GlassAccordion variant="tiles" tempo="quick" defaultValue={['01']}>
            {MANTRAS.map((m) => (
              <GlassAccordionItem key={m.num} value={m.num}>
                <GlassAccordionTrigger className="!py-3.5 !text-[15px]">
                  <span className="inline-flex items-baseline gap-2.5">
                    <span className="font-mono text-[11.5px] font-semibold opacity-55">
                      {m.num}
                    </span>
                    <span>{m.title}</span>
                  </span>
                </GlassAccordionTrigger>
                <GlassAccordionContent className="!text-[14px] !leading-[1.72]">
                  {m.desc}
                </GlassAccordionContent>
              </GlassAccordionItem>
            ))}
          </GlassAccordion>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <GlassButtonGroup aria-label="工作室快捷导航" material="clear" size="md">
          <GlassButtonGroupItem asChild>
            <a href="/works/">浏览 16 项作品</a>
          </GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem asChild>
            <a href="/demos/">进入交互实验室</a>
          </GlassButtonGroupItem>
          <GlassButtonGroupSeparator />
          <GlassButtonGroupItem asChild>
            <a href="/writing/ai-mantras/">阅读完整心法长文</a>
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>
    </div>
  );
}
