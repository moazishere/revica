'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/storage'

/** Hero loop (growth chart <-> AI sparkle) with the two paths beside it.
 *  Source scene: video/hero.py. The matching button lights up as the video changes. */
export function HeroStage() {
  const ref = useRef<HTMLVideoElement>(null)
  const wanted = useRef(false) // does the visitor want it playing?
  const [playing, setPlaying] = useState(false)
  const [phase, setPhase] = useState<'growth' | 'ai'>('growth')

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    wanted.current = !prefersReducedMotion()
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && wanted.current) v.play().catch(() => {})
      else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    wanted.current = v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <div className="stage" data-phase={phase}>
      <video
        ref={ref}
        className="stage__video"
        width={1600}
        height={900}
        poster="/video/hero-poster.webp"
        muted
        loop
        playsInline
        preload="none"
        aria-label="Animation: colored blocks build a rising growth chart, then lift off and form an AI sparkle, and return to the chart"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime
          setPhase(t > 2.6 && t < 8 ? 'ai' : 'growth')
        }}
      >
        <source src="/video/hero-sm.mp4" type="video/mp4" media="(max-width: 860px)" />
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>

      <div className="stage__path stage__path--growth">
        <Link href="/growth-plan" className="btn stage__btn btn--lime">
          Get found <span aria-hidden="true">↗</span>
        </Link>
        <p>No website, SEO or growth plan yet? We build all three.</p>
      </div>
      <div className="stage__path stage__path--ai">
        <Link href="/services/ai-systems" className="btn stage__btn btn--pink">
          Run smarter <span aria-hidden="true">↗</span>
        </Link>
        <p>Already growing? We add AI to the way your team works.</p>
      </div>

      <button type="button" className="stage__toggle" onClick={toggle} aria-label={playing ? 'Pause animation' : 'Play animation'}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
          {playing ? <path d="M3 2h3.5v12H3zM9.500 2H13v12H9.500z" /> : <path d="M4 2l10 6-10 6z" />}
        </svg>
      </button>
    </div>
  )
}
