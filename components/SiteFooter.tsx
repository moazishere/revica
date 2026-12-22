import Link from 'next/link'
import Image from 'next/image'
import { site, auditMailto } from '@/lib/site'
import { services } from '@/content/services'
import { caseStudies } from '@/content/work'
import { MemoryLine } from './SiteEffects'

export function SiteFooter() {
  return (
    <section className="contact" id="contact" data-chapter="∞" data-name="Let’s talk" aria-labelledby="contact-title">
      <div className="contact__bg" aria-hidden="true">
        <Image src="/assets/collage-top.webp" alt="" width={1800} height={464} sizes="100vw" />
      </div>
      <div className="container contact__inner">
        <h2 className="contact__title serif reveal" id="contact-title">
          Let’s build something <em>worth remembering.</em>
        </h2>
        <div className="contact__rows reveal">
          <a href={`mailto:${site.email}`}>
            <span className="mono lime">Email</span>
            <span>{site.email}</span>
          </a>
          <a href={site.instagram.url} target="_blank" rel="noopener me">
            <span className="mono lime">Instagram</span>
            <span>{site.instagram.handle}</span>
          </a>
          <a href={auditMailto}>
            <span className="mono lime">Free growth audit</span>
            <span>Get your audit ↗</span>
          </a>
        </div>

        <footer className="footer">
          <div className="footer__cols">
            <div>
              <p className="mono footer__h">Services</p>
              <ul>
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`}>{s.name}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/restoration">AI for restoration</Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mono footer__h">Work</p>
              <ul>
                {caseStudies.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/work/${c.slug}`}>{c.client}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/work">All work</Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="mono footer__h">Studio</p>
              <ul>
                <li>
                  <Link href="/growth-plan">Growth plan</Link>
                </li>
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy</Link>
                </li>
              </ul>
            </div>
            <p className="footer__about">{site.summary}</p>
          </div>
          <div className="footer__base mono">
            <span>© 2026 Revica · Built to be remembered</span>
            <MemoryLine fallback="Online · United States · Levant · Gulf" />
          </div>
        </footer>
      </div>
    </section>
  )
}
