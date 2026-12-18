'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { services } from '@/content/services'
import { prefersReducedMotion } from '@/lib/storage'

const accentColor = { blue: 'var(--peri)', pink: 'var(--pink)', lime: 'var(--lime)' } as const

export function ServicesVerbs() {
  const [i, setI] = useState(0)
  const [tick, setTick] = useState(0)
  const hovering = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = window.setInterval(() => {
      if (hovering.current || document.hidden) return
      setI((v) => (v + 1) % services.length)
      setTick((t) => t + 1)
    }, 2400)
    return () => window.clearInterval(id)
  }, [])

  const select = (idx: number) => {
    if (idx === i) return
    setI(idx)
    setTick((t) => t + 1)
  }

  const s = services[i]

  return (
    <>
      <p className="verbs__sentence serif" aria-hidden="true">
        We{' '}
        <span key={tick} className={`verbs__word${tick ? ' swap' : ''}`} style={{ color: accentColor[s.accent] }}>
          {s.verb.toLowerCase()}
        </span>{' '}
        <span className="muted-ink">your</span> <span>{s.obj}</span>.
      </p>

      <ol className="verbs__grid">
        {services.map((svc, idx) => (
          <li key={svc.slug} className="verb reveal" data-accent={svc.accent}>
            <Link
              href={`/services/${svc.slug}`}
              className="verb__link"
              onPointerEnter={() => {
                hovering.current = true
                select(idx)
              }}
              onPointerLeave={() => {
                hovering.current = false
              }}
              onFocus={() => select(idx)}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                e.currentTarget.parentElement?.style.setProperty('--mx', `${e.clientX - r.left}px`)
                e.currentTarget.parentElement?.style.setProperty('--my', `${e.clientY - r.top}px`)
              }}
            >
              <span className="verb__n mono">{svc.n}</span>
              <span className="pill">
                <span className="pill__en">{svc.verb} ↗</span>
                <span className="pill__alt">{svc.name}</span>
              </span>
              <h3 className="verb__name">{svc.name}</h3>
              <p>{svc.short}</p>
            </Link>
          </li>
        ))}
      </ol>
    </>
  )
}
