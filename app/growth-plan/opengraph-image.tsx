import { renderOg, ogSize, ogContentType } from '@/lib/og'

export const alt = 'The Revica Growth Plan: 90 days to get found, chosen and remembered.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOg({
    eyebrow: 'The Growth Plan',
    title: '90 days to get found,',
    accentLine: 'chosen and remembered.',
    accent: 'lime',
    stats: [
      { value: '01', label: 'Foundation · days 1–30' },
      { value: '02', label: 'Visibility · days 31–60' },
      { value: '03', label: 'Momentum · days 61–90' },
    ],
  })
}
