import Link from 'next/link'
import { pageMeta } from '@/lib/meta'
import { auditMailto } from '@/lib/site'
import { channels, phases, monthly, plans, audiences, growthFaqs } from '@/content/growth'
import { getCaseStudy } from '@/content/work'
import { Breadcrumbs, Faq, Arrow } from '@/components/ui'

export const metadata = pageMeta({
  title: 'The Growth Plan — 90-Day Marketing Plan for Small Businesses',
  description:
    'A 90-day growth plan for US small businesses: website, Google Ads, SEO and AI search, Google Business Profile, reviews and social media — run by one team, with one monthly report.',
  path: '/growth-plan',
})

export default function GrowthPlanPage() {
  const tc = getCaseStudy('tracecool')!
  return (
    <>
      <section className="page-hero section--ink" data-chapter="00" data-name="Growth plan">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Growth plan', path: '/growth-plan' }]} />
          <p className="eyebrow mono lime">The Revica Growth Plan</p>
          <h1 className="page-hero__title serif">
            90 days to get found, <em>chosen and remembered.</em>
          </h1>
          <p className="page-hero__lede">
            Most small businesses don’t need more marketing. They need the right pieces, connected — and someone watching the numbers. The Growth Plan puts your website, search, ads, social, Google profile and reviews under one team, one plan and one monthly report.
          </p>
          <div className="hero__ctas">
            <a href={auditMailto} className="btn btn--lime">
              Get a free growth audit <Arrow />
            </a>
            <a href="#roadmap" className="btn btn--ghost">
              See the 90 days
            </a>
          </div>
        </div>
      </section>

      <section className="section section--cream" id="roadmap" data-chapter="01" data-name="The 90 days">
        <div className="container">
          <div className="growth__head reveal">
            <p className="eyebrow mono blue">01 — The 90 days</p>
            <h2 className="h2 serif">
              Three phases. <em>One direction.</em>
            </h2>
            <p className="body-lg">Each phase builds on the last. You always know what we’re working on, and why.</p>
          </div>
          <ol className="phases">
            {phases.map((p) => (
              <li key={p.n} className="phase reveal" data-accent={p.accent}>
                <p className="phase__days mono">
                  {p.n} · {p.days}
                </p>
                <h3 className="phase__name serif">{p.name}</h3>
                <p className="phase__promise">{p.promise}</p>
                <p className="phase__text">{p.text}</p>
                <ul className="phase__items">
                  {p.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <p className="phase__deliverable mono">
                  <span>You get</span> {p.deliverable}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--ink" id="channels" data-chapter="02" data-name="Six channels">
        <div className="container">
          <p className="eyebrow mono lime reveal">02 — Six channels</p>
          <h2 className="h2 serif reveal">
            Everything customers <em>see, search and say.</em>
          </h2>
          <ol className="growth__grid growth__grid--ink">
            {channels.map((c) => (
              <li key={c.n} className="gcard reveal" data-accent={c.accent} id={c.title === 'Reviews' ? 'reviews' : undefined}>
                <span className="gcard__n mono">{c.n}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <Link href={c.href} className="gcard__link mono">
                  Learn more ↗
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--blue" id="monthly" data-chapter="03" data-name="Every month">
        <div className="container monthly">
          <div className="reveal">
            <p className="eyebrow mono lime">03 — Every month</p>
            <h2 className="h2 serif">
              No mystery. <em>No dashboards you never open.</em>
            </h2>
          </div>
          <ol className="monthly__grid">
            {monthly.map((m, i) => (
              <li key={m.title} className="reveal">
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="serif">{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--cream" id="plans" data-chapter="04" data-name="Plans">
        <div className="container">
          <div className="growth__head reveal">
            <p className="eyebrow mono blue">04 — Plans</p>
            <h2 className="h2 serif">
              Start where <em>you are.</em>
            </h2>
            <p className="body-lg">Three starting points. Every plan is quoted for your business after a free growth audit — a fixed price for the build and a clear monthly price after that.</p>
          </div>
          <ol className="plans">
            {plans.map((p) => (
              <li key={p.name} className={`plan reveal${p.featured ? ' is-featured' : ''}`} data-accent={p.accent}>
                {p.featured && <span className="plan__flag mono">Recommended</span>}
                <h3 className="plan__name serif">{p.name}</h3>
                <p className="plan__for">{p.for}</p>
                <ul>
                  {p.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <a href={auditMailto} className={`btn ${p.featured ? 'btn--lime' : 'btn--ink'}`}>
                  Ask for a quote <Arrow />
                </a>
              </li>
            ))}
          </ol>
          <div className="who reveal">
            <p className="mono">Built for US businesses like</p>
            <ul>
              {audiences.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--pink proof" id="proof" data-chapter="05" data-name="Proof">
        <div className="container proof__grid">
          <div className="reveal">
            <p className="eyebrow mono">05 — Proof</p>
            <h2 className="h2 serif">
              What 90 days <em>looked like for Tracecool.</em>
            </h2>
          </div>
          <div className="reveal">
            <p className="proof__note serif">
              A slow WordPress template, rebuilt from scratch with a new UI/UX, SEO and Google Ads. Three months later:
            </p>
            <dl className="project__stats project__stats--4">
              {tc.headlineStats.map((st) => (
                <div key={st.label}>
                  <dt className="serif">{st.value}</dt>
                  <dd>{st.label}</dd>
                </div>
              ))}
            </dl>
            <Link href="/work/tracecool" className="btn btn--ink">
              Read the Tracecool case study <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--cream faqs" id="faq" data-chapter="06" data-name="Questions">
        <div className="container faqs__grid">
          <div className="reveal">
            <p className="eyebrow mono blue">06 — Questions</p>
            <h2 className="h2 serif">
              Before you <em>start.</em>
            </h2>
            <p className="body-lg">
              Still deciding? <a className="ulink" href={auditMailto}>Ask for a free growth audit</a> — we’ll show you the three changes we’d make first.
            </p>
          </div>
          <Faq items={growthFaqs} />
        </div>
      </section>
    </>
  )
}
