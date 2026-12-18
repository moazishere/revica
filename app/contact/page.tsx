import { pageMeta } from '@/lib/meta'
import { site, auditMailto, projectMailto } from '@/lib/site'
import { Breadcrumbs, Arrow } from '@/components/ui'

export const metadata = pageMeta({
  title: 'Contact Revica — Start a Project or Get a Free Growth Audit',
  description: `Email ${site.email} or message ${site.instagram.handle} on Instagram to start a website, app, SEO or growth marketing project — or ask for a free growth audit.`,
  path: '/contact',
})

const include = [
  'Your business name and what you sell',
  'Your website, if you have one',
  'Where your customers are — city, state or nationwide',
  'What you want more of: calls, bookings, orders or reviews',
  'Any deadline we should know about',
]

export default function ContactPage() {
  return (
    <>
      <section className="page-hero section--ink" data-chapter="00" data-name="Contact">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]} />
          <p className="eyebrow mono lime">Contact</p>
          <h1 className="page-hero__title serif">
            Tell us what’s <em>not working yet.</em>
          </h1>
          <p className="page-hero__lede">
            Email us or send a message on Instagram. We reply with honest next steps — and if it’s useful, a free growth audit of your website, search visibility, Google profile and reviews.
          </p>
        </div>
      </section>

      <section className="section section--cream" id="reach" data-chapter="01" data-name="Reach us">
        <div className="container contact-cards">
          <a className="contact-card reveal" href={projectMailto} data-accent="blue">
            <span className="mono">Email</span>
            <span className="contact-card__v serif">{site.email}</span>
            <span className="contact-card__hint">Best for new projects and detailed questions.</span>
            <span className="btn btn--ink btn--sm">
              Write to us <Arrow />
            </span>
          </a>
          <a className="contact-card reveal" href={site.instagram.url} target="_blank" rel="noopener me" data-accent="pink">
            <span className="mono">Instagram</span>
            <span className="contact-card__v serif">{site.instagram.handle}</span>
            <span className="contact-card__hint">See our latest work and send us a DM.</span>
            <span className="btn btn--ink btn--sm">
              Open Instagram <Arrow />
            </span>
          </a>
          <a className="contact-card reveal" href={auditMailto} data-accent="lime">
            <span className="mono">Free growth audit</span>
            <span className="contact-card__v serif">Three fixes, free.</span>
            <span className="contact-card__hint">We review your site, search, Google profile and reviews and send the three changes we’d make first.</span>
            <span className="btn btn--ink btn--sm">
              Request an audit <Arrow />
            </span>
          </a>
        </div>
        <div className="container include reveal">
          <p className="eyebrow mono blue">What to include</p>
          <ol>
            {include.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
