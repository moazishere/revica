import type { Metadata } from 'next'
import { site } from './site'

/**
 * Builds complete per-page metadata. Next.js replaces nested objects like `openGraph`
 * instead of merging them, so every page gets the full set from here.
 */
export function pageMeta({
  title,
  description,
  path,
  absoluteTitle = false,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  absoluteTitle?: boolean
  type?: 'website' | 'article'
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: 'en_US',
      title: fullTitle,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  }
}
