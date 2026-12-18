import Link from 'next/link'
import { pageMeta } from '@/lib/meta'
import { services } from '@/content/services'
import { Breadcrumbs, Arrow } from '@/components/ui'

export const metadata = pageMeta({
  title: 'Services — Websites, Apps, SEO, Google Ads, Social & AI Agents',
  description:
    'Everything a US small business needs to get found and chosen online: website design, web apps and business systems, SEO and AI search, Google Ads, social media and AI agents.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero section--ink" data-chapter="00" data-name="Services">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]} />
          <p className="eyebrow mono lime">Services</p>
          <h1 className="page-hero__title serif">
            Six verbs. <em>One studio.</em>
          </h1>
          <p className="page-hero__lede">
            Websites, apps, search, ads, social and AI — designed, built and run by one team, so every piece works with the others.
          </p>
        </div>
      </section>

      <section className="section section--cream" id="list" data-chapter="01" data-name="What we do">
        <div className="container">
          <ol className="svc-list">
            {services.map((s) => (
              <li key={s.slug} className="svc-row reveal" data-accent={s.accent}>
                <Link href={`/services/${s.slug}`}>
                  <span className="mono svc-row__n">{s.n}</span>
                  <span className="svc-row__name serif">
                    {s.name}
                    <em className="svc-row__verb">{s.verb}</em>
                  </span>
                  <span className="svc-row__text">{s.short}</span>
                  <span className="svc-row__go" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="svc-plan reveal">
            <p className="serif">Not sure where to start?</p>
            <p>The Growth Plan combines the right services into one 90-day roadmap for your business.</p>
            <Link href="/growth-plan" className="btn btn--ink">
              See the growth plan <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
