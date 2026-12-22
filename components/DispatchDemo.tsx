'use client'

import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '@/lib/storage'

type Scenario = {
  id: string
  label: string
  from: string
  message: string
  summary: [string, string][]
  urgent: boolean
  rule: string
  notified: string
  tracking: string
  overview: [string, string][]
}

const SCENARIOS: Scenario[] = [
  {
    id: 'water',
    label: 'Water damage, 2:04 AM',
    from: 'Text message · 2:04 AM',
    message: 'hi our basement is flooding, i think a pipe burst. about 2 inches of water and its still coming in. 3 bed house in Columbus OH, my name is Dana',
    summary: [
      ['Customer', 'Dana · homeowner'],
      ['Location', 'Columbus, OH · street address missing'],
      ['Damage', 'Water, likely burst pipe, about 2 in.'],
      ['Status', 'Water still coming in'],
    ],
    urgent: true,
    rule: 'Matches your rule: “active water, any hour.”',
    notified: 'On-call lead texted at 2:05 AM, with a note to ask for the street address.',
    tracking: 'Acknowledged at 2:07 AM. Reminder set if no crew is assigned by 2:20 AM.',
    overview: [['1', 'urgent, open'], ['1', 'acknowledged'], ['0', 'overdue']],
  },
  {
    id: 'smoke',
    label: 'Smoke cleanup, 11:30 AM',
    from: 'Website form · 11:30 AM',
    message: 'We had a small kitchen fire last week. The fire is out and everyone is fine, but the cabinets and walls smell like smoke. Can someone come and give us an estimate? Mornings are best.',
    summary: [
      ['Customer', 'Homeowner · name missing'],
      ['Location', 'Address missing'],
      ['Damage', 'Smoke odor, kitchen cabinets and walls'],
      ['Status', 'Fire out, no one hurt'],
    ],
    urgent: false,
    rule: 'No urgent rule matched. Sent to the estimates queue.',
    notified: 'Office coordinator notified, with a note to ask for the name and address.',
    tracking: 'Waiting for a morning estimate slot. Follow-up due today at 3:00 PM.',
    overview: [['0', 'urgent, open'], ['1', 'to schedule'], ['0', 'overdue']],
  },
]

const STEPS = 5

/** Scripted example of a restoration request moving through the assistant. All data is invented. */
export function DispatchDemo() {
  const [active, setActive] = useState(0)
  const [step, setStep] = useState(0)
  const [run, setRun] = useState(0) // 0 = not started yet
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        setRun((r) => r || 1)
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!run) return
    if (prefersReducedMotion()) {
      setStep(STEPS)
      return
    }
    setStep(0)
    let n = 0
    const id = window.setInterval(() => {
      n += 1
      setStep(n)
      if (n >= STEPS) window.clearInterval(id)
    }, 1000)
    return () => window.clearInterval(id)
  }, [run])

  const s = SCENARIOS[active]
  const on = (n: number) => `dispatch__step${step >= n ? ' is-on' : ''}`

  return (
    <div className="dispatch" ref={ref}>
      <div className="agent__bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mono agent__title">operations assistant · example with sample data</span>
      </div>

      <div className="dispatch__tabs" role="group" aria-label="Choose a sample request">
        {SCENARIOS.map((x, i) => (
          <button
            key={x.id}
            type="button"
            className="prompt"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i)
              setRun((r) => r + 1)
            }}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div className="dispatch__body">
        <div className="dispatch__in">
          <p className="mono dispatch__label">{s.from}</p>
          <p className="dispatch__msg">{s.message}</p>
        </div>

        <ol className="dispatch__out">
          <li className={on(1)}>
            <p className="mono dispatch__label">Job summary</p>
            <dl>
              {s.summary.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </li>
          <li className={on(2)}>
            <p className="mono dispatch__label">Priority</p>
            <p>
              <strong className={`dispatch__flag${s.urgent ? ' is-urgent' : ''}`}>{s.urgent ? 'Urgent' : 'Standard'}</strong> {s.rule}
            </p>
          </li>
          <li className={on(3)}>
            <p className="mono dispatch__label">Team notified</p>
            <p>{s.notified}</p>
          </li>
          <li className={on(4)}>
            <p className="mono dispatch__label">Follow-up</p>
            <p>{s.tracking}</p>
          </li>
          <li className={on(5)}>
            <p className="mono dispatch__label">Manager overview</p>
            <div className="stats">
              {s.overview.map(([v, l]) => (
                <div className="stat" key={l}>
                  <b>{v}</b>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </li>
        </ol>
      </div>
    </div>
  )
}
