import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/site'
import { services } from '@/content/services'
import { caseStudies } from '@/content/work'

const updated = new Date('2026-12-22')

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly') => ({
    url: absoluteUrl(path),
    lastModified: updated,
    changeFrequency,
    priority,
  })
  return [
    page('/', 1, 'weekly'),
    page('/growth-plan', 0.9),
    page('/services', 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.8)),
    page('/restoration', 0.8),
    page('/work', 0.8),
    ...caseStudies.map((c) => page(`/work/${c.slug}`, 0.8)),
    page('/about', 0.6),
    page('/contact', 0.6),
    page('/privacy', 0.2, 'yearly'),
  ]
}
