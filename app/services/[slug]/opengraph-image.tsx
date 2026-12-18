import { renderOg, ogSize, ogContentType } from '@/lib/og'
import { services, getService } from '@/content/services'

export const alt = 'Revica service: what’s included, how it works and answers to common questions.'
export const size = ogSize
export const contentType = ogContentType

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = getService(slug)!
  return renderOg({
    eyebrow: `Service ${s.n} — ${s.name}`,
    title: s.h1[0],
    accentLine: s.h1[1],
    accent: s.accent,
  })
}
