import { pageMeta } from '@/lib/meta'
import { site } from '@/lib/site'
import { Breadcrumbs } from '@/components/ui'

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'How the Revica website handles your information: no forms, no advertising cookies, and a few preferences stored only in your own browser.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero section--ink" data-chapter="00" data-name="Privacy">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Privacy', path: '/privacy' }]} />
          <p className="eyebrow mono lime">Privacy policy</p>
          <h1 className="page-hero__title serif">
            Short, plain <em>and honest.</em>
          </h1>
          <p className="page-hero__lede">Last updated: December 18, 2026</p>
        </div>
      </section>
      <section className="section section--cream" data-chapter="01" data-name="Policy">
        <div className="container prose">
          <h2>What this website collects</h2>
          <p>
            This website has no sign-up and no contact form. If you email us at <a href={`mailto:${site.email}`}>{site.email}</a> or message us on Instagram, we receive the information you choose to send — usually your name, email address and details about your business — and use it only to reply and to work with you.
          </p>
          <h2>What stays in your browser</h2>
          <p>
            The site remembers a few things to make your visit nicer: where you dragged the verb stickers, how many times you have visited, and the last section you read. These are stored in your own browser’s local storage, are never sent to us, and you can clear them at any time by clearing your site data.
          </p>
          <h2>Cookies and analytics</h2>
          <p>
            We do not use advertising cookies. If we add privacy-friendly analytics to understand which pages are useful, we will update this page to say which tool we use and what it measures.
          </p>
          <h2>Sharing</h2>
          <p>We do not sell or rent personal information. We share it only with services we need to run our business — for example our email provider — or when the law requires it.</p>
          <h2>Your choices</h2>
          <p>
            You can ask us what information we hold about you, or ask us to correct or delete it, by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. California residents and residents of other US states with privacy laws have these rights too, and we will respond within the time those laws require.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about this policy: <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </section>
    </>
  )
}
