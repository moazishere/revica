import Link from 'next/link'
import type { CSSProperties } from 'react'
import { pageMeta } from '@/lib/meta'
import { caseStudies } from '@/content/work'
import { Breadcrumbs, BrowserFrame } from '@/components/ui'

export const metadata = pageMeta({
  title: 'Work — Case Studies in Web Design, SEO & Growth',
  description:
    'Case studies from Revica: how we rebuilt Tracecool’s HVAC website to more than double its Google clicks, and gave Taiba Dates a catalog customers can browse without a WhatsApp chat.',
  path: '/work',
})

const accents = { blue: 'var(--blue)', pink: 'var(--pink)', lime: 'var(--lime)' } as const

export default function WorkPage() {
  return (
    <>
      <section className="page-hero section--ink" data-chapter="00" data-name="Work">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Work', path: '/work' }]} />
          <p className="eyebrow mono lime">Selected work</p>
          <h1 className="page-hero__title serif">
            Real problems. <em>What changed.</em>
          </h1>
          <p className="page-hero__lede">Every project starts with a conversation about what is not working. Here is what we heard, what we built, and what happened next.</p>
        </div>
      </section>

      <section className="section section--pink" id="cases" data-chapter="01" data-name="Case studies">
        <div className="container">
          <ol className="cases">
            {caseStudies.map((c) => (
              <li key={c.slug} className="case-card reveal" style={{ '--accent': accents[c.accent] } as CSSProperties}>
                <Link href={`/work/${c.slug}`}>
                  <BrowserFrame url={c.displayUrl || c.client.toLowerCase()} className="case-card__frame">
                    <span className="frame__name serif">{c.client}</span>
                    <span className="frame__blocks" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </BrowserFrame>
                  <div className="case-card__body">
                    <p className="mono">
                      {c.n} · {c.tag}
                    </p>
                    <h2 className="case-card__title serif">
                      {c.h1[0]} <em>{c.h1[1]}</em>
                    </h2>
                    <p>{c.teaser}</p>
                    {c.headlineStats.length > 0 && (
                      <dl className="project__stats">
                        {c.headlineStats.slice(0, 3).map((s) => (
                          <div key={s.label}>
                            <dt className="serif">{s.value}</dt>
                            <dd>{s.label}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <span className="btn btn--ink btn--sm">
                      Read the case study <span aria-hidden="true">↗</span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
