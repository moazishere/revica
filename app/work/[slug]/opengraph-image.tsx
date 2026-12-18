import { renderOg, ogSize, ogContentType } from '@/lib/og'
import { caseStudies, getCaseStudy } from '@/content/work'

export const alt = 'Revica case study: the problem, what we built and the results.'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = getCaseStudy(slug)!
  return renderOg({
    eyebrow: `Case study — ${c.client}`,
    title: c.h1[0],
    accentLine: c.h1[1],
    accent: c.accent === 'blue' ? 'lime' : c.accent,
    stats: c.headlineStats.length ? c.headlineStats.slice(0, 3).map((s) => ({ value: s.value, label: s.label })) : undefined,
  })
}
