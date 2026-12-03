import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://gangishettysanjana.com'
  const now = new Date()

  return [
    { url: base, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/projects/flairx`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/projects/meridian`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/projects/fireside`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ]
}
