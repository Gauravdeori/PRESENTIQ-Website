import type { MetadataRoute } from 'next'
import { siteUrl } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-06')
  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/pilot`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
  ]
}
