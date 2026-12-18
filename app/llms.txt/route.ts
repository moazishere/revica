import { site, absoluteUrl } from '@/lib/site'
import { services } from '@/content/services'
import { caseStudies } from '@/content/work'
import { phases } from '@/content/growth'
import { homeFaqs } from '@/content/faqs'

export const dynamic = 'force-static'

/** llms.txt — a plain-text map of the site for AI assistants (https://llmstxt.org). Generated from the same content as the pages. */
export function GET() {
  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.summary} ${site.description}`,
    '',
    `- Website: ${site.url}`,
    `- Email: ${site.email}`,
    `- Instagram: ${site.instagram.url} (${site.instagram.handle})`,
    '- Serves: small and medium-sized businesses across the United States (main market), plus Lebanon and the Gulf',
    '- Works: fully online, in English',
    '',
    '## Services',
    '',
    ...services.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.short}`),
    '',
    '## The Growth Plan',
    '',
    `- [Growth plan](${absoluteUrl('/growth-plan')}): a 90-day plan covering website, Google Ads, SEO and AI search, Google Business Profile, reviews and social media, run by one team with one monthly report.`,
    ...phases.map((p) => `  - ${p.days} — ${p.name}: ${p.promise} ${p.text}`),
    '',
    '## Case studies',
    '',
    ...caseStudies.map((c) => {
      const stats = c.headlineStats.map((s) => `${s.value} ${s.label}${s.detail ? ` (${s.detail})` : ''}`).join('; ')
      return `- [${c.client} — ${c.h1.join(' ')}](${absoluteUrl(`/work/${c.slug}`)}): ${c.teaser}${stats ? ` Results: ${stats}.` : ''}`
    }),
    '',
    '## FAQ',
    '',
    ...homeFaqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Other pages',
    '',
    `- [About](${absoluteUrl('/about')})`,
    `- [Contact](${absoluteUrl('/contact')})`,
    `- [Privacy](${absoluteUrl('/privacy')})`,
    '',
  ]
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
