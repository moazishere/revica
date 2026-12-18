import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'

const C = {
  ink: '#0e0e12',
  ink2: '#18181d',
  cream: '#f3eee8',
  blue: '#2340f0',
  pink: '#f4b8cb',
  lime: '#d8f23a',
  peri: '#8c9cff',
}

type Accent = 'blue' | 'pink' | 'lime'
const accentColor: Record<Accent, string> = { blue: C.peri, pink: C.pink, lime: C.lime }
const glowColor: Record<Accent, string> = { blue: C.blue, pink: C.pink, lime: C.lime }


/**
 * Brand share image: ink background, serif headline with an italic accent line,
 * the R mark, and optional stats. Same look on WhatsApp, iMessage, LinkedIn, X and Slack.
 */
export async function renderOg({
  eyebrow,
  title,
  accentLine,
  accent = 'lime',
  stats,
  footer = 'revicatech.com',
}: {
  eyebrow: string
  title: string
  accentLine?: string
  accent?: Accent
  stats?: { value: string; label: string }[]
  footer?: string
}) {
  // literal paths so the build only traces these five files
  const [serif, serifItalic, sans, mono, logo] = await Promise.all([
    readFile(join(process.cwd(), 'assets', 'fonts', 'InstrumentSerif-Regular.ttf')),
    readFile(join(process.cwd(), 'assets', 'fonts', 'InstrumentSerif-Italic.ttf')),
    readFile(join(process.cwd(), 'assets', 'fonts', 'DMSans-Medium.ttf')),
    readFile(join(process.cwd(), 'assets', 'fonts', 'JetBrainsMono-Regular.ttf')),
    readFile(join(process.cwd(), 'assets', 'logo.png')),
  ])
  const logoSrc = `data:image/png;base64,${logo.toString('base64')}`
  const long = (title + (accentLine || '')).length
  const size = stats?.length ? (long > 52 ? 70 : 82) : long > 60 ? 80 : long > 40 ? 92 : 104

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px',
          background: C.ink,
          color: C.cream,
          fontFamily: 'DM Sans',
          position: 'relative',
        }}
      >
        {/* accent glow */}
        <div
          style={{
            position: 'absolute',
            right: -160,
            top: -200,
            width: 620,
            height: 620,
            borderRadius: 620,
            background: `radial-gradient(circle, ${glowColor[accent]} 0%, rgba(14,14,18,0) 68%)`,
            opacity: 0.55,
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: -220,
            bottom: -300,
            width: 600,
            height: 600,
            borderRadius: 600,
            background: `radial-gradient(circle, ${C.blue} 0%, rgba(14,14,18,0) 70%)`,
            opacity: 0.35,
            display: 'flex',
          }}
        />

        {/* top row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={58} height={62} style={{ borderRadius: 10 }} alt="" />
            <span style={{ fontSize: 26, letterSpacing: 9, fontWeight: 500 }}>REVICA</span>
          </div>
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 20, letterSpacing: 2, color: C.lime, textTransform: 'uppercase' }}>{eyebrow}</span>
        </div>

        {/* headline */}
        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Instrument Serif', fontSize: size, lineHeight: 0.98, letterSpacing: -1.5, maxWidth: 1060 }}>
          <span>{title}</span>
          {accentLine && <span style={{ fontStyle: 'italic', color: accentColor[accent] }}>{accentLine}</span>}
        </div>

        {/* bottom row */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24 }}>
          {stats?.length ? (
            <div style={{ display: 'flex', gap: 16 }}>
              {stats.slice(0, 3).map((s) => (
                <div
                  key={s.label}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '16px 22px',
                    borderRadius: 18,
                    background: C.ink2,
                    border: '1px solid rgba(243,238,232,0.14)',
                    minWidth: 220,
                  }}
                >
                  <span style={{ fontFamily: 'Instrument Serif', fontSize: 50, lineHeight: 1, color: C.cream }}>{s.value}</span>
                  <span style={{ fontSize: 18, color: 'rgba(243,238,232,0.7)', marginTop: 6 }}>{s.label}</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 12 }}>
              {['Brand', 'Design', 'Build', 'Launch', 'Scale'].map((w, i) => (
                <span
                  key={w}
                  style={{
                    display: 'flex',
                    fontFamily: 'Instrument Serif',
                    fontSize: 30,
                    padding: '6px 20px 8px',
                    borderRadius: 999,
                    background: i === 1 ? C.lime : C.cream,
                    color: C.ink,
                    alignItems: 'center',
                  }}
                >
                  {w}
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 20, marginLeft: 8, marginTop: 4 }}>↗</span>
                </span>
              ))}
            </div>
          )}
          <span style={{ fontFamily: 'JetBrains Mono', fontSize: 20, color: 'rgba(243,238,232,0.6)' }}>{footer}</span>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Instrument Serif', data: serif, style: 'normal', weight: 400 },
        { name: 'Instrument Serif', data: serifItalic, style: 'italic', weight: 400 },
        { name: 'DM Sans', data: sans, style: 'normal', weight: 500 },
        { name: 'JetBrains Mono', data: mono, style: 'normal', weight: 400 },
      ],
    },
  )
}
