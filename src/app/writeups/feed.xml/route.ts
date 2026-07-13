import { getSiteConfig, getWriteups } from '@/lib/content';
import { siteUrl } from '@/lib/site-url';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const site = getSiteConfig();
  const writeups = getWriteups();

  const items = writeups
    .map((w) => {
      const url = `${siteUrl}/writeups/${w.slug}`;
      const pubDate = (w.date ? new Date(w.date) : new Date()).toUTCString();
      return `
    <item>
      <title>${escapeXml(w.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(w.summary)}</description>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.name)} — Writeups</title>
    <link>${siteUrl}/writeups</link>
    <description>${escapeXml(site.seo.description)}</description>
    <language>en</language>${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
