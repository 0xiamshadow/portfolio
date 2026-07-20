import { Section } from '@/components/ui/section';
import { Reveal } from '@/components/ui/reveal';
import type { SiteConfig } from '@/lib/types';

export function Achievements({ site }: { site: SiteConfig }) {
  return (
    <Section
      id="achievements"
      eyebrow="By the numbers"
      title="Achievements"
      description="The count is only useful with the receipt attached — every figure here links back to the platform that verifies it."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {site.ledger.map((entry, i) => (
          <Reveal key={entry.label} delay={i * 0.05}>
            <div className="flex h-full flex-col justify-between rounded-md border border-surface-border bg-surface p-6">
              <span className="font-display text-3xl font-semibold tracking-tight text-signal">
                {entry.value}
              </span>
              <span className="mt-3 font-mono text-2xs uppercase tracking-wide text-paper-faint">
                {entry.label}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
