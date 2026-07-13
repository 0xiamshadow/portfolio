import { Section } from '@/components/ui/section';
import { Chip } from '@/components/ui/card';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import type { ExperienceEntry } from '@/lib/types';

export function Experience({ entries }: { entries: ExperienceEntry[] }) {
  if (entries.length === 0) return null;

  return (
    <Section
      id="experience"
      eyebrow="Practical experience"
      title="Where the reps came from"
      description="No client engagements yet — this is the structured lab and range work that built the fundamentals."
    >
      <RevealGroup as="ol" className="relative space-y-8 border-l border-surface-border pl-8">
        {entries.map((entry) => (
          <RevealItem key={entry.platform} as="li" className="relative">
            <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-signal" />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-base font-semibold text-paper">{entry.platform}</h3>
              <span className="font-mono text-2xs uppercase tracking-wide text-signal">{entry.headline}</span>
            </div>
            <p className="mt-1 font-mono text-2xs text-paper-faint">{entry.metric}</p>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-paper-muted">{entry.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
