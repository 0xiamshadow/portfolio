import { Section } from '@/components/ui/section';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import type { EducationEntry } from '@/lib/types';

export function Education({ items }: { items: EducationEntry[] }) {
  if (items.length === 0) return null;

  return (
    <Section id="education" eyebrow="Education" title="Formal training">
      <RevealGroup className="space-y-4">
        {items.map((edu) => (
          <RevealItem key={edu.degree}>
            <div className="rounded-md border border-surface-border bg-surface p-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-[15px] font-semibold text-paper">{edu.degree}</h3>
                <span className="font-mono text-2xs uppercase tracking-wide text-paper-faint">{edu.period}</span>
              </div>
              <p className="mt-1 text-[14px] text-paper-muted">{edu.institution}</p>
              <p className="mt-3 text-[14px] leading-relaxed text-paper-muted">{edu.details}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
