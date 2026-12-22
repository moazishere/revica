import Link from 'next/link'
import { notFound } from 'next/navigation'
import { pageMeta } from '@/lib/meta'
import { serviceSchema } from '@/lib/schema'
import { services, getService } from '@/content/services'
import { getCaseStudy } from '@/content/work'
import { workflowMailto } from '@/lib/site'
import { JsonLd } from '@/components/JsonLd'
import { AgentDemo } from '@/components/AgentDemo'
import { Breadcrumbs, Faq, Arrow } from '@/components/ui'

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  return pageMeta({ title: s.seoTitle, description: s.metaDescription, path: `/services/${s.slug}` })
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()
  const idx = services.findIndex((x) => x.slug === s.slug)
  const next = services[(idx + 1) % services.length]
  const isAi = s.slug === 'ai-systems'
  const cs = s.caseSlug ? getCaseStudy(s.caseSlug) : undefined

  return (
    <>
      <JsonLd data={serviceSchema(s)} />

      <section className="page-hero section--ink" data-chapter="00" data-name={s.name} data-accent={s.accent}>
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
              { name: s.name, path: `/services/${s.slug}` },
            ]}
          />
          <p className="eyebrow mono lime">
            Service {s.n} — <span className="page-hero__verb">{s.verb} ↗</span>
          </p>
          <h1 className="page-hero__title serif">
            {s.h1[0]} <em>{s.h1[1]}</em>
          </h1>
          <p className="page-hero__lede">{s.lede}</p>
          <div className="hero__ctas">
            {isAi ? (
              <a href={workflowMailto} className="btn btn--lime">
                Ask for a 15-minute call <Arrow />
              </a>
            ) : (
              <Link href="/contact" className="btn btn--lime">
                Start a project <Arrow />
              </Link>
            )}
            <Link href={isAi ? '/restoration' : '/growth-plan'} className="btn btn--ghost">
              {isAi ? 'See a restoration example' : 'See the growth plan'}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--cream svc-intro" id="why" data-chapter="01" data-name="Why it matters">
        <div className="container svc-intro__grid">
          <p className="eyebrow mono blue reveal">01 — Why it matters</p>
          <div className="svc-intro__copy">
            {s.intro.map((p, i) => (
              <p key={i} className={`reveal ${i === 0 ? 'svc-intro__lead serif' : 'body-lg'}`}>
                {p}
              </p>
            ))}
          </div>
          <aside className="svc-good reveal">
            <p className="mono">A good fit if you have</p>
            <ul>
              {s.goodFor.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section--ink" id="included" data-chapter="02" data-name="What’s included">
        <div className="container">
          <p className="eyebrow mono lime reveal">02 — What’s included</p>
          <h2 className="h2 serif reveal">
            Everything it takes, <em>nothing it doesn’t.</em>
          </h2>
          <ol className="included">
            {s.included.map((it, i) => (
              <li key={it.title} className="included__item reveal" data-accent={(['blue', 'pink', 'lime'] as const)[i % 3]}>
                <span className="mono included__n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {isAi && (
        <section className="section section--blue ai" id="demo" data-chapter="—" data-name="Live demo">
          <div className="container ai__grid">
            <div className="ai__copy reveal">
              <p className="eyebrow mono lime">Try it</p>
              <h2 className="h2 serif">
                Ask it <em>anything.</em>
              </h2>
              <p className="body-lg">This demo runs on sample data from a local home-services business. Yours runs on your own calls, leads, documents and messages.</p>
              <p className="ai__more">
                <Link href="/restoration" className="btn btn--cream">
                  See it handle an emergency request <Arrow />
                </Link>
              </p>
            </div>
            <AgentDemo />
          </div>
        </section>
      )}

      <section className="section section--cream" id="process" data-chapter="03" data-name="How it works">
        <div className="container">
          <p className="eyebrow mono blue reveal">03 — How it works</p>
          <h2 className="h2 serif reveal">
            Four steps, <em>no surprises.</em>
          </h2>
          <ol className="steps">
            {s.process.map((p, i) => (
              <li key={p.title} className="step reveal">
                <span className="step__n serif">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {cs && (
        <section className="section section--pink proof" id="proof" data-chapter="04" data-name="Proof">
          <div className="container proof__grid">
            <div className="reveal">
              <p className="eyebrow mono">04 — Proof</p>
              <h2 className="h2 serif">
                {cs.client}. <em>{cs.tag}.</em>
              </h2>
            </div>
            <div className="reveal">
              <p className="proof__note serif">{s.caseNote}</p>
              {cs.headlineStats.length > 0 && (
                <dl className="project__stats">
                  {cs.headlineStats.slice(0, 3).map((st) => (
                    <div key={st.label}>
                      <dt className="serif">{st.value}</dt>
                      <dd>{st.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <Link href={`/work/${cs.slug}`} className="btn btn--ink">
                Read the {cs.client} case study <Arrow />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="section section--cream faqs" id="faq" data-chapter={cs ? '05' : '04'} data-name="Questions">
        <div className="container faqs__grid">
          <div className="reveal">
            <p className="eyebrow mono blue">{cs ? '05' : '04'} — Questions</p>
            <h2 className="h2 serif">
              {s.name}: <em>straight answers.</em>
            </h2>
          </div>
          <Faq items={s.faqs} />
        </div>
      </section>

      <section className="next-link section--ink">
        <Link href={`/services/${next.slug}`} className="container next-link__inner">
          <span className="mono">Next service</span>
          <span className="serif next-link__name">
            {next.name} <em>↗</em>
          </span>
        </Link>
      </section>
    </>
  )
}
