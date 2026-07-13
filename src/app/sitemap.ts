import type { MetadataRoute } from 'next';
import { getProjects, getWriteups } from '@/lib/content';
import { siteUrl } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/projects', '/writeups'].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const projectRoutes = getProjects().map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  const writeupRoutes = getWriteups().map((w) => ({
    url: `${siteUrl}/writeups/${w.slug}`,
    lastModified: w.date ? new Date(w.date) : new Date(),
  }));

  return [...staticRoutes, ...projectRoutes, ...writeupRoutes];
}
