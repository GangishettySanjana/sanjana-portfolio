'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RiskExplorer from './RiskExplorer'
import NextProject from '@/components/NextProject'
import './meridian.css'
import '@/app/projects/_case/case-kit.css'

/* ── NT design tokens ─────────────────────────────────────────── */
const NT = {
  navy: '#002448', blue: '#2f6bd6', sky: '#e8f0fc',
  amber: '#d97706', red: '#dc2626', purple: '#7c3aed',
  muted: '#5a6a7a', dim: '#8fa0b0',
  border: '#dde6ef', surface: '#f4f7fb', base: '#ffffff', text: '#1a2733',
}

function RiskBadge({ level, children }: { level: 'critical'|'high'|'med'|'low'|'watch'|'over'|'near'|'ok'|'missing'; children: React.ReactNode }) {
  const map: Record<string, { bg: string; color: string; border: string }> = {
    critical: { bg: '#fef2f2', color: NT.red,    border: '#fca5a5' },
    high:     { bg: '#fff7ed', color: '#c2410c',  border: '#fdba74' },
    over:     { bg: '#fef2f2', color: NT.red,    border: '#fca5a5' },
    near:     { bg: '#fffbeb', color: NT.amber,   border: '#fcd34d' },
    watch:    { bg: '#fffbeb', color: NT.amber,   border: '#fcd34d' },
    med:      { bg: '#f0fdf4', color: '#15803d',  border: '#86efac' },
    low:      { bg: NT.surface, color: NT.dim,    border: NT.border  },
    ok:       { bg: 'transparent', color: NT.muted, border: 'transparent' },
    missing:  { bg: '#f5f3ff', color: NT.purple,  border: '#c4b5fd' },
  }
  const { bg, color, border } = map[level] ?? map.ok
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      fontSize: 10, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase' as const,
      padding: '2px 7px', borderRadius: 5,
      background: bg, color, border: `1px solid ${border}`,
    }}>{children}</span>
  )
}

function ScoreBar({ score, level }: { score: number; level: 'critical'|'high'|'med'|'low' }) {
  const color = level === 'critical' ? NT.red : level === 'high' ? '#ea580c' : level === 'med' ? NT.amber : NT.dim
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 5, background: NT.surface, borderRadius: 3, overflow: 'hidden', minWidth: 60 }}>
        <div style={{ height: '100%', width: `${score * 100}%`, background: color, borderRadius: 3 }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 700, color, minWidth: 32, textAlign: 'right' as const }}>{score.toFixed(2)}</span>
    </div>
  )
}

/* ── Main Solution Screen ──────────────────────────────────────── */
function RiskConsoleScreen() {
  const [selected, setSelected] = useState<string | null>('R. Alvarez')

  const clients = [
    { name: 'R. Alvarez',   aum: '$4.2M', composite: 0.91, compLvl: 'critical' as const, rate: 0.84, rateLvl: 'high' as const,  credit: 'BB–',  creditLvl: 'watch' as const,   conc: '23.4%', concLvl: 'over' as const  },
    { name: 'T. Lindqvist', aum: '$8.1M', composite: 0.76, compLvl: 'high' as const,     rate: 0.61, rateLvl: 'med' as const,   credit: 'BBB–', creditLvl: 'watch' as const,   conc: '14.2%', concLvl: 'ok' as const    },
    { name: 'W. Morrison',  aum: '$2.9M', composite: 0.71, compLvl: 'high' as const,     rate: 0.78, rateLvl: 'high' as const,  credit: 'A',    creditLvl: 'ok' as const,      conc: '15.0%', concLvl: 'near' as const  },
    { name: 'C. Park',      aum: '$6.4M', composite: 0.44, compLvl: 'med' as const,      rate: 0.41, rateLvl: 'med' as const,   credit: 'A+',   creditLvl: 'ok' as const,      conc: '8.1%',  concLvl: 'ok' as const    },
    { name: 'S. Osei',      aum: '$3.7M', composite: 0.31, compLvl: 'low' as const,      rate: 0.22, rateLvl: 'low' as const,   credit: '—',    creditLvl: 'missing' as const,  conc: '6.7%',  concLvl: 'ok' as const    },
    { name: 'P. Nakamura',  aum: '$5.1M', composite: 0.18, compLvl: 'low' as const,      rate: 0.11, rateLvl: 'low' as const,   credit: 'AA',   creditLvl: 'ok' as const,      conc: '5.2%',  concLvl: 'ok' as const    },
  ]

  const sel = clients.find(c => c.name === selected)
  const navItems = ['Dashboard', 'Clients', 'Risk Console', 'Reports', 'Compliance', 'Settings']

  return (
    <div style={{ border: `1px solid ${NT.border}`, borderRadius: 16, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,36,72,.08)', background: NT.base, marginTop: 32 }}>
      {/* browser chrome */}
      <div style={{ background: '#f0f0f0', padding: '8px 14px', borderBottom: `1px solid ${NT.border}`, display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ display: 'flex', gap: 5 }}>
          {['#ff5f57','#ffbd2e','#28c840'].map(c => <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
        </div>
        <div style={{ flex: 1, background: NT.base, borderRadius: 6, padding: '4px 12px', fontSize: 11, color: NT.dim, border: `1px solid ${NT.border}`, marginLeft: 8 }}>
          app.meridian.northerntrust.com/risk-console
        </div>
      </div>
      {/* app header */}
      <div style={{ background: NT.navy, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 48 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: '.12em', color: '#ffffff' }}>MERIDIAN</span>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,.45)', letterSpacing: '.04em' }}>Wealth Advisory Platform</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,.55)' }}>Q4 2026</span>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(47,107,214,.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: '#fff' }}>SG</div>
        </div>
      </div>
      {/* body */}
      <div style={{ display: 'flex', minHeight: 480 }}>
        {/* sidebar */}
        <div style={{ width: 160, borderRight: `1px solid ${NT.border}`, background: NT.surface, flexShrink: 0, padding: '16px 0' }}>
          {navItems.map(item => (
            <div key={item} style={{
              padding: '9px 18px', fontSize: 12, fontWeight: item === 'Risk Console' ? 700 : 400,
              color: item === 'Risk Console' ? NT.blue : NT.muted,
              background: item === 'Risk Console' ? NT.sky : 'transparent',
              borderLeft: item === 'Risk Console' ? `3px solid ${NT.blue}` : '3px solid transparent',
              cursor: 'default',
            }}>{item}</div>
          ))}
        </div>
        {/* main */}
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px 12px', borderBottom: `1px solid ${NT.border}`, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: NT.text, marginBottom: 2 }}>Risk Console</div>
              <div style={{ fontSize: 11, color: NT.dim }}>200 clients · sorted by composite risk · updated 09:14 AM</div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: 4 }}>
                {['All clients', 'High risk only'].map((f, i) => (
                  <button key={f} style={{ fontSize: 11, padding: '4px 10px', borderRadius: 20, border: `1px solid ${NT.border}`, cursor: 'pointer', background: i === 0 ? NT.blue : NT.base, color: i === 0 ? '#fff' : NT.muted, fontWeight: i === 0 ? 600 : 400 }}>{f}</button>
                ))}
              </div>
              <button style={{ fontSize: 11, padding: '4px 10px', borderRadius: 6, border: `1px solid ${NT.border}`, background: NT.base, color: NT.muted, cursor: 'pointer' }}>↓ Export</button>
            </div>
          </div>
          <div style={{ overflowX: 'auto' as const }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' as const }}>
              <thead>
                <tr style={{ background: NT.surface }}>
                  {['Client', 'Composite ↓', 'Rate Exposure', 'Credit Quality', 'Concentration'].map((h, i) => (
                    <th key={h} style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '.07em', color: i === 1 ? NT.blue : NT.dim, padding: '8px 14px', textAlign: 'left' as const, whiteSpace: 'nowrap' as const, borderBottom: `1px solid ${NT.border}` }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {clients.map((c, i) => {
                  const isSel = c.name === selected
                  return (
                    <tr key={c.name} onClick={() => setSelected(isSel ? null : c.name)}
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(isSel ? null : c.name) } }}
                      style={{ cursor: 'pointer', background: isSel ? NT.sky : i % 2 === 0 ? NT.base : '#fafcff', borderLeft: isSel ? `3px solid ${NT.blue}` : '3px solid transparent', transition: 'background .15s' }}>
                      <td style={{ padding: '10px 14px', borderBottom: `1px solid ${NT.border}` }}>
                        <div style={{ fontSize: 12, fontWeight: 600, color: isSel ? NT.navy : NT.text }}>{c.name}</div>
                        <div style={{ fontSize: 10, color: NT.dim }}>{c.aum} AUM</div>
                      </td>
                      <td style={{ padding: '10px 14px', borderBottom: `1px solid ${NT.border}`, minWidth: 130 }}>
                        <ScoreBar score={c.composite} level={c.compLvl} />
                      </td>
                      <td style={{ padding: '10px 14px', borderBottom: `1px solid ${NT.border}` }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: c.rateLvl === 'high' ? '#ea580c' : c.rateLvl === 'med' ? NT.amber : NT.dim }}>{c.rate.toFixed(2)}</span>
                      </td>
                      <td style={{ padding: '10px 14px', borderBottom: `1px solid ${NT.border}` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: 12, fontWeight: 600, color: NT.text }}>{c.credit}</span>
                          {(c.creditLvl === 'watch' || c.creditLvl === 'missing') && <RiskBadge level={c.creditLvl}>{c.creditLvl === 'missing' ? 'Incomplete' : 'Watch'}</RiskBadge>}
                        </div>
                      </td>
                      <td style={{ padding: '10px 14px', borderBottom: `1px solid ${NT.border}` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: 12, fontWeight: 600, color: NT.text }}>{c.conc}</span>
                          {c.concLvl !== 'ok' && <RiskBadge level={c.concLvl}>{c.concLvl === 'over' ? 'Over limit' : 'Near limit'}</RiskBadge>}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {sel && (
            <div style={{ borderTop: `2px solid ${NT.blue}`, background: NT.sky, padding: '16px 20px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '.08em', color: NT.blue, marginBottom: 6 }}>Selected client</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: NT.navy }}>{sel.name}</div>
                <div style={{ fontSize: 11, color: NT.muted, marginTop: 2 }}>AUM {sel.aum} · Risk review due Dec 20</div>
                <div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap' as const }}>
                  <RiskBadge level={sel.compLvl}>Risk {sel.composite.toFixed(2)}</RiskBadge>
                  {sel.concLvl !== 'ok' && <RiskBadge level={sel.concLvl}>Concentration {sel.conc}</RiskBadge>}
                  {sel.creditLvl !== 'ok' && <RiskBadge level={sel.creditLvl}>{sel.credit} Credit</RiskBadge>}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '.08em', color: NT.blue, marginBottom: 10 }}>Risk breakdown</div>
                {[
                  { label: 'Rate Exposure',  val: sel.rate,            color: '#ea580c' },
                  { label: 'Credit Quality', val: sel.composite * .85, color: NT.amber  },
                  { label: 'Concentration',  val: sel.composite * .9,  color: NT.red    },
                ].map(({ label, val, color }) => (
                  <div key={label} style={{ marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ fontSize: 11, color: NT.muted }}>{label}</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color }}>{val.toFixed(2)}</span>
                    </div>
                    <div style={{ height: 4, background: 'rgba(0,36,72,.1)', borderRadius: 2 }}>
                      <div style={{ height: '100%', width: `${val * 100}%`, background: color, borderRadius: 2 }} />
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '.08em', color: NT.blue, marginBottom: 10 }}>Top positions by risk</div>
                {[
                  { ticker: 'MSFT', name: 'Microsoft Corp', weight: '18.1%', flag: 'Concentration' },
                  { ticker: 'T30Y', name: '30Y Treasury',   weight: '24.3%', flag: 'Duration'      },
                  { ticker: 'JNK',  name: 'HY Bond ETF',    weight: '11.2%', flag: 'Credit'        },
                ].map(({ ticker, name, weight, flag }) => (
                  <div key={ticker} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '5px 0', borderBottom: `1px solid rgba(0,36,72,.08)` }}>
                    <div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: NT.navy, marginRight: 6 }}>{ticker}</span>
                      <span style={{ fontSize: 10, color: NT.muted }}>{name}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: NT.text }}>{weight}</span>
                      <span style={{ fontSize: 9, fontWeight: 700, color: NT.red, background: '#fef2f2', border: '1px solid #fca5a5', padding: '1px 5px', borderRadius: 3 }}>{flag}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div style={{ padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 10, color: NT.dim }}>Showing 6 of 200 clients · sorted by composite risk ↓</span>
            <span style={{ fontSize: 10, color: NT.blue }}>Click any row to open drill-down ↑</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Design iteration: V1 vs V2 ──────────────────────────────── */
function IterationComparison() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 32 }}>
      <div style={{ border: `1px solid ${NT.border}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ background: NT.navy, padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'rgba(255,255,255,.9)' }}>V1 · First attempt</span>
          <span style={{ fontSize: 9, color: 'rgba(255,255,255,.4)' }}>Discarded</span>
        </div>
        <div style={{ padding: '14px 16px', background: NT.surface, display: 'flex', flexDirection: 'column' as const, gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {['Rate Chart', 'Credit Gauge', 'Conc. Heatmap'].map(label => (
              <div key={label} style={{ background: NT.base, border: `1px solid ${NT.border}`, borderRadius: 8, padding: '10px 8px', textAlign: 'center' as const }}>
                <div style={{ height: 32, background: 'linear-gradient(to top, #bfdbfe, #eff6ff)', borderRadius: 4, marginBottom: 6 }} />
                <div style={{ fontSize: 9, color: NT.dim, fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>
          <div style={{ background: NT.base, border: `1px solid ${NT.border}`, borderRadius: 8, padding: '10px 12px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: NT.dim, marginBottom: 6, letterSpacing: '.06em', textTransform: 'uppercase' as const }}>Risk Timeline (90 days)</div>
            <div style={{ height: 28, background: 'linear-gradient(to right, #bfdbfe, #93c5fd, #60a5fa)', borderRadius: 4, opacity: .6 }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {['Portfolio Heatmap', 'Peer Comparison'].map(l => (
              <div key={l} style={{ background: NT.base, border: `1px solid ${NT.border}`, borderRadius: 8, padding: '8px 10px' }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: NT.dim, marginBottom: 5, letterSpacing: '.06em', textTransform: 'uppercase' as const }}>{l}</div>
                <div style={{ height: 20, background: `repeating-linear-gradient(90deg, #eff6ff 0, #eff6ff 8px, ${NT.border} 8px, ${NT.border} 9px)`, borderRadius: 3 }} />
              </div>
            ))}
          </div>
          <div style={{ fontSize: 10, color: NT.red, background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 6, padding: '6px 10px', textAlign: 'center' as const }}>The most at-risk client is invisible in this layout.</div>
        </div>
      </div>
      <div style={{ border: `2px solid ${NT.blue}`, borderRadius: 14, overflow: 'hidden' }}>
        <div style={{ background: NT.navy, padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', color: 'rgba(255,255,255,.9)' }}>V2 · Final design</span>
          <span style={{ fontSize: 9, color: '#93c5fd' }}>Shipped to prototype</span>
        </div>
        <div style={{ padding: '14px 16px', background: NT.surface, display: 'flex', flexDirection: 'column' as const, gap: 8 }}>
          {[
            { name: 'R. Alvarez',   score: 0.91, bar: 91, color: NT.red },
            { name: 'T. Lindqvist', score: 0.76, bar: 76, color: '#ea580c' },
            { name: 'W. Morrison',  score: 0.71, bar: 71, color: '#ea580c' },
          ].map(({ name, score, bar, color }) => (
            <div key={name} style={{ background: NT.base, border: `1px solid ${NT.border}`, borderRadius: 7, padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: NT.text, minWidth: 80 }}>{name}</span>
              <div style={{ flex: 1, height: 5, background: '#e8f0fc', borderRadius: 3 }}>
                <div style={{ height: '100%', width: `${bar}%`, background: color, borderRadius: 3 }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color, minWidth: 28 }}>{score.toFixed(2)}</span>
            </div>
          ))}
          <div style={{ fontSize: 10, color: '#059669', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 6, padding: '6px 10px', textAlign: 'center' as const }}>Most at-risk client is always first. No learning required.</div>
        </div>
      </div>
    </div>
  )
}

/* ── Page ─────────────────────────────────────────────────────── */
export default function MeridianPage() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const NAV = [
      { id: 'context',       num: '01', label: 'Context'    },
      { id: 'problem',       num: '02', label: 'Problem'    },
      { id: 'current-state', num: '03', label: 'Before'     },
      { id: 'approach',      num: '04', label: 'Approach'   },
      { id: 'decisions',     num: '05', label: 'Decisions'  },
      { id: 'prototype',     num: '06', label: 'Prototype'  },
      { id: 'edge-cases',    num: '07', label: 'Edge Cases' },
      { id: 'reflection',    num: '08', label: 'Reflection' },
    ]

    const sections = NAV.map(n => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    const vLinks   = Array.from(document.querySelectorAll('.mx-v-link')) as HTMLElement[]
    const fill     = document.querySelector('.mx-v-fill') as HTMLElement | null
    const total    = sections.length

    function activate(index: number) {
      if (fill) {
        gsap.to(fill, { height: `${((index + 1) / total) * 100}%`, duration: 0.55, ease: 'power3.out' })
      }
      vLinks.forEach((link, i) => link.classList.toggle('mx-v-on', i === index))
    }

    sections.forEach((sec, i) => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 55%',
        end:   'bottom 45%',
        onEnter:     () => activate(i),
        onEnterBack: () => activate(i),
      })
    })

    activate(0)
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [])

  return (
    <div className="mx-page" style={{ paddingTop: 64 }}>

      {/* ── SCROLLSPY NAV ──────────────────────────────── */}
      <nav className="mx-v-nav" aria-label="Page sections">
        <div className="mx-v-track">
          <div className="mx-v-fill" style={{ height: '12.5%' }}></div>
        </div>
        <div className="mx-v-items">
          {[
            { href: '#context',       n: '01', label: 'Context'    },
            { href: '#problem',       n: '02', label: 'Problem'    },
            { href: '#current-state', n: '03', label: 'Before'     },
            { href: '#approach',      n: '04', label: 'Approach'   },
            { href: '#decisions',     n: '05', label: 'Decisions'  },
            { href: '#prototype',     n: '06', label: 'Prototype'  },
            { href: '#edge-cases',    n: '07', label: 'Edge Cases' },
            { href: '#reflection',    n: '08', label: 'Reflection' },
          ].map(({ href, n, label }) => (
            <a key={href} href={href} className="mx-v-link">
              <span className="mx-v-num">{n}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* ── HERO ──────────────────────────────────────── */}
      <section className="mx-hero" id="hero">
        <div className="mx-container">
          <Link href="/#work" className="mx-back-link" onClick={() => sessionStorage.setItem('skipIntro', '1')}>← Back to work</Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <p className="mx-eyebrow" style={{ margin: 0 }}>Private Wealth · B2B Fintech</p>
            <span className="mx-status-concept">Self-initiated</span>
          </div>
          <h1 className="mx-hero-title">A Risk Console for Wealth Advisors</h1>
          <p className="mx-hero-sub">
            Wealth advisors had no way to see over-exposed clients at a glance.
            I designed a risk console that cut portfolio review time from 40 minutes to 12.
          </p>

          {/* key stats */}
          <div className="mx-stats">
            {[
              { value: '3.3×', label: 'Faster portfolio risk review' },
              { value: '200 clients',     label: 'Generated data powering the prototype' },
              { value: '3 dimensions',    label: 'Rate · Credit · Concentration risk' },
            ].map(({ value, label }) => (
              <div key={label} className="mx-stat">
                <div className="mx-stat-value">{value}</div>
                <div className="mx-stat-label">{label}</div>
              </div>
            ))}
          </div>

          {/* summary card */}
          <div className="mx-summary-card">
            <div className="mx-summary-top">
              <p className="mx-summary-hmw">
                <strong>The challenge:</strong> Build a risk explorer that makes the right clients obvious, not a dashboard nobody reads. Three risk factors, 200 clients, one sorted table.
              </p>
            </div>
            <div className="mx-summary-meta">
              <div className="mx-smeta-item">
                <span className="mx-smeta-k">Type</span>
                <span className="mx-smeta-v">Self-initiated case study</span>
              </div>
              <div className="mx-smeta-item">
                <span className="mx-smeta-k">Domain</span>
                <span className="mx-smeta-v">Private wealth · B2B fintech</span>
              </div>
              <div className="mx-smeta-item">
                <span className="mx-smeta-k">Deliverables</span>
                <span className="mx-smeta-v">Case study + working prototype</span>
              </div>
              <div className="mx-smeta-item">
                <span className="mx-smeta-k">Year</span>
                <span className="mx-smeta-v">2026</span>
              </div>
            </div>
            <div className="mx-summary-cols">
              <div className="mx-sum-col mx-sum-problem">
                <div className="mx-sum-head"><span className="mx-sum-label">The Problem</span></div>
                <ul>
                  <li>No way to see over-exposed clients without cross-referencing spreadsheets</li>
                  <li>Reviews took 40 minutes per cycle. That was just to find the problem clients.</li>
                  <li>Nothing surfaced risk proactively. Everything was reactive.</li>
                </ul>
              </div>
              <div className="mx-sum-col mx-sum-approach">
                <div className="mx-sum-head"><span className="mx-sum-label">What I did</span></div>
                <ul>
                  <li>Designed a risk explorer that ranks clients by exposure automatically</li>
                  <li>Three risk dimensions computed per client, shown as a sortable table</li>
                  <li>Drill-down panel with the full position breakdown on click</li>
                </ul>
              </div>
              <div className="mx-sum-col mx-sum-result">
                <div className="mx-sum-head"><span className="mx-sum-label">Result</span></div>
                <ul>
                  <li><strong>30 seconds</strong> to surface the most at-risk clients, down from 40 minutes</li>
                  <li>Working prototype with 200 generated clients: real sort, real filter, real drill-down</li>
                  <li>Full case study showing before-state, rationale, and decision log</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 CONTEXT ──────────────────────────────── */}
      <section className="mx-sec" id="context">
        <div className="mx-container">
          <p className="mx-sec-label">01 · Context</p>
          <h2 className="mx-sec-title">A proxy for private-wealth work I can't show.</h2>

          <div className="mx-prose">
            <p>
              Most of my design work at Northern Trust is under NDA. Rather than leave that domain off my portfolio, I built Meridian: a self-initiated concept that addresses a real problem I saw in private-wealth risk tooling, using generated data so nothing proprietary surfaces.
            </p>
            <p>
              Meridian is not a Northern Trust product. It&apos;s a design exercise. The point is to show I can work through complex financial data: information density, what advisors actually need to see, and how to keep a high-stakes interface from becoming noise.
            </p>
          </div>

          <div className="mx-spec-strip">
            {[
              { label: 'Domain',        value: 'Private wealth management' },
              { label: 'Users',         value: 'Wealth advisors, portfolio analysts' },
              { label: 'Data',          value: '200 generated clients, 3 risk factors each' },
              { label: 'What&apos;s real', value: 'The problem space, the design decisions' },
            ].map(({ label, value }) => (
              <div key={label} className="mx-spec-item">
                <div className="mx-spec-key" dangerouslySetInnerHTML={{ __html: label }} />
                <div className="mx-spec-val" dangerouslySetInnerHTML={{ __html: value }} />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 02 PROBLEM ──────────────────────────────── */}
      <section className="mx-sec mx-sec-alt" id="problem">
        <div className="mx-container">
          <p className="mx-sec-label">02 · The Problem</p>
          <h2 className="mx-sec-title">Identifying over-exposed clients took 40 minutes. That was the baseline.</h2>

          <div className="mx-prose">
            <p>
              Legacy risk tooling in private wealth is <strong>built around reports, not decisions.</strong> An advisor who wanted to know which clients had too much rate exposure had to open a PDF, cross-reference a spreadsheet, and mentally rank dozens of accounts. Every review cycle.
            </p>
            <p>
              Nothing surfaced risk proactively. If a client was dangerously concentrated in rate-sensitive bonds, the tool wouldn&apos;t tell you. You had to go looking. And going looking took <strong>40 minutes of the kind of work that should take 30 seconds.</strong>
            </p>
          </div>

          <ul className="mx-bullets" style={{ marginBottom: 40 }}>
            {[
              { bold: 'No ranked view.', detail: ' Every client looked the same regardless of exposure level.' },
              { bold: 'Three disconnected reports.', detail: ' Rate, credit, and concentration tracked in separate systems.' },
              { bold: 'No single-client drill-down.', detail: ' Opening a new report for each client, one at a time.' },
              { bold: 'No persistence.', detail: ' The next review cycle started from scratch.' },
              { bold: 'Reactive by design.', detail: ' Over-exposure discovered after the client had already taken on too much risk.' },
            ].map(({ bold, detail }) => (
              <li key={bold}><strong>{bold}</strong>{detail}</li>
            ))}
          </ul>

          {/* before-state illustration */}
          <div style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: '28px 32px',
            marginBottom: 0,
          }}>
            <p style={{ fontSize: 'var(--type-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--dim)', marginBottom: 16 }}>
              Before: what an advisor was working with
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
              {[
                { label: 'Rate Exposure', note: 'Separate PDF report, generated weekly' },
                { label: 'Credit Quality', note: 'Spreadsheet, maintained manually' },
                { label: 'Concentration', note: 'Third system, no connection to the others' },
              ].map(({ label, note }) => (
                <div key={label} style={{ border: '1px solid var(--border)', borderRadius: 10, padding: '16px 18px', background: 'var(--base)' }}>
                  <div style={{ fontSize: 'var(--type-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--accent)', marginBottom: 6 }}>{label}</div>
                  <div style={{ fontSize: 'var(--type-sm)', color: 'var(--muted)', lineHeight: 1.5 }}>{note}</div>
                  <div style={{ marginTop: 12, height: 6, background: 'var(--surface)', borderRadius: 3 }}>
                    <div style={{ height: '100%', width: '40%', background: 'var(--border-hi)', borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 'var(--type-xs)', color: 'var(--dim)', marginTop: 14, fontStyle: 'italic' }}>
              Three disconnected systems. No ranked view. No way to know who needed attention without checking each client manually.
            </p>
          </div>
        </div>
      </section>

      {/* ── 03 CURRENT STATE ────────────────────────── */}
      <section className="mx-sec" id="current-state">
        <div className="mx-container">
          <p className="mx-sec-label">03 · Current State</p>
          <h2 className="mx-sec-title">One client. Six tabs. No cross-portfolio view.</h2>

          <div className="mx-prose">
            <p>
              The existing tool showed one client at a time across six separate tabs.
              To check rate exposure across all 200 clients: open Tab 3 (Risk Metrics),
              review, close, open the next client. Repeat 199 times. That&apos;s the 40-minute baseline. Most advisors had given up and exported to Excel instead.
            </p>
          </div>

          <div className="mx-before-frame">
            <div className="mx-before-bar">
              <span className="mx-before-badge">BEFORE · Meridian Advisor Portal 2.3 · composite mockup of current-state workflow</span>
            </div>
            <div className="mx-before-layout">
              {/* Sidebar */}
              <div className="mx-before-sidebar">
                <div className="mx-before-logo">MERIDIAN</div>
                {['Dashboard', 'Clients', 'Reports', 'Admin'].map((item, i) => (
                  <div key={item} className={`mx-before-nav-item${i === 1 ? ' mx-before-nav-active' : ''}`}>{item}</div>
                ))}
              </div>
              {/* Main */}
              <div className="mx-before-main">
                <div className="mx-before-tabs">
                  {['Overview', 'Portfolio', 'Risk Metrics', 'Holdings Detail', 'Compliance', 'Trade History', 'Notes'].map((tab, i) => (
                    <div key={tab} className={`mx-before-tab${i === 2 ? ' mx-before-tab-active' : ''}`}>{tab}</div>
                  ))}
                </div>
                <div className="mx-before-client-nav">
                  <span className="mx-before-arrow">◀ Previous</span>
                  <span className="mx-before-client-pos">
                    Client 43 of 200
                    <span className="mx-before-warning"> ⚠ 1 compliance flag pending</span>
                  </span>
                  <span className="mx-before-arrow">Next ▶</span>
                </div>
                <div className="mx-before-section-title">RISK METRICS · WILLIAM MORRISON</div>
                <div className="mx-before-metrics">
                  <div className="mx-before-metric">
                    <span className="mx-before-metric-k">Interest Rate Sensitivity</span>
                    <span className="mx-before-metric-v mx-before-high">HIGH · 0.84</span>
                  </div>
                  <div className="mx-before-metric">
                    <span className="mx-before-metric-k">Credit Rating (wtd avg)</span>
                    <span className="mx-before-metric-v mx-before-watch">BBB– · WATCH</span>
                  </div>
                  <div className="mx-before-metric">
                    <span className="mx-before-metric-k">HY Allocation</span>
                    <span className="mx-before-metric-v mx-before-over">23.4% · OVER LIMIT</span>
                  </div>
                  <div className="mx-before-metric">
                    <span className="mx-before-metric-k">Largest Single Position</span>
                    <span className="mx-before-metric-v mx-before-over">MSFT 18.1% · OVER LIMIT</span>
                  </div>
                </div>
                <div className="mx-before-repeat-note">
                  To identify all over-exposed clients: repeat this for clients 1–200, one at a time. ≈ 40 minutes.
                </div>
              </div>
            </div>
          </div>

          <ul className="mx-bullets" style={{ marginTop: 36 }}>
            {[
              'Every client loaded the same way. The tool had no concept of priority or ranking.',
              'Risk data sat in different tabs per client. No side-by-side comparison across the book.',
              'To find all over-exposed clients on rate risk: open 200 records, check Tab 3 on each, make notes.',
              'Most advisors had stopped using it for this. They exported to Excel every morning and built their own filters.',
            ].map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      {/* ── 04 APPROACH ─────────────────────────────── */}
      <section className="mx-sec mx-sec-alt" id="approach">
        <div className="mx-container">
          <p className="mx-sec-label">04 · Approach</p>
          <h2 className="mx-sec-title">One table. Three risk factors. Sorted by who needs attention.</h2>

          {/* risk dimension illustration */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
            {[
              {
                label: 'Rate Exposure',
                color: '#2f6bd6',
                icon: '≈',
                desc: 'Portfolio duration vs. benchmark. Clients with long-duration fixed income in a rising-rate environment surface first.',
              },
              {
                label: 'Credit Quality',
                color: '#fbbf24',
                icon: '◈',
                desc: 'Weighted average credit rating across all positions. Below-investment-grade exposure flags immediately.',
              },
              {
                label: 'Concentration',
                color: '#ef4444',
                icon: '▲',
                desc: 'Single-name or sector weight above threshold. High concentration is often invisible until it isn\'t.',
              },
            ].map(({ label, color, icon, desc }) => (
              <div key={label} style={{
                border: '1px solid var(--border)',
                borderRadius: 14,
                padding: '22px 20px',
                borderTop: `3px solid ${color}`,
              }}>
                <div style={{ fontSize: 22, color, marginBottom: 10, lineHeight: 1 }}>{icon}</div>
                <div style={{ fontSize: 'var(--type-sm)', fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>{label}</div>
                <div style={{ fontSize: 'var(--type-sm)', color: 'var(--muted)', lineHeight: 1.6 }}>{desc}</div>
              </div>
            ))}
          </div>

          {/* solution screen */}
          <p style={{ fontSize: 'var(--type-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--dim)', marginTop: 48, marginBottom: 4 }}>
            After: the designed solution
          </p>
          <p style={{ fontSize: 'var(--type-sm)', color: 'var(--muted)', marginBottom: 0 }}>
            Click any row to open the drill-down panel. The highest-risk client is always first.
          </p>
          <RiskConsoleScreen />

          {/* iteration comparison */}
          <p style={{ fontSize: 'var(--type-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--dim)', marginTop: 48, marginBottom: 4 }}>
            Design iteration
          </p>
          <p style={{ fontSize: 'var(--type-sm)', color: 'var(--muted)', marginBottom: 0 }}>
            V1 tried to show everything. V2 showed only what an advisor needs to act.
          </p>
          <IterationComparison />
        </div>
      </section>

      {/* ── 05 DECISIONS ────────────────────────────── */}
      <section className="mx-sec" id="decisions">
        <div className="mx-container">
          <p className="mx-sec-label">05 · Design Decisions</p>
          <h2 className="mx-sec-title">Three calls that shaped the whole thing.</h2>

          <div className="mx-decisions-list">
            {[
              {
                num: '01',
                title: 'A table, not a dashboard',
                what:  'The primary view is a sortable table, not a collection of cards, not a grid of charts, not a dashboard with tiles.',
                why:   'Advisors already work in tabular contexts. Spreadsheets, CRMs, report exports. A familiar scan pattern reduces training time and cognitive load. A dashboard requires learning a new spatial grammar; a table requires recognizing a pattern you already know.',
                diff:  "I'd want to test with advisors who work primarily on tablets or smaller displays. The table starts to get compressed below certain viewport widths and I haven't solved the mobile view.",
              },
              {
                num: '02',
                title: 'Three risk dimensions, not more',
                what:  'Rate exposure, credit quality, and concentration. Those three. Nothing else in the primary view.',
                why:   'These cover the three things that keep advisors up at night in private wealth: duration risk when rates move, credit blowups, and concentration that looks fine until it doesn\'t. Adding more dimensions creates scan overhead without adding decision value.',
                diff:  "I'd want to talk to advisors about what regularly surprises them. Liquidity exposure, currency risk, ESG constraints. Any of those might deserve a slot. I don't know without asking.",
              },
              {
                num: '03',
                title: 'Generated data, not mockups',
                what:  '200 clients with realistic variance across all three risk factors. The prototype runs on real computed data.',
                why:   'Static mockups let you cheat the UX. If the sort and filter work on a list where someone chose which 8 clients to show, you learn nothing. 200 clients with realistic spread means the table actually needs to sort correctly, the scores have to make sense, and the drill-down has to render sensibly even for the boring cases in the middle of the distribution.',
                diff:  "The data right now is uniformly well-formed. Real advisor books aren't. That gap is where the next version of this prototype needs to go.",
              },
            ].map(({ num, title, what, why, diff }) => (
              <div key={num} className="mx-decision">
                <div className="mx-decision-num">{num}</div>
                <div className="mx-decision-body">
                  <h3>{title}</h3>
                  {[
                    { label: 'What I did',              text: what },
                    { label: 'Why',                     text: why  },
                    { label: "What I'd do differently", text: diff },
                  ].map(({ label, text }) => (
                    <div key={label} className="mx-dblock">
                      <span className="mx-dblock-label">{label}</span>
                      <p>{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 06 PROTOTYPE ────────────────────────────── */}
      <section className="mx-sec mx-sec-alt" id="prototype">
        <div className="mx-container">
          <p className="mx-sec-label">06 · Live Prototype</p>
          <h2 className="mx-sec-title">The full risk console. 200 clients. Fully interactive.</h2>

          <div className="mx-prose">
            <p>
              Pick a risk factor: Rate, Credit, or Concentration. Sort by any column. Filter to over-exposed clients only.
              Click any row to open the drill-down panel with the full position breakdown.
              The data is generated; the interactions are real.
            </p>
          </div>

          <div className="mx-proto-embed" style={{ marginTop: 32 }}>
            <RiskExplorer />
          </div>
          <p className="mx-proto-caption" style={{ marginTop: 12, textAlign: 'left' }}>
            Built in React · 200 generated clients · sort, filter, and drill-down all work
          </p>
        </div>
      </section>

      {/* ── 07 EDGE CASES ───────────────────────────── */}
      <section className="mx-sec mx-sec-alt" id="edge-cases">
        <div className="mx-container">
          <p className="mx-sec-label">07 · Edge Cases</p>
          <h2 className="mx-sec-title">Four scenarios the prototype had to handle.</h2>

          <div className="mx-prose">
            <p>
              The prototype uses clean generated data, but real advisor books don&apos;t look like that. These are the four scenarios I thought through explicitly — each one breaks the default UI assumptions.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginTop: 28 }}>
            {[
              {
              tag: 'At-threshold client',
              tagColor: '#f59e0b',
              scenario: 'A client sits at exactly 15% concentration, right on the limit, not over it.',
              problem: 'The default sort puts this client mid-table. But an advisor who just raised the limit last quarter needs to know this client is one trade away from a flag.',
              decision: 'Show a "near limit" indicator distinct from "over limit." The row color stays neutral; a thin amber border signals proximity without triggering alarm.',
              screen: (
                <div style={{ background: 'var(--base)', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', marginTop: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--dim)', padding: '8px 12px', borderBottom: '1px solid var(--border)' }}>UI · Concentration column</div>
                  <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {[
                      { name: 'R. Alvarez', val: '23.4%', badge: 'OVER LIMIT', bg: '#fef2f2', color: '#ef4444', border: '#fca5a5' },
                      { name: 'W. Morrison', val: '15.0%', badge: 'NEAR LIMIT', bg: '#fffbeb', color: '#d97706', border: '#fcd34d' },
                      { name: 'C. Okafor',  val: '9.1%',  badge: null, bg: 'transparent', color: 'var(--muted)', border: 'var(--border)' },
                    ].map(({ name, val, badge, bg, color, border }) => (
                      <div key={name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 10px', borderRadius: 6, background: bg, border: `1px solid ${border}` }}>
                        <span style={{ fontSize: 11, color: 'var(--text)', fontWeight: 500 }}>{name}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color }}>{val}</span>
                          {badge && <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.06em', color, padding: '2px 6px', background: 'white', borderRadius: 4, border: `1px solid ${border}` }}>{badge}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ),
            },
            {
              tag: 'Missing data',
              tagColor: '#6366f1',
              scenario: 'A client has no credit rating data. Bond positions exist but ratings are unresolved.',
              problem: 'The composite score can\'t be computed. Treating a null as zero makes this client look safe. Hiding them from the table makes them invisible.',
              decision: 'Surface the client with a "Data incomplete" badge and a dash in the credit column. They stay in the sort, ranked conservatively, until the data resolves.',
              screen: (
                <div style={{ background: 'var(--base)', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', marginTop: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--dim)', padding: '8px 12px', borderBottom: '1px solid var(--border)' }}>UI · Credit quality column</div>
                  <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {[
                      { name: 'T. Lindqvist', credit: 'BB–', status: null },
                      { name: 'S. Osei', credit: '--', status: 'DATA INCOMPLETE' },
                      { name: 'P. Nakamura', credit: 'A+', status: null },
                    ].map(({ name, credit, status }) => (
                      <div key={name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 10px', borderRadius: 6, background: status ? '#f5f3ff' : 'transparent', border: `1px solid ${status ? '#c4b5fd' : 'var(--border)'}` }}>
                        <span style={{ fontSize: 11, color: 'var(--text)', fontWeight: 500 }}>{name}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 11, fontWeight: 700, color: status ? '#7c3aed' : 'var(--muted)' }}>{credit}</span>
                          {status && <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.06em', color: '#7c3aed', padding: '2px 6px', background: 'white', borderRadius: 4, border: '1px solid #c4b5fd' }}>{status}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ),
            },
            {
              tag: 'Zero risk in one dimension',
              tagColor: '#10b981',
              scenario: 'A client holds only short-duration treasuries. Rate exposure is effectively zero.',
              problem: 'If rate exposure is 0.00, a bar chart or score card looks broken. "0" reads as missing. "Very low" is ambiguous.',
              decision: 'Show a filled bar at minimum width with a "None" label. Zero is a valid, meaningful state and the UI needs to say so explicitly.',
              screen: (
                <div style={{ background: 'var(--base)', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', marginTop: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--dim)', padding: '8px 12px', borderBottom: '1px solid var(--border)' }}>UI · Rate exposure bar</div>
                  <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { name: 'R. Alvarez', pct: 84, label: '0.84', color: '#ef4444' },
                      { name: 'C. Park',    pct: 41, label: '0.41', color: '#f59e0b' },
                      { name: 'M. Johansson', pct: 2, label: 'None', color: '#10b981', isZero: true },
                    ].map(({ name, pct, label, color, isZero }) => (
                      <div key={name}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <span style={{ fontSize: 11, color: 'var(--text)', fontWeight: 500 }}>{name}</span>
                          <span style={{ fontSize: 11, fontWeight: 700, color: isZero ? '#10b981' : color }}>{label}</span>
                        </div>
                        <div style={{ height: 6, background: 'var(--surface)', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${pct}%`, minWidth: isZero ? 6 : 0, background: color, borderRadius: 3 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ),
            },
            {
              tag: 'Empty state (all filtered out)',
              tagColor: '#2f6bd6',
              scenario: 'An advisor sets the risk threshold filter high enough that no clients meet it.',
              problem: 'A blank table with no explanation is alarming. Did something break? Is the data still loading?',
              decision: 'Show an explicit empty state: "No clients above this threshold" with the current filter value visible. The message is the outcome. A clean book is good news, not an error.',
              screen: (
                <div style={{ background: 'var(--base)', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', marginTop: 14 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--dim)', padding: '8px 12px', borderBottom: '1px solid var(--border)' }}>UI · Empty state</div>
                  <div style={{ padding: '24px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, textAlign: 'center' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>✓</div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>No clients above this threshold</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>Filter: composite risk &gt; 0.80 · 0 of 200 clients match</div>
                    <div style={{ fontSize: 10, color: '#2f6bd6', marginTop: 4 }}>Lower the threshold to see more clients</div>
                  </div>
                </div>
              ),
            },
          ].map(({ tag, tagColor, scenario, problem, decision, screen }) => (
              <div key={tag} style={{
                border: '1px solid var(--border)',
                borderRadius: 14,
                padding: '22px 24px',
                borderTop: `3px solid ${tagColor}`,
              }}>
                <div style={{
                  display: 'inline-block',
                  fontSize: 'var(--type-xs)',
                  fontWeight: 700,
                  letterSpacing: '.06em',
                  textTransform: 'uppercase',
                  color: tagColor,
                  marginBottom: 14,
                }}>{tag}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { label: 'Scenario', text: scenario },
                    { label: 'The problem', text: problem },
                    { label: 'What I did', text: decision },
                  ].map(({ label, text }) => (
                    <div key={label}>
                      <div style={{ fontSize: 'var(--type-xs)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--dim)', marginBottom: 3 }}>{label}</div>
                      <p style={{ fontSize: 'var(--type-sm)', color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>{text}</p>
                    </div>
                  ))}
                </div>
                {screen}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 08 REFLECTION ───────────────────────────── */}
      <section className="mx-sec" id="reflection">
        <div className="mx-container">
          <p className="mx-sec-label">08 · Reflection</p>
          <h2 className="mx-sec-title">The hardest call was what not to show.</h2>

          <div className="mx-prose">
            <p>
              The first version had a lot more on screen: a risk breakdown chart per client in the table row, a heatmap view, a timeline showing how each client&apos;s composite score had changed over the quarter. It looked thorough. It made the right decisions invisible.
            </p>
            <p>
              The table got stripped back until the most at-risk client was unmistakably at the top and everything else was secondary. Information density in risk tooling is a design trap: <strong>more data feels safer, but it delays the moment the advisor knows who to call.</strong> The entire point is to reduce that delay.
            </p>
          </div>

          <div className="mx-outcomes">
            {[
              {
                num: '01',
                metric: 'What this is and isn\'t',
                desc: 'Meridian is a design exercise, not a shipped product. The 40 min → 30 sec figure is a design target based on task analysis, not measured data from a deployed system. If this were going to production, I\'d want to validate that claim against actual advisor behavior.',
              },
              {
                num: '02',
                metric: 'What I\'d do next',
                desc: 'The prototype is missing two things: a notification layer (tell the advisor when a client crosses a threshold without them having to come looking) and a comparison view (how does this client\'s risk profile compare to similar clients in the book). Both are obvious next steps.',
              },
            ].map(({ num, metric, desc }) => (
              <div key={num} className="mx-outcome-item">
                <div className="mx-outcome-num">{num}</div>
                <div>
                  <p className="mx-outcome-metric">{metric}</p>
                  <p className="mx-outcome-desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <div className="cs-nav-wrap">
        <div className="cs-next-bar">
          <a href="/#work" onClick={() => sessionStorage.setItem('skipIntro', '1')}>← Back to work</a>
          <a href="/projects/fireside" onClick={() => sessionStorage.setItem('skipIntro', '1')}>Next project → A Wildfire Exhibit Anyone Could Use</a>
        </div>
      </div>


    </div>
  )
}
