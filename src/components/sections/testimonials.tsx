import { Section } from '@/components/ui/section';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { Quote } from 'lucide-react';
import type { Testimonial } from '@/lib/types';

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;

  return (
    <Section id="testimonials" eyebrow="Word of mouth" title="Testimonials">
      <RevealGroup className="grid gap-5 sm:grid-cols-2">
        {items.map((t) => (
          <RevealItem key={t.name}>
            <div className="rounded-md border border-surface-border bg-surface p-6">
              <Quote className="h-5 w-5 text-signal" aria-hidden />
              <p className="mt-3 text-[14px] leading-relaxed text-paper-muted">{t.quote}</p>
              <p className="mt-4 font-mono text-2xs uppercase tracking-wide text-paper-faint">
                {t.name} · {t.role}
              </p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
