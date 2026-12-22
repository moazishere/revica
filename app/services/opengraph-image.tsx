import { renderOg, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Revica services: websites, apps and systems, SEO and AI search, Google Ads, social media and AI systems.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOg({ eyebrow: 'Services', title: 'Six verbs.', accentLine: 'One studio.', accent: 'pink' })
}
