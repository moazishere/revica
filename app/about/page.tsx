import Link from 'next/link'
import Image from 'next/image'
import { pageMeta } from '@/lib/meta'
import { site } from '@/lib/site'
import { Breadcrumbs, Arrow } from '@/components/ui'

export const metadata = pageMeta({
  title: 'About Revica — Online Web Design & Growth Studio',
  description:
    'Revica is a remote-first web design and growth marketing studio for US small and medium-sized businesses. One team designs, builds and grows your website — from first call to monthly report.',
  path: '/about',
})

const principles = [
  { title: 'Built from scratch', text: 'No recycled templates. Every site and system is designed for the business in front of us.' },
  { title: 'One team, start to finish', text: 'The people who design your site are the people who run your SEO, ads and AI agents. Nothing gets lost in a handoff.' },
  { title: 'Numbers you can read', text: 'One plain-English report a month: calls, leads, rankings, reviews and spend. No vanity metrics.' },
  { title: 'Honest about time', text: 'Ads can move this month. SEO compounds over months. We tell you which is which before you spend a dollar.' },
]

const howWeWork = [
  { k: 'Where', v: 'Fully online — we work with businesses anywhere in the United States, plus Lebanon and the Gulf.' },
  { k: 'Language', v: 'English, in writing and on video calls.' },
  { k: 'Updates', v: 'Written progress updates you can read on your own schedule, and a monthly call.' },
  { k: 'Contact', v: `Email ${site.email} or Instagram ${site.instagram.handle}.` },
]

export default function AboutPage() {
  return (
    <>
      <section className="page-hero section--ink" data-chapter="00" data-name="About">
        <div className="container about-hero">
          <div>
            <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} />
            <p className="eyebrow mono lime">About Revica</p>
            <h1 className="page-hero__title serif">
              A studio built <em>to be remembered.</em>
            </h1>
            <p className="page-hero__lede">{site.description}</p>
          </div>
          <figure className="about-hero__art">
            <Image src="/assets/statue.webp" alt="Blue halftone collage of a classical statue’s head against pink and lime paper" width={612} height={564} sizes="(max-width: 860px) 80vw, 420px" preload />
          </figure>
        </div>
      </section>

      <section className="section section--cream" id="story" data-chapter="01" data-name="Why we exist">
        <div className="container story__grid">
          <p className="eyebrow mono blue reveal">01 — Why we exist</p>
          <div className="story__body">
            <h2 className="h2 serif reveal">
              Small businesses deserve <em>big-brand websites.</em>
            </h2>
            <p className="reveal story__lead">
              Too many good businesses are hidden behind slow templates, PDF catalogs and Google profiles nobody finished. Their customers can’t find them, or find them and leave.
            </p>
            <p className="reveal">
              We started Revica to give small and medium-sized businesses the kind of digital presence big brands take for granted — a site that is designed with care, built properly, found on Google and in AI answers, and looked after every month. We do it fully online, which keeps our team focused and our clients’ budgets on the work that matters.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--ink" id="principles" data-chapter="02" data-name="How we think">
        <div className="container">
          <p className="eyebrow mono lime reveal">02 — How we think</p>
          <h2 className="h2 serif reveal">
            Four things <em>we won’t compromise on.</em>
          </h2>
          <ol className="steps steps--ink">
            {principles.map((p, i) => (
              <li key={p.title} className="step reveal">
                <span className="step__n serif">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--cream" id="how" data-chapter="03" data-name="Working with us">
        <div className="container story__grid">
          <p className="eyebrow mono blue reveal">03 — Working with us</p>
          <div className="story__body">
            <h2 className="h2 serif reveal">
              Remote by design, <em>close by habit.</em>
            </h2>
            <dl className="kv">
              {howWeWork.map((r) => (
                <div key={r.k} className="reveal">
                  <dt className="mono">{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
            <p className="reveal">
              <Link href="/work" className="btn btn--ink">
                See our work <Arrow />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
