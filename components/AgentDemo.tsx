'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { prefersReducedMotion } from '@/lib/storage'

type Part = string | { b: string }
type Prompt = {
  q: string
  a: Part[]
  bars?: [string, number][]
  stats?: [string, string][]
  score?: number
  step: string
}

const HELLO: Part[] = ["Hi there — I'm your business agent. I read your calls, texts, leads and Google reviews. Ask me anything."]
const PROMPTS: Prompt[] = [
  {
    q: 'Where are my leads coming from?',
    a: [{ b: 'Google Maps' }, ' led the week — 64 leads, up 18% on last week. Google Ads came second.'],
    bars: [['Google Maps', 64], ['Google Ads', 41], ['Website form', 27], ['Referrals', 18]],
    step: 'Move $200 of ad budget to “same-day repair near me” — it has the lowest cost per lead.',
  },
  {
    q: "Send me today's report",
    a: ["Here's today, as of 6:00 PM. ", { b: 'Two quote requests by text' }, ' are still waiting for a reply.'],
    stats: [['14', 'calls'], ['9', 'new leads'], ['2m', 'avg reply']],
    step: "I'll text you this report every evening at 6:00 PM.",
  },
  {
    q: 'How are my Google reviews?',
    a: ['Your rating is holding at ', { b: '4.7 stars' }, ' — 12 new reviews this month, and 3 are still waiting for a reply.'],
    stats: [['4.7', 'avg rating'], ['12', 'new reviews'], ['3', 'to reply']],
    step: "I've drafted replies to the 3 open reviews and lined up a review request for this week's 8 finished jobs.",
  },
  {
    q: 'Qualify the newest lead',
    a: ['A ', { b: 'homeowner in Raleigh, NC' }, ' — full gutter replacement on a two-story house, wants a quote this week. High intent.'],
    score: 86,
    step: "I've drafted a quote reply and booked a follow-up call for 10:00 AM.",
  },
]

type Msg =
  | { id: number; kind: 'user'; text: string }
  | { id: number; kind: 'typing' }
  | { id: number; kind: 'bot'; parts: Part[]; shown: number; prompt?: Prompt; extras: boolean; next: number }

const partsLength = (parts: Part[]) => parts.reduce((n, p) => n + (typeof p === 'string' ? p.length : p.b.length), 0)

function renderParts(parts: Part[], shown: number) {
  let left = shown
  return parts.map((p, i) => {
    const text = typeof p === 'string' ? p : p.b
    const slice = text.slice(0, Math.max(0, left))
    left -= text.length
    if (!slice) return null
    return typeof p === 'string' ? <span key={i}>{slice}</span> : <strong key={i}>{slice}</strong>
  })
}

export function AgentDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [busy, setBusy] = useState(false)
  const [started, setStarted] = useState(false)
  const runId = useRef(0)
  const msgId = useRef(0)
  const logRef = useRef<HTMLDivElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const askedRef = useRef(false)

  const wait = (ms: number) => new Promise((r) => setTimeout(r, prefersReducedMotion() ? 0 : ms))

  useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [msgs])

  const update = (id: number, fn: (m: Msg) => Msg) => setMsgs((list) => list.map((m) => (m.id === id ? fn(m) : m)))

  const botSay = useCallback(async (parts: Part[], run: number, prompt?: Prompt) => {
    const typingId = ++msgId.current
    setMsgs((l) => [...l, { id: typingId, kind: 'typing' }])
    await wait(750)
    if (run !== runId.current) return
    const id = ++msgId.current
    setMsgs((l) => [...l.filter((m) => m.id !== typingId), { id, kind: 'bot', parts, shown: 0, prompt, extras: false, next: 0 }])
    const total = partsLength(parts)
    const step = prefersReducedMotion() ? total : 2
    for (let n = 0; n <= total; n += step) {
      if (run !== runId.current) return
      update(id, (m) => (m.kind === 'bot' ? { ...m, shown: n } : m))
      await wait(16)
    }
    update(id, (m) => (m.kind === 'bot' ? { ...m, shown: total } : m))
    if (!prompt) return
    update(id, (m) => (m.kind === 'bot' ? { ...m, extras: true } : m))
    await wait(500)
    const nextTotal = prompt.step.length
    for (let n = 0; n <= nextTotal; n += step) {
      if (run !== runId.current) return
      update(id, (m) => (m.kind === 'bot' ? { ...m, next: n } : m))
      await wait(16)
    }
    update(id, (m) => (m.kind === 'bot' ? { ...m, next: nextTotal } : m))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const ask = useCallback(
    async (p: Prompt) => {
      askedRef.current = true
      const run = ++runId.current
      setBusy(true)
      setMsgs((l) => [...l, { id: ++msgId.current, kind: 'user', text: p.q }])
      await wait(250)
      await botSay(p.a, run, p)
      if (run === runId.current) setBusy(false)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [botSay],
  )

  // start the demo the first time it scrolls into view
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    let timer = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        setStarted(true)
        const run = ++runId.current
        botSay(HELLO, run)
        timer = window.setTimeout(() => {
          if (!askedRef.current) ask(PROMPTS[0])
        }, prefersReducedMotion() ? 0 : 2600)
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearTimeout(timer)
    }
  }, [ask, botSay])

  return (
    <div className="agent reveal" ref={rootRef}>
      <Image className="agent__portrait" src="/assets/portrait.webp" alt="" width={1031} height={1572} sizes="(max-width: 860px) 0px, 320px" />
      <div className="agent__window">
        <div className="agent__bar">
          <span className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="mono agent__title">
            revica-agent · <span className="agent__live">live demo</span>
          </span>
        </div>
        <div className="agent__log" ref={logRef} aria-live="polite">
          {!started && (
            <noscript>
              <p className="msg msg--bot">Ask “Where are my leads coming from?” and get the answer, a chart and a next step — from your own data.</p>
            </noscript>
          )}
          {msgs.map((m) => {
            if (m.kind === 'user') return <div key={m.id} className="msg msg--user">{m.text}</div>
            if (m.kind === 'typing')
              return (
                <div key={m.id} className="msg msg--bot typing" aria-label="Agent is typing">
                  <i />
                  <i />
                  <i />
                </div>
              )
            const p = m.prompt
            const max = p?.bars ? Math.max(...p.bars.map((b) => b[1])) : 1
            return (
              <div key={m.id} className="msg msg--bot">
                <div>{renderParts(m.parts, m.shown)}</div>
                {m.extras && p?.bars && (
                  <div className="bars">
                    {p.bars.map(([label, v]) => (
                      <div className="bar" key={label}>
                        <span>{label}</span>
                        <span className="bar__track">
                          <span className="bar__fill is-grow" style={{ '--w': `${(v / max) * 100}%` } as CSSProperties} />
                        </span>
                        <span className="bar__v">{v}</span>
                      </div>
                    ))}
                  </div>
                )}
                {m.extras && p?.stats && (
                  <div className="stats">
                    {p.stats.map(([v, l]) => (
                      <div className="stat" key={l}>
                        <b>{v}</b>
                        <span>{l}</span>
                      </div>
                    ))}
                  </div>
                )}
                {m.extras && p?.score && (
                  <div className="score">
                    <div className="score__ring is-grow" style={{ '--target': p.score } as CSSProperties}>
                      <span>{p.score}</span>
                    </div>
                    <span>Lead score out of 100</span>
                  </div>
                )}
                {m.extras && p && m.next > 0 && (
                  <div className="msg__next">
                    <b>Next step</b>
                    {p.step.slice(0, m.next)}
                  </div>
                )}
              </div>
            )
          })}
        </div>
        <div className="agent__prompts">
          {PROMPTS.map((p) => (
            <button key={p.q} type="button" className="prompt" disabled={busy || !started} onClick={() => ask(p)}>
              {p.q}
            </button>
          ))}
        </div>
        <p className="agent__note mono">Sample data — your agent runs on your own.</p>
      </div>
    </div>
  )
}
