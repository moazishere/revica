import Link from 'next/link'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import { site } from '@/lib/site'
import { pageMeta } from '@/lib/meta'
import { HeroArt } from '@/components/HeroArt'
import { ServicesVerbs } from '@/components/ServicesVerbs'
import { AgentDemo } from '@/components/AgentDemo'
import { ProjectsList } from '@/components/ProjectsList'
import { Remembered, Marquee, Faq, BrowserFrame, Arrow } from '@/components/ui'
import { channels, phases } from '@/content/growth'
import { homeFaqs } from '@/content/faqs'

export const metadata = pageMeta({
  title: site.defaultTitle,
  absoluteTitle: true,
  description:
    'Revica builds websites, SEO and growth marketing for US businesses that need to get found, and AI systems, RAG and custom AI apps for teams that are already growing.',
  path: '/',
})

const promises = [
  { n: '01', c: 'var(--lime)', title: 'Accessible by default', text: 'Built to WCAG 2.2 AA guidelines, so every customer can use your site.', demo: <><span>WCAG</span><span>AA</span></> },
  { n: '02', c: 'var(--pink)', title: 'Fast on every phone', text: 'Built for real-world networks and devices, mobile first.', demo: <><span className="meter"><i /></span> Mobile first</> },
  { n: '03', c: 'var(--peri)', title: 'Built to be found', text: 'SEO, schema and clear answers on every page — for Google and for AI assistants.', demo: <>Google ✓ · AI answers <span className="cursor">✓</span></> },
  { n: '04', c: 'var(--lime)', title: 'One team, start to finish', text: 'The people who design it are the people who grow and maintain it.', demo: <>design = grow = maintain</> },
]

export default function HomePage() {
  return (
    <>
      {/* ============ 00 HERO ============ */}
      <section className="hero" data-chapter="00" data-name="Revica" id="top">
        <div className="hero__copy">
          <p className="eyebrow mono lime">Websites &amp; growth · AI systems — for US businesses</p>
          <h1 className="hero__title serif" aria-label="Built to be remembered.">
            <span className="line">Built to be </span>
            <Remembered />
          </h1>
          <p className="hero__lede">
            We build the website and marketing that bring customers in, and the AI systems that help your team handle them.
          </p>
          <ul className="paths">
            <li>
              <Link href="/growth-plan" className="path" data-accent="lime">
                <span className="path__name serif">Get found</span>
                <span className="path__text">No website, SEO or growth plan yet? We build all three.</span>
                <span className="path__tags mono">Website · SEO · Google Ads</span>
                <span className="path__cta">
                  Get your growth plan <Arrow />
                </span>
              </Link>
            </li>
            <li>
              <Link href="/services/ai-systems" className="path" data-accent="pink">
                <span className="path__name serif">Run smarter</span>
                <span className="path__text">Already growing? We add AI to the way your team works.</span>
                <span className="path__tags mono">AI assistants · RAG · AI apps</span>
                <span className="path__cta">
                  Explore AI systems <Arrow />
                </span>
              </Link>
            </li>
          </ul>
        </div>
        <HeroArt />
      </section>

      {/* ============ 01 AI ============ */}
      <section className="section section--blue ai" id="ai" data-chapter="01" data-name="AI systems">
        <div className="container ai__grid">
          <div className="ai__copy reveal">
            <p className="eyebrow mono lime">01 — AI systems</p>
            <h2 className="h2 serif">
              Your team, <em>with fewer loose ends.</em>
            </h2>
            <p className="body-lg">
              Our AI assistants work from your own data. Ask “where are my leads coming from?” in plain English — get the answer, a daily report and a next step. They organize incoming requests, flag what is urgent and find answers in your own documents, while your team makes the decisions.
            </p>
            <ul className="tags mono">
              <li>Daily reports</li>
              <li>Lead qualification</li>
              <li>Request triage</li>
              <li>Answers from your documents</li>
            </ul>
            <p className="ai__more">
              <Link href="/services/ai-systems" className="btn btn--cream">
                Explore AI systems <Arrow />
              </Link>
            </p>
          </div>
          <AgentDemo />
        </div>
      </section>

      {/* ============ 02 GROWTH PLAN ============ */}
      <section className="section section--cream growth" id="growth" data-chapter="02" data-name="Growth plan">
        <div className="container">
          <div className="growth__head reveal">
            <p className="eyebrow mono blue">02 — Growth plan</p>
            <h2 className="h2 serif">
              We help your business <em>grow.</em>
            </h2>
            <p className="body-lg">
              One 90-day plan that covers everything customers see, search and say about you — built, run and tuned by one team, with one report every month.
            </p>
          </div>

          <ol className="phases phases--compact">
            {phases.map((p) => (
              <li key={p.n} className="phase reveal" data-accent={p.accent}>
                <p className="phase__days mono">{p.days}</p>
                <h3 className="phase__name serif">{p.name}</h3>
                <p className="phase__promise">{p.promise}</p>
              </li>
            ))}
          </ol>

          <ol className="growth__grid">
            {channels.map((c) => (
              <li key={c.n} className="gcard reveal" data-accent={c.accent}>
                <span className="gcard__n mono">{c.n}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>

          <p className="growth__cta reveal">
            <Link href="/growth-plan" className="btn btn--ink">
              See the full growth plan <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <Marquee />

      {/* ============ 03 SELECTED WORK ============ */}
      <section className="section section--pink work" id="work" data-chapter="03" data-name="Selected work">
        <div className="container work__grid">
          <div className="work__head reveal">
            <p className="eyebrow mono">03 — Selected work</p>
            <h2 className="work__title serif">
              Selected <em>work.</em>
            </h2>
            <p className="work__intro">Real businesses, real problems, and what changed after we worked together.</p>
            <Image className="work__jumper" src="/assets/jumper.webp" alt="Illustrated figure leaping through a blue sky" width={1190} height={1572} sizes="360px" />
          </div>
          <div>
            <ProjectsList />
            <p className="work__all">
              <Link href="/work" className="mono ulink">
                All case studies ↗
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* ============ 04 WHAT WE DO ============ */}
      <section className="section section--ink verbs" id="services" data-chapter="04" data-name="What we do">
        <div className="container">
          <div className="verbs__head reveal">
            <p className="eyebrow mono lime">04 — What we do</p>
            <h2 className="h2 serif">
              Six verbs. <em>One studio.</em>
            </h2>
          </div>
          <ServicesVerbs />
          <p className="verbs__all reveal">
            <Link href="/services" className="btn btn--ghost">
              All services <Arrow />
            </Link>
          </p>
        </div>
      </section>

      {/* ============ 05 WHO WE ARE ============ */}
      <section className="section section--cream about" id="about" data-chapter="05" data-name="Who we are">
        <div className="container about__grid">
          <div className="about__copy reveal">
            <p className="eyebrow mono blue">05 — Who we are</p>
            <h2 className="h2 serif">
              We turn ideas into <em>digital experiences.</em>
            </h2>
            <p className="body-lg">
              Revica is a fully online design, engineering and marketing studio. We help US businesses get found, get chosen and get remembered, then build the AI systems that help their teams keep up.
            </p>
            <dl className="facts">
              <div>
                <dt className="mono">Studio</dt>
                <dd>Online · Remote-first</dd>
              </div>
              <div>
                <dt className="mono">We serve</dt>
                <dd>United States · Levant · Gulf</dd>
              </div>
              <div>
                <dt className="mono">Built for</dt>
                <dd>Businesses starting out or already growing</dd>
              </div>
            </dl>
          </div>
          <div className="mosaic reveal">
            <figure className="mosaic__a">
              <BrowserFrame url="revicatech.com" className="frame--hero">
                <p className="frame__eyebrow mono">Revica — studio</p>
                <p className="frame__title serif">
                  Ideas into <em>digital experiences.</em>
                </p>
                <span className="frame__blocks" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </BrowserFrame>
            </figure>
            <figure className="mosaic__b">
              <Image src="/assets/poster.webp" alt="Revica poster: Brand, Strategy, Identity, Impact" width={462} height={527} sizes="(max-width: 860px) 45vw, 300px" />
            </figure>
            <figure className="mosaic__c">
              <Image src="/assets/mountains.webp" alt="Pink and blue painted mountains" width={615} height={564} sizes="(max-width: 860px) 45vw, 300px" />
            </figure>
          </div>
        </div>
      </section>

      {/* ============ 06 PROMISES ============ */}
      <section className="section section--ink promises" id="promises" data-chapter="06" data-name="What every client gets">
        <div className="container">
          <p className="eyebrow mono lime reveal">06 — What every client gets</p>
          <h2 className="h2 serif reveal">
            Four promises, <em>on every project.</em>
          </h2>
          <ol className="promises__grid">
            {promises.map((p) => (
              <li key={p.n} className="promise reveal" style={{ '--c': p.c } as CSSProperties}>
                <span className="promise__n serif">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <p className="promise__demo mono" aria-hidden="true">
                  {p.demo}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ 07 FAQ ============ */}
      <section className="section section--cream faqs" id="faq" data-chapter="07" data-name="Questions">
        <div className="container faqs__grid">
          <div className="reveal">
            <p className="eyebrow mono blue">07 — Questions</p>
            <h2 className="h2 serif">
              Good questions, <em>straight answers.</em>
            </h2>
            <p className="body-lg">What US business owners usually ask us before we start.</p>
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>
    </>
  )
}
