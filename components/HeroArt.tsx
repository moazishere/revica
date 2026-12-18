'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type KeyboardEvent as RKeyboardEvent } from 'react'
import { store, prefersReducedMotion, hasFinePointer } from '@/lib/storage'

type Pos = { x: number; y: number }

const STICKERS: { id: string; label: string; x: number; y: number; r: number }[] = [
  { id: 'brand', label: 'Brand', x: 4, y: 6, r: -6 },
  { id: 'design', label: 'Design', x: 62, y: -3, r: 4 },
  { id: 'build', label: 'Build', x: -5, y: 40, r: 3 },
  { id: 'launch', label: 'Launch', x: 68, y: 46, r: -3 },
  { id: 'scale', label: 'Scale', x: 36, y: 70, r: -2 },
  { id: 'remember', label: 'Remember', x: 56, y: 92, r: 5 },
]

const defaults = (): Record<string, Pos> => Object.fromEntries(STICKERS.map((s) => [s.id, { x: s.x, y: s.y }]))
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

export function HeroArt() {
  const [pos, setPos] = useState<Record<string, Pos>>(defaults)
  const [dragging, setDragging] = useState<string | null>(null)
  const [z, setZ] = useState<Record<string, number>>({})
  const boxRef = useRef<HTMLDivElement>(null)
  const artRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: string; dx: number; dy: number; moved: boolean } | null>(null)
  const topZ = useRef(2)

  // restore positions this visitor left last time
  useEffect(() => {
    const saved = store.get<Record<string, Pos> | null>('stickers', null)
    if (saved && typeof saved === 'object') {
      setPos((p) => {
        const next = { ...p }
        for (const id of Object.keys(next)) {
          const s = saved[id]
          if (s && Number.isFinite(s.x) && Number.isFinite(s.y)) next[id] = { x: s.x, y: s.y }
        }
        return next
      })
    }
  }, [])

  // subtle tilt / parallax
  useEffect(() => {
    const art = artRef.current
    const frame = frameRef.current
    if (!art || !frame || !hasFinePointer() || prefersReducedMotion()) return
    const img = frame.querySelector('img')
    const move = (e: PointerEvent) => {
      const r = art.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width - 0.5
      const ny = (e.clientY - r.top) / r.height - 0.5
      frame.style.setProperty('--ry', `${nx * 6}deg`)
      frame.style.setProperty('--rx', `${-ny * 6}deg`)
      img?.style.setProperty('--px', `${-nx * 14}px`)
      img?.style.setProperty('--py', `${-ny * 14}px`)
    }
    const leave = () => {
      frame.style.setProperty('--rx', '0deg')
      frame.style.setProperty('--ry', '0deg')
      img?.style.setProperty('--px', '0px')
      img?.style.setProperty('--py', '0px')
    }
    art.addEventListener('pointermove', move)
    art.addEventListener('pointerleave', leave)
    return () => {
      art.removeEventListener('pointermove', move)
      art.removeEventListener('pointerleave', leave)
    }
  }, [])

  const save = (next: Record<string, Pos>) => store.set('stickers', next)

  const onDown = (id: string) => (e: RPointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    drag.current = { id, dx: e.clientX - r.left, dy: e.clientY - r.top, moved: false }
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(id)
    setZ((prev) => ({ ...prev, [id]: ++topZ.current }))
  }

  const onMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    const box = boxRef.current?.getBoundingClientRect()
    if (!d || !box) return
    const x = clamp(((e.clientX - d.dx - box.left) / box.width) * 100, -12, 88)
    const y = clamp(((e.clientY - d.dy - box.top) / box.height) * 100, -6, 94)
    d.moved = true
    setPos((p) => ({ ...p, [d.id]: { x: +x.toFixed(2), y: +y.toFixed(2) } }))
  }

  const onUp = () => {
    const d = drag.current
    drag.current = null
    setDragging(null)
    if (d?.moved) setPos((p) => (save(p), p))
  }

  const onKey = (id: string) => (e: RKeyboardEvent<HTMLButtonElement>) => {
    const step = e.shiftKey ? 5 : 1.5
    const move = ({ ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] } as Record<string, number[]>)[e.key]
    if (!move) return
    e.preventDefault()
    setPos((p) => {
      const next = { ...p, [id]: { x: +(p[id].x + move[0]).toFixed(2), y: +(p[id].y + move[1]).toFixed(2) } }
      save(next)
      return next
    })
  }

  const reset = () => {
    setPos(defaults())
    store.remove('stickers')
  }

  return (
    <div className="hero__art" ref={artRef}>
      <div className="hero__frame" ref={frameRef}>
        <Image
          src="/assets/collage.webp"
          alt="Collage artwork: a figure leaping past city towers beside a portrait of a woman wearing headphones"
          width={1600}
          height={1024}
          sizes="(max-width: 860px) 92vw, 660px"
          preload
          fetchPriority="high"
        />
      </div>
      <figure className="hero__card hero__card--a">
        <Image src="/assets/statue.webp" alt="" width={612} height={564} sizes="240px" />
      </figure>
      <figure className="hero__card hero__card--b">
        <Image src="/assets/growth.webp" alt="" width={580} height={332} sizes="340px" />
      </figure>
      <div className="stickers" ref={boxRef} role="group" aria-label="Draggable verbs — use arrow keys to move">
        {STICKERS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={`sticker${dragging === s.id ? ' is-dragging' : ''}`}
            style={{ '--x': `${pos[s.id].x}%`, '--y': `${pos[s.id].y}%`, '--r': `${s.r}deg`, '--d': i, zIndex: z[s.id] } as CSSProperties}
            onPointerDown={onDown(s.id)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={onKey(s.id)}
          >
            {s.label} <span aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <p className="hero__hint mono">
        <span>Drag the verbs. We’ll remember where you leave them.</span>
        <button type="button" className="link-btn" onClick={reset}>
          Reset
        </button>
      </p>
    </div>
  )
}
