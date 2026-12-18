'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { caseStudies } from '@/content/work'
import { hasFinePointer } from '@/lib/storage'

const accents = { blue: 'var(--blue)', pink: 'var(--pink)', lime: 'var(--lime)' } as const

export function ProjectsList({ initiallyOpen = 0 }: { initiallyOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(initiallyOpen)
  const [peek, setPeek] = useState<{ on: boolean; i: number }>({ on: false, i: 0 })
  const [fine, setFine] = useState(false)
  const peekRef = useRef<HTMLDivElement>(null)

  useEffect(() => setFine(hasFinePointer()), [])

  const p = caseStudies[peek.i]

  return (
    <>
      <ol className="projects">
        {caseStudies.map((c, i) => {
          const isOpen = open === i
          return (
            <li key={c.slug} className={`project${isOpen ? ' is-open' : ''}`} data-accent={c.accent}>
              <button
                type="button"
                className="project__row"
                aria-expanded={isOpen}
                aria-controls={`project-${c.slug}`}
                onClick={() => setOpen(isOpen ? null : i)}
                onPointerEnter={() => fine && setPeek({ on: true, i })}
                onPointerLeave={() => setPeek((s) => ({ ...s, on: false }))}
                onPointerMove={(e) => {
                  const el = peekRef.current
                  if (!el) return
                  el.style.setProperty('--tx', `${Math.min(e.clientX + 28, innerWidth - 360)}px`)
                  el.style.setProperty('--ty', `${e.clientY - 120}px`)
                }}
              >
                <span className="mono">{c.n}</span>
                <span className="project__name serif">{c.client}</span>
                <span className="mono project__tag">{c.tag}</span>
                <span className="project__plus" aria-hidden="true" />
              </button>
              <div className="project__body" id={`project-${c.slug}`}>
                <div>
                  <p>{c.teaser}</p>
                  {c.headlineStats.length > 0 && (
                    <dl className="project__stats">
                      {c.headlineStats.slice(0, 3).map((s) => (
                        <div key={s.label}>
                          <dt className="serif">{s.value}</dt>
                          <dd>{s.label}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <p className="mono label">What we delivered</p>
                  <ul>
                    {c.services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <p className="project__links">
                    <Link className="btn btn--ink btn--sm" href={`/work/${c.slug}`}>
                      Read the case study <span aria-hidden="true">↗</span>
                    </Link>
                    {c.url && (
                      <a className="mono ulink" href={c.url} target="_blank" rel="noopener">
                        {c.displayUrl} ↗
                      </a>
                    )}
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      {/* floating browser preview that follows the cursor over project rows */}
      <div className={`peek${peek.on ? ' is-on' : ''}`} ref={peekRef} aria-hidden="true">
        <div className="peek__bar">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mono">{p.displayUrl || p.client.toLowerCase().replace(/\s+/g, '')}</span>
        </div>
        <div className="peek__screen" style={{ '--accent': accents[p.accent] } as CSSProperties}>
          <span className="peek__name serif">{p.client}</span>
          <span className="peek__blocks">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
    </>
  )
}
