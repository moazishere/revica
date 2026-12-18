import { renderOg, ogSize, ogContentType } from '@/lib/og'

export const alt = 'About Revica — an online web design and growth studio.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOg({ eyebrow: 'About', title: 'A studio built', accentLine: 'to be remembered.', accent: 'blue' })
}
