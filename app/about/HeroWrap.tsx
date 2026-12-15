'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'

const S = 240
const MARGIN = 22
const MIN_SLOT = 90
const PARA_GAP = 20
const MAX_TOP = 340
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

type Metrics = { fs: number; lh: number; font: string }
type Line = { x: number; y: number; text: string }

function layout(paras: string[], W: number, m: Metrics, cx: number, cy: number, ctx: CanvasRenderingContext2D) {
  ctx.font = m.font
  const cache = new Map<string, number>()
  const wd = (w: string) => {
    let v = cache.get(w)
    if (v === undefined) { v = ctx.measureText(w).width; cache.set(w, v) }
    return v
  }
  const sp = ctx.measureText(' ').width
  const R = S / 2 + MARGIN
  const lines: Line[] = []
  let y = 0

  paras.forEach((p, pi) => {
    const words = p.split(/\s+/).filter(Boolean)
    let i = 0
    while (i < words.length) {
      const top = y
      const bot = y + m.lh
      const dy = cy >= top && cy <= bot ? 0 : Math.min(Math.abs(cy - top), Math.abs(cy - bot))
      const circle = dy < R
      let slots: [number, number][] = [[0, W]]
      if (circle) {
        const dx = Math.sqrt(R * R - dy * dy)
        const l = cx - dx
        const r = cx + dx
        slots = []
        if (l >= MIN_SLOT) slots.push([0, l])
        if (W - r >= MIN_SLOT) slots.push([r, W])
      }
      for (const [a, b] of slots) {
        let used = 0
        let text = ''
        while (i < words.length) {
          const w = wd(words[i])
          const add = (text ? sp : 0) + w
          if (text && used + add > b - a) break
          if (!text && w > b - a && circle) break
          text += (text ? ' ' : '') + words[i]
          used += add
          i++
        }
        if (text) lines.push({ x: a, y: top, text })
      }
      y += m.lh
    }
    if (pi < paras.length - 1) y += PARA_GAP
  })
  return { lines, height: y }
}

export default function HeroWrap({ paragraphs, src, alt, color }: { paragraphs: string[]; src: string; alt: string; color: string }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const refP = useRef<HTMLParagraphElement>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)
  const dragRef = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const [wide, setWide] = useState(false)
  const [W, setW] = useState(0)
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [pos, setPos] = useState({ left: Infinity, top: 0 })
  const [moved, setMoved] = useState(false)
  const [fontTick, setFontTick] = useState(0)

  useIsoLayoutEffect(() => {
    const mq = window.matchMedia('(min-width: 820px)')
    const on = () => setWide(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => { document.fonts?.ready.then(() => setFontTick(t => t + 1)) }, [])

  useIsoLayoutEffect(() => {
    if (!wide || !refP.current) return
    const cs = getComputedStyle(refP.current)
    const fs = parseFloat(cs.fontSize)
    setMetrics({ fs, lh: fs * 1.7, font: `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}` })
  }, [wide, fontTick])

  useIsoLayoutEffect(() => {
    const box = boxRef.current
    if (!wide || !box) return
    const ro = new ResizeObserver(() => setW(box.clientWidth))
    setW(box.clientWidth)
    ro.observe(box)
    return () => ro.disconnect()
  }, [wide])

  const left = Math.min(Math.max(pos.left, 0), Math.max(W - S, 0))
  const top = pos.top

  const result = useMemo(() => {
    if (!wide || !metrics || !W) return null
    if (!ctxRef.current) ctxRef.current = document.createElement('canvas').getContext('2d')
    if (!ctxRef.current) return null
    return layout(paragraphs, W, metrics, left + S / 2, top + S / 2, ctxRef.current)
  }, [wide, metrics, W, left, top, paragraphs])

  const move = (dl: number, dt: number, base: { left: number; top: number }) =>
    setPos({ left: Math.min(Math.max(base.left + dl, 0), Math.max(W - S, 0)), top: Math.min(Math.max(base.top + dt, 0), MAX_TOP) })

  const photo = (style: React.CSSProperties, interactive: boolean) => (
    <div
      className="about-orbit"
      data-moved={moved ? '1' : undefined}
      style={style}
      {...(interactive ? {
        tabIndex: 0,
        'aria-label': 'Photo of Sanjana. Drag it, or use the arrow keys, to move it around the text.',
        onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          dragRef.current = { x: e.clientX, y: e.clientY, left, top }
          setMoved(true)
        },
        onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
          const d = dragRef.current
          if (d) move(e.clientX - d.x, e.clientY - d.y, d)
        },
        onPointerUp: () => { dragRef.current = null },
        onPointerCancel: () => { dragRef.current = null },
        onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
          const k: Record<string, [number, number]> = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }
          if (!k[e.key]) return
          e.preventDefault()
          setMoved(true)
          move(k[e.key][0], k[e.key][1], { left, top })
        },
      } : {})}
    >
      {interactive && <span className="about-orbit-hint" aria-hidden="true">drag me</span>}
      <span style={{ position: 'absolute', top: 6, left: -6, fontSize: 24, color: '#D4A843', lineHeight: 1, zIndex: 2, pointerEvents: 'none' }}>★</span>
      <span style={{ position: 'absolute', top: 40, right: -4, fontSize: 16, color: '#D4A843', lineHeight: 1, zIndex: 2, pointerEvents: 'none' }}>★</span>
      <span style={{ position: 'absolute', bottom: 22, left: 4, fontSize: 13, color: '#D4A843', lineHeight: 1, zIndex: 2, pointerEvents: 'none' }}>★</span>
      <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', background: '#E8F3F9', boxShadow: '0 20px 60px -16px rgba(0,0,0,0.14)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }} />
      </div>
    </div>
  )

  const pStyle: React.CSSProperties = { fontSize: 'clamp(16px, 1.3vw, 18px)', color, lineHeight: 1.7, margin: '0 0 20px', fontWeight: 500 }

  if (!wide) {
    return (
      <div>
        {photo({ margin: '0 auto 28px', width: 200, height: 200 }, false)}
        {paragraphs.map((t, i) => (
          <p key={i} ref={i === 0 ? refP : undefined} style={{ ...pStyle, margin: i === paragraphs.length - 1 ? '0 0 44px' : pStyle.margin }}>{t}</p>
        ))}
      </div>
    )
  }

  const height = Math.max(result?.height ?? 0, top + S)
  return (
    <div ref={boxRef} style={{ position: 'relative', height, marginBottom: 40 }}>
      <div style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}>
        {paragraphs.map((t, i) => <p key={i} ref={i === 0 ? refP : undefined} style={pStyle}>{t}</p>)}
      </div>
      <div aria-hidden="true">
        {result?.lines.map((l, i) => (
          <span key={i} style={{ position: 'absolute', left: l.x, top: l.y, whiteSpace: 'pre', fontSize: metrics!.fs, lineHeight: `${metrics!.lh}px`, fontWeight: 500, color }}>{l.text}</span>
        ))}
      </div>
      {photo({ position: 'absolute', left, top, width: S, height: S }, true)}
    </div>
  )
}
