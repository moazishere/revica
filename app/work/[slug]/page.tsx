import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { CSSProperties } from 'react'
import { pageMeta } from '@/lib/meta'
import { caseStudySchema } from '@/lib/schema'
import { caseStudies, getCaseStudy } from '@/content/work'
import { JsonLd } from '@/components/JsonLd'
import { Breadcrumbs, CompareBars, BrowserFrame, Arrow } from '@/components/ui'

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = getCaseStudy(slug)
  if (!c) return {}
  return pageMeta({ title: c.seoTitle, description: c.metaDescription, path: `/work/${c.slug}`, type: 'article' })
}

// light tints that read well on the ink hero
const accents = { blue: 'var(--lime)', pink: 'var(--pink)', lime: 'var(--lime)' } as const

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = getCaseStudy(slug)
  if (!c) notFound()
  const idx = caseStudies.findIndex((x) => x.slug === c.slug)
  const next = caseStudies[(idx + 1) % caseStudies.length]
  let ch = 0
  const chap = () => String(++ch).padStart(2, '0')

  const meta: [string, string][] = [
    ['Client', c.client],
    ['Industry', c.industry],
    ...(c.location ? ([['Where', c.location]] as [string, string][]) : []),
    ['What we did', c.services.join(' · ')],
    ...(c.year ? ([['Year', c.year]] as [string, string][]) : []),
  ]

  return (
    <article style={{ '--accent': accents[c.accent] } as CSSProperties}>
      <JsonLd data={caseStudySchema(c)} />

      <section className="page-hero case-hero section--ink" data-chapter="00" data-name={c.client}>
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Work', path: '/work' },
              { name: c.client, path: `/work/${c.slug}` },
            ]}
          />
          <p className="eyebrow mono lime">
            Case study {c.n} — {c.client}
          </p>
          <h1 className="page-hero__title serif">
            {c.h1[0]} <em>{c.h1[1]}</em>
          </h1>
          <p className="page-hero__lede">{c.lede}</p>

          <dl className="case-meta">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            {c.url && (
              <div>
                <dt className="mono">Live site</dt>
                <dd>
                  <a className="ulink" href={c.url} target="_blank" rel="noopener">
                    {c.displayUrl} ↗
                  </a>
                </dd>
              </div>
            )}
          </dl>

          {c.headlineStats.length > 0 && (
            <dl className="headline-stats">
              {c.headlineStats.map((s) => (
                <div key={s.label} className="reveal">
                  <dt className="serif">{s.value}</dt>
                  <dd>
                    {s.label}
                    {s.detail && <span>{s.detail}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {c.journey && (
            <div className="journey">
              <div className="journey__col is-before reveal">
                <p className="mono">Before — to see the products</p>
                <ol>
                  {c.journey.before.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
              <div className="journey__col is-after reveal">
                <p className="mono">After — with the new site</p>
                <ol>
                  {c.journey.after.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section section--cream story" id="challenge" data-chapter={chap()} data-name="The challenge">
        <div className="container story__grid">
          <div className="story__side reveal">
            <p className="eyebrow mono blue">{String(ch).padStart(2, '0')} — The challenge</p>
            {c.challenge.bullets && (
              <ul className="story__bullets">
                {c.challenge.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
          <div className="story__body">
            <h2 className="h2 serif reveal">{c.challenge.title}</h2>
            {c.challenge.paragraphs.map((p, i) => (
              <p key={i} className={`reveal ${i === 0 ? 'story__lead' : ''}`}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ink story" id="approach" data-chapter={chap()} data-name="What we did">
        <div className="container">
          <div className="story__grid">
            <p className="eyebrow mono lime reveal">{String(ch).padStart(2, '0')} — What we did</p>
            <div className="story__body">
              <h2 className="h2 serif reveal">{c.approach.title}</h2>
              {c.approach.paragraphs.map((p, i) => (
                <p key={i} className="reveal story__lead">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <ol className="steps steps--ink">
            {c.approach.steps.map((s, i) => (
              <li key={s.title} className="step reveal">
                <span className="step__n serif">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--cream story" id="results" data-chapter={chap()} data-name="Results">
        <div className="container">
          <div className="story__grid">
            <p className="eyebrow mono blue reveal">{String(ch).padStart(2, '0')} — Results</p>
            <div className="story__body">
              <h2 className="h2 serif reveal">{c.results.title}</h2>
              {c.results.paragraphs.map((p, i) => (
                <p key={i} className={`reveal ${i === 0 ? 'story__lead' : ''}`}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          {c.results.comparisons && <CompareBars rows={c.results.comparisons} />}

          {c.results.highlights && (
            <dl className="moves">
              {c.results.highlights.map((h) => (
                <div key={h.label} className="reveal">
                  <dt className="serif">{h.value}</dt>
                  <dd>
                    <b>{h.label}</b>
                    {h.detail && <span>{h.detail}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {c.results.outcomes && (
            <ol className="outcomes">
              {c.results.outcomes.map((o, i) => (
                <li key={o.title} className="reveal" data-accent={(['pink', 'lime', 'blue', 'pink'] as const)[i % 4]}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="serif">{o.title}</h3>
                  <p>{o.text}</p>
                </li>
              ))}
            </ol>
          )}

          {c.results.source && <p className="source mono">{c.results.source}</p>}
        </div>
      </section>

      {c.ai && (
        <section className="section section--blue ai-proof" id="ai-answers" data-chapter={chap()} data-name="AI answers">
          <div className="container ai-proof__grid">
            <div className="reveal">
              <p className="eyebrow mono lime">{String(ch).padStart(2, '0')} — AI answers</p>
              <h2 className="h2 serif">{c.ai.title}</h2>
              {c.ai.paragraphs.map((p, i) => (
                <p key={i} className="body-lg ai-proof__p">
                  {p}
                </p>
              ))}
            </div>
            <div className="ai-proof__card reveal">
              <BrowserFrame url="search.google.com/search-console" className="frame--ai">
                <p className="mono frame__eyebrow">Generative AI features · {c.client}</p>
                <div className="ai-proof__nums">
                  <div>
                    <span className="mono">Before</span>
                    <b className="serif">{c.ai.before.value}</b>
                    <span>{c.ai.before.detail}</span>
                  </div>
                  <span className="ai-proof__arrow serif" aria-hidden="true">
                    →
                  </span>
                  <div className="is-after">
                    <span className="mono">After</span>
                    <b className="serif">{c.ai.after.value}</b>
                    <span>{c.ai.after.detail}</span>
                  </div>
                </div>
                <div className="ai-proof__foot">
                  <p className="ai-proof__label">{c.ai.after.label}</p>
                  <p className="ai-proof__delta serif">
                    +{Math.round((Number(c.ai.after.value) / Number(c.ai.before.value) - 1) * 100)}%
                  </p>
                </div>
              </BrowserFrame>
              <p className="source mono">{c.ai.note}</p>
            </div>
          </div>
        </section>
      )}

      <section className="section section--pink lesson" id="lesson" data-chapter={chap()} data-name="For US businesses">
        <div className="container lesson__grid">
          <p className="eyebrow mono reveal">{String(ch).padStart(2, '0')} — {c.usLesson.title}</p>
          <div className="reveal">
            <p className="lesson__text serif">{c.usLesson.text}</p>
            <div className="hero__ctas">
              <Link href="/contact" className="btn btn--ink">
                Have the same problem? Let’s talk <Arrow />
              </Link>
              <Link href="/growth-plan" className="btn btn--outline-ink">
                See the growth plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {next.slug !== c.slug && (
        <section className="next-link section--ink">
          <Link href={`/work/${next.slug}`} className="container next-link__inner">
            <span className="mono">Next case study</span>
            <span className="serif next-link__name">
              {next.client} <em>↗</em>
            </span>
          </Link>
        </section>
      )}
    </article>
  )
}
