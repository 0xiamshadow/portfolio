import type { Metadata } from 'next';
import { Container } from '@/components/ui/container';
import { WriteupsList } from '@/components/sections/writeups-list';
import { getWriteups } from '@/lib/content';
import { siteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: 'Writeups',
  description: 'Vulnerability-class notes and lab writeups, tagged by severity.',
  alternates: {
    canonical: `${siteUrl}/writeups`,
    types: { 'application/rss+xml': `${siteUrl}/writeups/feed.xml` },
  },
};

export default function WriteupsPage() {
  const writeups = getWriteups();

  return (
    <Container className="py-16 sm:py-20">
      <div className="mb-10 max-w-2xl">
        <p className="mb-3 font-mono text-2xs uppercase tracking-[0.14em] text-signal">All writeups</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-paper">Writeups</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-paper-muted">
          Each entry is tagged with the severity of the vulnerability class it covers — the same taxonomy a real
          finding would carry in a report.
        </p>
      </div>
      <WriteupsList writeups={writeups} />
    </Container>
  );
}
