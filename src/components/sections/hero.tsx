'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Circle } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { LinkButton } from '@/components/ui/button';
import type { SiteConfig } from '@/lib/types';

export function Hero({ site }: { site: SiteConfig }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-14 sm:pt-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
              {site.name}
            </span>
            <span className="font-mono text-sm text-paper-faint">@{site.handle}</span>
          </div>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface px-3 py-1">
            <Circle className="h-2 w-2 fill-signal text-signal" />
            <span className="font-mono text-2xs uppercase tracking-wide text-paper-muted">
              Open to opportunities · {site.location}
            </span>
          </div>

          <p className="mb-4 font-mono text-2xs uppercase tracking-[0.14em] text-signal">
            {site.heroEyebrow}
          </p>

          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-paper sm:text-5xl">
            {site.tagline}
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-paper-muted">
            {site.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <LinkButton href="/projects" variant="primary">
              View projects <ArrowRight className="h-4 w-4" />
            </LinkButton>
            <LinkButton href={site.resumeFile} variant="outline">
              Download resume
            </LinkButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-14 overflow-hidden rounded-md border border-surface-border bg-surface"
        >
          <div className="pointer-events-none absolute inset-0 -translate-x-full animate-sweep bg-gradient-to-r from-transparent via-signal/10 to-transparent" />
          <dl className="grid grid-cols-1 divide-y divide-surface-border sm:grid-cols-5 sm:divide-y-0 sm:divide-x">
            {site.ledger.map((entry) => (
              <div key={entry.label} className="px-5 py-4">
                <dt className="font-mono text-2xs uppercase tracking-wide text-paper-faint">{entry.label}</dt>
                <dd className="mt-1 font-display text-lg font-semibold text-paper">{entry.value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </Container>
    </section>
  );
}
