import type { MetadataRoute } from 'next';
import { getDestinations, getPublishedPackages } from '../lib/catalog';
import { siteConfig } from '../lib/siteConfig';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/destinations`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/packages`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/hotels`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/plan-your-trip`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const destinationRoutes: MetadataRoute.Sitemap = getDestinations().map((d) => ({
    url: `${base}/destinations/${d.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const packageRoutes: MetadataRoute.Sitemap = getPublishedPackages().map((p) => ({
    url: `${base}/packages/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...destinationRoutes, ...packageRoutes];
}
