import Link from 'next/link'
import { pageMeta } from '@/lib/meta'
import { workflowMailto } from '@/lib/site'
import { landingServiceSchema } from '@/lib/schema'
import { restoration as r, restorationFaqs } from '@/content/restoration'
import { JsonLd } from '@/components/JsonLd'
import { DispatchDemo } from '@/components/DispatchDemo'
import { Breadcrumbs, Faq, Arrow } from '@/components/ui'

export const metadata = pageMeta({ title: r.seoTitle, description: r.metaDescription, path: r.path })

export default function RestorationPage() {
  return (
    <>
      <JsonLd data={landingServiceSchema({ name: 'AI operations assistant for restoration companies', description: r.metaDescription, path: r.path, audience: 'Restoration companies' })} />

      <section className="page-hero page-hero--wide section--ink" data-chapter="00" data-name="Restoration" data-accent="lime">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'AI systems', path: '/services/ai-systems' },
              { name: 'Restoration', path: r.path },
            ]}
          />
          <p className="eyebrow mono lime">AI for restoration companies</p>
          <h1 className="page-hero__title serif">
            {r.h1[0]} <em>{r.h1[1]}</em>
          </h1>
          <p className="page-hero__lede">
            When water, fire or sewage damage happens, response time matters. We build AI assistants that handle the coordination around each request, so your team can focus on the job.
          </p>
          <div className="hero__ctas">
            <a href={workflowMailto} className="btn btn--lime">
              Ask for a 15-minute call <Arrow />
            </a>
            <a href="#example" className="btn btn--ghost">
              See an example
            </a>
          </div>
        </div>
      </section>

      <section className="section section--blue" id="example" data-chapter="01" data-name="Example">
        <div className="container">
          <p className="eyebrow mono lime reveal">01 — Example</p>
          <h2 className="h2 serif reveal">
            A pipe bursts <em>at 2 AM.</em>
          </h2>
          <p className="body-lg dispatch__intro reveal">
            Here is how one workflow could handle it. The names, times and messages are made up; your version would follow your own procedures.
          </p>
          <DispatchDemo />
        </div>
      </section>

      <section className="section section--cream" id="workflow" data-chapter="02" data-name="What it does">
        <div className="container">
          <p className="eyebrow mono blue reveal">02 — What it does</p>
          <h2 className="h2 serif reveal">
            Less chasing. <em>Same team.</em>
          </h2>
          <ol className="steps">
            {r.steps.map((s, i) => (
              <li key={s.title} className="step reveal">
                <span className="step__n serif">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--pink lesson" id="start" data-chapter="03" data-name="How to start">
        <div className="container lesson__grid">
          <p className="eyebrow mono reveal">03 — How to start</p>
          <div className="reveal">
            <p className="lesson__text serif">
              Start with one workflow, not a major software project. We target an initial working version within a few business days, depending on your current systems and what needs connecting. Then you decide whether it earns a second one.
            </p>
            <div className="hero__ctas">
              <a href={workflowMailto} className="btn btn--ink">
                Ask for a 15-minute call <Arrow />
              </a>
              <Link href="/services/ai-systems" className="btn btn--outline-ink">
                All AI systems
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream faqs" id="faq" data-chapter="04" data-name="Questions">
        <div className="container faqs__grid">
          <div className="reveal">
            <p className="eyebrow mono blue">04 — Questions</p>
            <h2 className="h2 serif">
              Before you <em>let it near a job.</em>
            </h2>
          </div>
          <Faq items={restorationFaqs} />
        </div>
      </section>
    </>
  )
}
