/**
 * Canonical site origin. Shared by root metadata, sitemap.ts, robots.ts,
 * the JSON-LD blocks, and the writeups RSS feed so there's exactly one
 * NEXT_PUBLIC_SITE_URL fallback to keep in sync, instead of five.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
