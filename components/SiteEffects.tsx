'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { store, session, prefersReducedMotion } from '@/lib/storage'

/** Counts a visit once per browser session and returns the total. Safe to call many times. */
export function visitCount(): number {
  if (typeof window === 'undefined') return 0
  let visits = store.get<number>('visits', 0)
  if (!session.get('counted')) {
    visits += 1
    store.set('visits', visits)
    session.set('counted', '1')
  }
  return visits
}

type LastChapter = { path: string; id: string; num: string; name: string }

/**
 * Page-wide behaviour that used to live in script.js:
 * scroll reveals, the contact background drift, and the "We remembered." toast.
 */
export function SiteEffects() {
  const pathname = usePathname()
  const [toast, setToast] = useState<null | LastChapter>(null)
  const [toastOn, setToastOn] = useState(false)

  // scroll reveals, staggered among siblings — re-run on every route change
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.is-in)'))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => {
      const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal')) : []
      el.style.setProperty('--delay', `${Math.max(0, siblings.indexOf(el)) * 90}ms`)
      io.observe(el)
    })
    return () => io.disconnect()
  }, [pathname])

  // contact background drift
  useEffect(() => {
    if (prefersReducedMotion()) return
    const onScroll = () => {
      const contact = document.querySelector<HTMLElement>('.contact')
      const img = document.querySelector<HTMLElement>('.contact__bg img')
      if (!contact || !img) return
      const r = contact.getBoundingClientRect()
      if (r.top > innerHeight || r.bottom < 0) return
      img.style.setProperty('--cy', `${(1 - r.top / innerHeight) * 30}px`)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // "We remembered." — once per session, for returning visitors
  useEffect(() => {
    const visits = visitCount()
    const last = store.get<LastChapter | null>('lastChapter', null)
    if (visits < 2 || !last?.id || session.get('toastShown')) return
    session.set('toastShown', '1')
    setToast(last)
    const t1 = window.setTimeout(() => setToastOn(true), 1800)
    const t2 = window.setTimeout(() => setToastOn(false), 14000)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [])

  if (!toast) return null
  return (
    <aside className={`toast${toastOn ? ' is-on' : ''}`} role="status" aria-hidden={!toastOn}>
      <p className="mono lime">We remembered.</p>
      <p>
        Welcome back. Last time you stopped at {toast.num} — {toast.name}.
      </p>
      <div className="toast__actions">
        <Link href={`${toast.path || '/'}#${toast.id}`} className="btn btn--lime btn--sm" onClick={() => setToastOn(false)}>
          Pick up there <span aria-hidden="true">↗</span>
        </Link>
        <button type="button" className="link-btn" onClick={() => setToastOn(false)}>
          Dismiss
        </button>
      </div>
    </aside>
  )
}

export function MemoryLine({ fallback }: { fallback: string }) {
  const [text, setText] = useState(fallback)
  useEffect(() => {
    const visits = visitCount()
    setText(visits <= 1 ? 'First visit — nice to meet you.' : `Visit no. ${visits}. We remember.`)
  }, [])
  return <span>{text}</span>
}
