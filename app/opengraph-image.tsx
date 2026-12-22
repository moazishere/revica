import { renderOg, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Revica — web design, SEO and AI systems for US businesses. Built to be remembered.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOg({
    eyebrow: 'Websites · Growth · AI systems',
    title: 'Built to be',
    accentLine: 'remembered.',
    accent: 'lime',
    footer: 'revicatech.com',
  })
}
