import { cn } from '@/lib/utils';
import { Container } from './container';
import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
  return (
    <section id={id} className={cn('scroll-mt-20 border-t border-surface-border py-20 sm:py-24', className)}>
      <Container>
        <div className="mb-12 max-w-2xl">
          {eyebrow && (
            <p className="mb-3 font-mono text-2xs uppercase tracking-[0.14em] text-signal">{eyebrow}</p>
          )}
          <h2 className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
            {title}
          </h2>
          {description && <p className="mt-3 text-[15px] leading-relaxed text-paper-muted">{description}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}
