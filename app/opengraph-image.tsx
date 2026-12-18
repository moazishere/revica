import { renderOg, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Revica — web design, SEO and growth marketing for US small businesses. Built to be remembered.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOg({
    eyebrow: 'Web · SEO · Growth · AI',
    title: 'Built to be',
    accentLine: 'remembered.',
    accent: 'lime',
    footer: 'revicatech.com',
  })
}
