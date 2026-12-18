import Link from 'next/link'
import { Arrow } from '@/components/ui'

export const metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <section className="page-hero section--ink not-found" data-chapter="404" data-name="Not found">
      <div className="container">
        <p className="eyebrow mono lime">404</p>
        <h1 className="page-hero__title serif">
          This page wasn’t <em>remembered.</em>
        </h1>
        <p className="page-hero__lede">The link may be old, or the page has moved. Everything else is still here.</p>
        <div className="hero__ctas">
          <Link href="/" className="btn btn--lime">
            Back home <Arrow />
          </Link>
          <Link href="/work" className="btn btn--ghost">
            See our work
          </Link>
        </div>
      </div>
    </section>
  )
}
