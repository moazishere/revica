'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { nav } from '@/lib/site'
import { store } from '@/lib/storage'

export function Nav() {
  const pathname = usePathname()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [chapter, setChapter] = useState({ num: '00', name: 'Revica' })

  // solid background once the page scrolls
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname])

  // Escape closes the menu
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.classList.add('menu-open')
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  // current chapter, from sections marked data-chapter
  useEffect(() => {
    const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'))
    if (!chapters.length) return
    const first = chapters[0]
    setChapter({ num: first.dataset.chapter || '00', name: first.dataset.name || '' })
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target as HTMLElement
          setChapter({ num: el.dataset.chapter || '', name: el.dataset.name || '' })
          if (el.dataset.chapter !== '00' && el.id) {
            store.set('lastChapter', { path: pathname, id: el.id, num: el.dataset.chapter, name: el.dataset.name })
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    chapters.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [pathname])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/'))

  return (
    <header className={`nav${solid || open ? ' is-solid' : ''}${open ? ' is-open' : ''}`} id="nav">
      <Link href="/" className="nav__brand" aria-label="Revica home">
        <Image src="/assets/logo.webp" alt="" width={34} height={36} preload />
        <span>REVICA</span>
      </Link>
      <p className="nav__chapter mono" aria-hidden="true">
        <span className="nav__num">{chapter.num}</span> — <span>{chapter.name}</span>
      </p>
      <nav className="nav__links" aria-label="Primary">
        {nav.map((l) => (
          <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? 'page' : undefined}>
            {l.label}
          </Link>
        ))}
        <Link href="/contact" className="btn btn--lime">
          Start a project <span aria-hidden="true">↗</span>
        </Link>
      </nav>
      <button
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        <i aria-hidden="true" />
        <i aria-hidden="true" />
      </button>
      <div className="nav__menu" id="mobile-menu" hidden={!open}>
        <ul>
          {nav.map((l, i) => (
            <li key={l.href} style={{ ['--i' as string]: i }}>
              <Link href={l.href} className="serif" aria-current={isActive(l.href) ? 'page' : undefined}>
                {l.label} <span aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="btn btn--lime">
          Start a project <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  )
}
