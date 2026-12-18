import { renderOg, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Contact Revica — start a project or get a free growth audit.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOg({
    eyebrow: 'Contact',
    title: 'Let’s build something',
    accentLine: 'worth remembering.',
    accent: 'lime',
    footer: 'revicatech@gmail.com · @_revica_',
  })
}
