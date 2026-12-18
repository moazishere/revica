import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { Comparison, Faq as FaqItem } from '@/content/types'
import { JsonLd } from './JsonLd'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'

/**
 * "remembered." split into letters on the server — no JS needed.
 * No hidden duplicate: crawlers read the letters as one word, and the parent <h1> carries an aria-label.
 */
export function Remembered({ word = 'remembered.' }: { word?: string }) {
  const tones = ['', 'is-pink', 'is-blue']
  return (
    <span className="line italic">
      {[...word].map((c, i) => (
        <span key={i} className={`ch ${tones[i % 3]}`} style={{ '--i': i + 11 } as CSSProperties}>
          {c}
        </span>
      ))}
    </span>
  )
}

export function Marquee({ words = ['Brand', 'Design', 'Build', 'Launch', 'Scale', 'Remember'] }: { words?: string[] }) {
  const loop = [...words, ...words, ...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {loop.map((w, i) => (
          <span key={i}>{w} ↗</span>
        ))}
      </div>
    </div>
  )
}

/** Accessible FAQ using native <details>, plus FAQPage JSON-LD. */
export function Faq({ items, tone = 'cream', schema = true }: { items: FaqItem[]; tone?: 'cream' | 'ink'; schema?: boolean }) {
  return (
    <>
      <div className={`faq faq--${tone}`}>
        {items.map((f, i) => (
          <details key={f.q} className="faq__item reveal" open={i === 0}>
            <summary>
              <span className="faq__q">{f.q}</span>
              <span className="faq__plus" aria-hidden="true" />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
      {schema && <JsonLd data={faqSchema(items)} />}
    </>
  )
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <nav className="crumbs mono" aria-label="Breadcrumb">
        <ol>
          {items.map((it, i) => (
            <li key={it.path}>
              {i < items.length - 1 ? <Link href={it.path}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(items)} />
    </>
  )
}

const fmt = (v: number, f: Comparison['format']) => (f === 'percent' ? `${v}%` : `${v}`)

/** Before/after bars, rendered on the server and animated in with CSS when revealed. */
export function CompareBars({ rows }: { rows: Comparison[] }) {
  return (
    <div className="compare">
      <div className="compare__legend mono" aria-hidden="true">
        <span className="is-before">Before — old site</span>
        <span className="is-after">After — new site</span>
      </div>
      <ul>
        {rows.map((r) => {
          const max = Math.max(r.before, r.after)
          const growth = r.before > 0 ? r.after / r.before : 0
          return (
            <li key={r.label} className="compare__row reveal">
              <p className="compare__label">
                {r.label}
                {growth > 1 && <span className="compare__delta mono">{growth >= 2 ? `${growth.toFixed(1)}×` : `+${Math.round((growth - 1) * 100)}%`}</span>}
              </p>
              <div className="compare__bars">
                <span className="compare__bar is-before" style={{ '--w': `${(r.before / max) * 100}%` } as CSSProperties}>
                  <span className="sr-only">Before: </span>
                  {fmt(r.before, r.format)}
                </span>
                <span className="compare__bar is-after" style={{ '--w': `${(r.after / max) * 100}%` } as CSSProperties}>
                  <span className="sr-only">After: </span>
                  {fmt(r.after, r.format)}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** A browser-window frame. Used for site previews where we don't ship screenshots. */
export function BrowserFrame({ url, children, className = '' }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={`frame ${className}`}>
      <div className="frame__bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mono frame__url">{url}</span>
      </div>
      <div className="frame__screen">{children}</div>
    </div>
  )
}

export function Arrow() {
  return <span aria-hidden="true">↗</span>
}
