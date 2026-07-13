import { Section } from '@/components/ui/section';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import type { ToolEntry } from '@/lib/types';

export function Tools({ items }: { items: ToolEntry[] }) {
  return (
    <Section
      id="tools"
      eyebrow="Daily driver"
      title="Tools"
      description="Not the full toolbox — just what actually gets opened first, and why."
    >
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.03}>
        {items.map((tool) => (
          <RevealItem key={tool.name}>
            <div className="rounded-md border border-surface-border bg-surface p-5">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-display text-[14px] font-semibold text-paper">{tool.name}</h3>
                <span className="font-mono text-2xs uppercase tracking-wide text-signal">{tool.category}</span>
              </div>
              <p className="text-[13px] leading-relaxed text-paper-muted">{tool.use}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
