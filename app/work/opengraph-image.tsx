import { renderOg, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Revica case studies: Tracecool and Taiba Dates.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOg({
    eyebrow: 'Selected work',
    title: 'Real problems.',
    accentLine: 'What changed.',
    accent: 'pink',
    stats: [
      { value: '2.3×', label: 'Google clicks · Tracecool' },
      { value: 'Page 1', label: 'Homepage · Tracecool' },
      { value: '0 → 1', label: 'First website · Taiba' },
    ],
  })
}
