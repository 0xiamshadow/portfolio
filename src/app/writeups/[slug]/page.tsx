import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Chip } from '@/components/ui/card';
import { SeverityTag } from '@/components/ui/severity-tag';
import { getSiteConfig, getWriteupBySlug, getWriteups } from '@/lib/content';
import { siteUrl } from '@/lib/site-url';

export function generateStaticParams() {
  return getWriteups().map((w) => ({ slug: w.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const writeup = getWriteupBySlug(params.slug);
  if (!writeup) return {};
  return {
    title: writeup.title,
    description: writeup.summary,
    alternates: { canonical: `${siteUrl}/writeups/${writeup.slug}` },
  };
}

export default function WriteupDetailPage({ params }: { params: { slug: string } }) {
  const writeup = getWriteupBySlug(params.slug);
  if (!writeup) notFound();
  const site = getSiteConfig();

  const pageUrl = `${siteUrl}/writeups/${writeup.slug}`;
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: writeup.title,
    description: writeup.summary,
    author: { '@type': 'Person', name: site.name, url: siteUrl },
    ...(writeup.date ? { datePublished: writeup.date } : {}),
    mainEntityOfPage: pageUrl,
  };

  return (
    <Container className="py-16 sm:py-20">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger -- static JSON-LD built
        // from our own typed content, not user-supplied HTML.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Link href="/writeups" className="mb-8 inline-flex items-center gap-2 text-[13px] text-paper-muted hover:text-signal">
        <ArrowLeft className="h-3.5 w-3.5" /> All writeups
      </Link>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <SeverityTag severity={writeup.severity} />
        <Chip>{writeup.vulnClass}</Chip>
        <span className="font-mono text-2xs text-paper-faint">{writeup.source}</span>
      </div>

      <h1 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
        {writeup.title}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-paper-muted">{writeup.summary}</p>

      <div className="prose-console mt-10 border-t border-surface-border pt-10" dangerouslySetInnerHTML={{ __html: writeup.contentHtml }} />
    </Container>
  );
}
