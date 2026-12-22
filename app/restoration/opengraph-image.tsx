import { renderOg, ogSize, ogContentType } from '@/lib/og'
import { restoration as r } from '@/content/restoration'

export const alt = 'Revica: AI operations assistant for restoration companies.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOg({
    eyebrow: 'AI for restoration companies',
    title: r.h1[0],
    accentLine: r.h1[1],
    accent: 'lime',
    stats: [
      { value: 'Organize', label: 'Clear job summaries' },
      { value: 'Flag', label: 'By your procedures' },
      { value: 'Track', label: 'Until it is done' },
    ],
  })
}
