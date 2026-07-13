import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Nav } from '@/components/layout/nav';
import { Footer } from '@/components/layout/footer';
import { SkipLink } from '@/components/layout/skip-link';
import { getAvailableNavSections, getSiteConfig } from '@/lib/content';
import { siteUrl } from '@/lib/site-url';

// Self-hosted via next/font: fetched once at build time, served from this
// origin, zero extra DNS/connection round-trip, and no render-blocking
// <link rel="stylesheet"> to fonts.googleapis.com. Same families/weights
// as before, same CSS variable names, so tailwind.config.ts is untouched.
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const site = getSiteConfig();
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: site.seo.title,
      template: `%s — ${site.name}`,
    },
    description: site.seo.description,
    alternates: {
      canonical: siteUrl,
      types: {
        'application/rss+xml': `${siteUrl}/writeups/feed.xml`,
      },
    },
    openGraph: {
      title: site.seo.title,
      description: site.seo.description,
      url: siteUrl,
      siteName: site.name,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: site.seo.title,
      description: site.seo.description,
    },
    icons: {
      icon: '/favicon.svg',
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const site = getSiteConfig();
  const navLinks = getAvailableNavSections();

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    url: siteUrl,
    email: `mailto:${site.email}`,
    address: site.location,
    sameAs: [site.github, site.linkedin].filter(Boolean),
  };

  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger -- static JSON-LD built
          // from our own typed site config, not user-supplied HTML.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SkipLink />
        <Nav resumeFile={site.resumeFile} links={navLinks} />
        <main id="main">{children}</main>
        <Footer site={site} />
      </body>
    </html>
  );
}
