'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import TyperHero from '@/components/TyperHero'
import ResumeModal from '@/components/ResumeModal'
import { Clock01Icon, RocketIcon, Award01Icon } from 'hugeicons-react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Linkedin01FreeIcons, Menu01FreeIcons, Cancel01FreeIcons } from '@hugeicons/core-free-icons'
import './home-v2.css'

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [marqueePaused, setMarqueePaused] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [hlIdx, setHlIdx] = useState(0)
  const [hlVisible, setHlVisible] = useState(true)
  const highlights = [
    { tag: 'FlairX · Shipped', text: '4× faster résumé batching · 130 hires placed', href: '/projects/flairx' },
    { tag: 'Trinner · Launched', text: 'Built a product zero to one — shipped with a co-founder', href: '/projects/trinner' },
    { tag: 'Meridian · Fintech', text: 'Portfolio risk surfaced in 30 sec · was 40 min', href: '/projects/meridian' },
    { tag: 'Lovable Hackathon', text: 'Finalist — shipped a full AI product in 48h' },
  ]
  const previewRef = useRef<HTMLDivElement>(null)

  // Small "view" cue (eye) that follows the cursor while hovering a work row.
  const placePreview = (x: number, y: number) => {
    const box = previewRef.current
    if (!box) return
    box.style.left = x + 'px'
    box.style.top = y + 'px'
  }
  const showPreview = (e: React.MouseEvent) => {
    const box = previewRef.current
    if (!box) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return
    placePreview(e.clientX, e.clientY)
    box.classList.add('on')
  }
  const movePreview = (e: React.MouseEvent) => {
    placePreview(e.clientX, e.clientY)
  }
  const hidePreview = () => {
    previewRef.current?.classList.remove('on')
  }
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      const id = setInterval(() => {
        setHlVisible(false)
        setTimeout(() => {
          setHlIdx(i => (i + 1) % 4)
          setHlVisible(true)
        }, 300)
      }, 3200)
      return () => clearInterval(id)
    }
  }, [])

  useEffect(() => {
    const host = document.body
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Respect reduced motion: start the skill marquees paused (WCAG 2.3.3).
    if (reduceMotion) setMarqueePaused(true)


    /* ── skill marquee + highlight ── */
    type Item = { t: string; fun?: number; href?: string }
    const rowA: Item[] = [
      { t: 'UI Design' }, { t: 'Product Design' }, { t: '🧁 loves baking', fun: 1 }, { t: 'Prototyping' },
      { t: 'Wireframing' }, { t: 'Figma' }, { t: '☕ makes a mean coffee', fun: 1 }, { t: 'Framer' }, { t: 'Webflow' }, { t: 'After Effects' },
    ]
    const rowB: Item[] = [
      { t: 'User Experience' }, { t: 'Research' }, { t: '🥾 weekend hiker', fun: 1 }, { t: 'Interaction Design' },
      { t: 'Design Systems' }, { t: '🎙️ recently on a podcast', fun: 1, href: 'https://open.spotify.com/episode/7I5EGVw51a9Y68yW5Aqv7z' }, { t: 'Journey Mapping' },
      { t: 'AI-assisted design' }, { t: '🎨 paints rocks', fun: 1 }, { t: 'Creative thinking' }, { t: 'Problem solving' },
    ]
    const fill = (el: HTMLElement | null, arr: Item[]) => {
      if (!el) return
      el.innerHTML = (arr.map(o => o.href
        ? `<a class="tag${o.fun ? ' fun' : ''} link" data-skill="${o.t}" href="${o.href}" target="_blank" rel="noopener noreferrer">${o.t}</a>`
        : `<span class="tag${o.fun ? ' fun' : ''}" data-skill="${o.t}">${o.t}</span>`).join('')).repeat(2)
    }
    const rowAEl = document.getElementById('rowA')
    const rowBEl = document.getElementById('rowB')
    fill(rowAEl, rowA); fill(rowBEl, rowB)
    const order = [...rowA, ...rowB].filter(o => !o.fun).map(o => o.t)
    let hi = 0
    const intervalId = window.setInterval(() => {
      document.querySelectorAll('.home-v2 .tag.on').forEach(t => t.classList.remove('on'))
      const skill = order[hi % order.length]; hi++
      document.querySelectorAll(`.home-v2 .tag[data-skill="${skill}"]`).forEach(t => t.classList.add('on'))
    }, 650)


    /* ── fortune cookies (event delegation) ── */
    const fortunes = [
      "The thing you're overthinking is already good enough to ship.",
      "Someone will hire you for exactly the way your brain works.",
      "The messy middle is your home turf. Stay a beat longer.",
      "A small honest detail you shipped today will outlive the project.",
      "The right opportunity is closer than your doubt admits.",
    ]
    const cookiesEl = document.querySelector('.home-v2 .cookies') as HTMLElement | null
    const slip = document.getElementById('slip')
    const slipMsg = document.getElementById('slipMsg')
    const refill = document.getElementById('refill')
    const totalCookies = cookiesEl ? cookiesEl.querySelectorAll('.ck').length : 0
    let usedCount = 0
    const onCookieClick = (e: Event) => {
      const ck = (e.target as HTMLElement).closest('.ck') as HTMLElement | null
      if (!ck || !cookiesEl?.contains(ck) || !slip || !slipMsg || !refill) return
      slipMsg.textContent = fortunes[Number(ck.dataset.i)] || fortunes[0]
      slip.hidden = false
      slip.classList.remove('in'); void (slip as HTMLElement).offsetWidth; slip.classList.add('in')
      if (!ck.classList.contains('used')) { ck.classList.add('used'); usedCount++ }
      if (usedCount >= totalCookies) refill.hidden = false
    }
    const onRefill = (e: Event) => {
      e.stopPropagation()
      cookiesEl?.querySelectorAll('.ck').forEach(c => c.classList.remove('used'))
      usedCount = 0
      if (refill) refill.hidden = true
      if (slip) slip.hidden = true
    }
    cookiesEl?.addEventListener('click', onCookieClick)
    refill?.addEventListener('click', onRefill)

    /* ── entrance animation via cube-motion (pills only) ── */
    import('cube-motion').then(({ rise }) => {
      rise('.home-v2 .prev', { targets: 'children', stagger: 60 })
    })

    /* ── scroll reveal (synchronous IO — StrictMode-safe) ── */
    const revealIOs: IntersectionObserver[] = []
    const revealedEls: HTMLElement[] = []

    const hide = (el: HTMLElement) => {
      el.style.opacity = '0'
      el.style.translate = '0 12px'
      revealedEls.push(el)
    }
    const show = (el: HTMLElement, delay = 0) => {
      const go = () => {
        el.style.transition = 'opacity 640ms cubic-bezier(0.2,0,0,1), translate 640ms cubic-bezier(0.2,0,0,1)'
        requestAnimationFrame(() => { el.style.opacity = ''; el.style.translate = '' })
      }
      delay ? setTimeout(go, delay) : go()
    }

    // Single elements
    const singles = Array.from(document.querySelectorAll('[data-reveal]')) as HTMLElement[]
    singles.forEach(hide)
    const io1 = new IntersectionObserver(entries => {
      entries.forEach(e => { if (!e.isIntersecting) return; show(e.target as HTMLElement); io1.unobserve(e.target) })
    }, { rootMargin: '0px 0px -10% 0px' })
    singles.forEach(el => io1.observe(el))
    revealIOs.push(io1)

    // Work table rows (staggered)
    const wt = document.getElementById('work-table')
    if (wt) {
      const kids = Array.from(wt.children) as HTMLElement[]
      kids.forEach(hide)
      const io2 = new IntersectionObserver(entries => {
        entries.forEach(e => { if (!e.isIntersecting) return; kids.forEach((el, i) => show(el, i * 70)); io2.disconnect() })
      }, { rootMargin: '0px 0px -10% 0px' })
      io2.observe(wt)
      revealIOs.push(io2)
    }

    return () => {
      window.clearInterval(intervalId)
      revealIOs.forEach(io => io.disconnect())
      revealedEls.forEach(el => { el.style.opacity = ''; el.style.translate = ''; el.style.transition = '' })
      cookiesEl?.removeEventListener('click', onCookieClick)
      refill?.removeEventListener('click', onRefill)
      if (rowAEl) rowAEl.innerHTML = ''
      if (rowBEl) rowBEl.innerHTML = ''
    }
  }, [])

  return (
    <div className="home-v2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img id="sky" src="/sky.png" alt="" />
      <div className="sky-tint" />

      {/* ══ HERO ══ */}
      <div className="hero-screen">
        <nav>
          <div className="nav-left">
            <span className="brand">Sanjana Gangishetty</span>
            <Link href="/recruiters" className="status status-link"><span className="dot" /> Currently looking for a role</Link>
          </div>
          <div className="nav-right">
            <div className={`navlinks${menuOpen ? ' open' : ''}`}>
              <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            </div>
            <a href="https://www.linkedin.com/in/sanjana-gangishetty" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ display: 'flex', alignItems: 'center', color: '#002448', opacity: 0.7, transition: 'opacity 0.15s', flexShrink: 0 }} onMouseEnter={e => (e.currentTarget.style.opacity='1')} onMouseLeave={e => (e.currentTarget.style.opacity='0.7')}>
              <HugeiconsIcon icon={Linkedin01FreeIcons} size={22} color="currentColor" strokeWidth={1.5} />
            </a>
            <button className="nav-resume" onClick={() => setResumeOpen(true)}>Résumé ↗</button>
            <button className="nav-toggle" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>
              <HugeiconsIcon icon={menuOpen ? Cancel01FreeIcons : Menu01FreeIcons} size={20} color="currentColor" strokeWidth={1.5} />
            </button>
          </div>
        </nav>

        <div className="hero">
          <div className="mid">
            <p className="hello">Hello
              <span className="avatar-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="avatar" src="/images/sanjana-new.jpeg" alt="Sanjana"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/sanjana.jpg' }} />
              </span>
              I&apos;m Sanjana</p>
            <span className="pill">Product Designer · designs &amp; ships</span>
            <TyperHero />
            <p className="sub">The messier the problem, the more I like it.</p>
            <div className="hero-highlights">
              <span className="hero-hl-label">Highlights</span>
              {highlights[hlIdx].href ? (
                <Link href={highlights[hlIdx].href!} className={`hero-hl-track hero-hl-link${hlVisible ? ' hl-in' : ' hl-out'}`}>
                  <span className="hero-hl-tag">{highlights[hlIdx].tag}</span>
                  <span className="hero-hl-text">{highlights[hlIdx].text}</span>
                </Link>
              ) : (
                <div className={`hero-hl-track${hlVisible ? ' hl-in' : ' hl-out'}`}>
                  <span className="hero-hl-tag">{highlights[hlIdx].tag}</span>
                  <span className="hero-hl-text">{highlights[hlIdx].text}</span>
                </div>
              )}
            </div>
            <div className="divider" />
            <div className="prev">
              <span className="lbl">Previously in</span>
              <span className="p">Fintech</span><span className="p">AI</span><span className="p">SaaS</span>
            </div>
          </div>
        </div>

      </div>

      {/* ══ SEAM ══ */}
      <div className="seam" />

      {/* ══ WORK ══ */}
      <section className="work" id="work">
        <div className="wrap">
          <p className="eyebrow" data-reveal>Selected work</p>

          <div className="cards-grid">

            {/* FlairX */}
            <Link className="pc" href="/projects/flairx">
              <div className="pc-img pc-img-fx">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/flairx/Screenshot%202025-12-08%20at%2011.07.15%20AM%201.jpg" alt="FlairX upload flow: Upload your Talent Pool screen" loading="lazy" style={{width:'100%',height:'100%',objectFit:'contain',objectPosition:'center',borderRadius:'inherit'}} />
              </div>
              <div className="pc-body">
                <div className="pc-details-inner">
                  <div className="pc-eye pc-eye-fx">Product Design · FlairX AI</div>
                  <div className="pc-title">Redesigning the Recruiter Workflow</div>
                  <div className="pc-desc">AI-powered résumé screening that cuts processing time and removes guesswork from the shortlist.</div>
                  <div className="pc-bullets">
                    <div className="pc-bullet"><span className="pc-bullet-icon pc-check-fx">✓</span>Résumé batch: 2 hrs → 30 min per cycle</div>
                    <div className="pc-bullet"><span className="pc-bullet-icon pc-check-fx">✓</span>130 hires sourced through the new flow in 6 months</div>
                  </div>
                  <div className="pc-tags"><span className="pc-tag">B2B</span><span className="pc-tag">SaaS</span><span className="pc-tag">AI Workflows</span></div>
                </div>
                <div className="pc-cta">View case study →</div>
              </div>
            </Link>

            {/* Trinner */}
            <Link className="pc" href="/projects/trinner">
              <div className="pc-img pc-img-tr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/projects/trinner/trinner-thumb.png" alt="Trinner group road trip planner screens" loading="lazy" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center',borderRadius:'inherit'}} />
              </div>
              <div className="pc-body">
                <div className="pc-details-inner">
                  <div className="pc-eye pc-eye-tr">Product Design · Trinner · 2026</div>
                  <div className="pc-title">Planning group road trips without losing the plan</div>
                  <div className="pc-desc">A group road-trip planner for the US, designed from the first survey to the live product.</div>
                  <div className="pc-bullets">
                    <div className="pc-bullet"><span className="pc-bullet-icon pc-check-tr">✓</span>Designed end to end, now live as a website and an app</div>
                    <div className="pc-bullet"><span className="pc-bullet-icon pc-check-tr">✓</span>Survey-driven to 38 screens; 94% of participants planned trips in group chats</div>
                  </div>
                  <div className="pc-tags"><span className="pc-tag">Consumer</span><span className="pc-tag">Travel</span><span className="pc-tag">Zero to one</span></div>
                </div>
                <div className="pc-cta">View case study →</div>
              </div>
            </Link>

            {/* Meridian */}
            <Link className="pc" href="/projects/meridian">
              <div className="pc-img pc-img-md">
                <div className="md-wrap">
                  <div className="md-panel">
                    <div className="md-head">
                      <span className="md-th">Client</span>
                      <span className="md-th">Risk</span>
                      <span className="md-th">Exposure</span>
                    </div>
                    <div className="md-row"><span className="md-client">Hartwell, D.</span><span className="md-pill p-r">High</span><span className="md-val">68.4%</span></div>
                    <div className="md-row"><span className="md-client">Osei, K.</span><span className="md-pill p-a">Review</span><span className="md-val">51.2%</span></div>
                    <div className="md-row"><span className="md-client">Patel, R.</span><span className="md-pill p-g">Safe</span><span className="md-val">29.7%</span></div>
                  </div>
                  <div className="md-kpi-row">
                    <span className="md-kpi">40 min → 30 sec</span>
                    <span className="md-sub">to surface at-risk clients</span>
                  </div>
                </div>
              </div>
              <div className="pc-body">
                <div className="pc-details-inner">
                  <div className="pc-eye pc-eye-md">Simplified Management · Private Wealth</div>
                  <div className="pc-title">A Risk Console for Wealth Advisors</div>
                  <div className="pc-desc">Surfaces over-exposed clients in seconds, replacing a 40-minute manual spreadsheet review.</div>
                  <div className="pc-bullets">
                    <div className="pc-bullet"><span className="pc-bullet-icon pc-check-md">✓</span>40 min → 30 sec to identify at-risk clients</div>
                    <div className="pc-bullet"><span className="pc-bullet-icon pc-check-md">✓</span>200-client prototype: real sort, filter, and drill-down</div>
                  </div>
                  <div className="pc-tags"><span className="pc-tag">B2B</span><span className="pc-tag">Fintech</span><span className="pc-tag">AI</span></div>
                </div>
                <div className="pc-cta">View case study →</div>
              </div>
            </Link>

            {/* Fireside */}
            <Link className="pc" href="/projects/fireside">
              <div className="pc-img pc-img-fs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/projects/fireside/exhibit-in-use.png" alt="Fireside physical terrain table with neon topographic lighting and iPad" loading="lazy" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center',borderRadius:'inherit'}} />
              </div>
              <div className="pc-body">
                <div className="pc-details-inner">
                  <div className="pc-eye pc-eye-fs">Physical UX · CU Boulder · 2024</div>
                  <div className="pc-title">A Wildfire Exhibit Anyone Could Use</div>
                  <div className="pc-desc">Interaction design for a physical 3D terrain table, teaching fire behavior through touch, not text.</div>
                  <div className="pc-bullets">
                    <div className="pc-bullet"><span className="pc-bullet-icon pc-check-fs">✓</span>Deployed at 4 public science events</div>
                    <div className="pc-bullet"><span className="pc-bullet-icon pc-check-fs">✓</span>0 instructions needed; usable in under 10 seconds</div>
                  </div>
                  <div className="pc-tags"><span className="pc-tag">Physical UX</span></div>
                </div>
                <div className="pc-cta">View case study →</div>
              </div>
            </Link>



          </div>

        </div>
      </section>

      {/* ══ DAILY UI ══ */}

      {/* ══ ABOUT ══ */}
      <section className="about" id="about">
        <div className="wrap">
          <div className="a-bento">
            <div className="a-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sanjana-hero.png" alt="Sanjana Gangishetty" loading="lazy"
                onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/sanjana.jpg' }} />
            </div>
            <div className="a-story-card">
              <p className="eyebrow2">Nice to meet you</p>
              <h2>I&apos;m Sanjana, Product Designer</h2>
              <p className="a-story">Shipped AI tools, fintech products, e-commerce. I do my best work before the wireframe exists, in the messy middle where nobody&apos;s sure what they&apos;re solving yet. That&apos;s the part I care about most.</p>
              <div className="a-actions">
                <Link className="solid" href="/about">Full story →</Link>
                <button className="ghost" onClick={() => setResumeOpen(true)}>Résumé ↗</button>
              </div>
            </div>
            <div className="a-stats-card">
              <div className="a-stat-card">
                <div className="a-stat-num-row"><Clock01Icon size={18} className="a-stat-icon" /><span className="a-stat-num">3+</span></div>
                <span className="a-stat-lbl">Years of Experience</span>
              </div>
              <div className="a-stat-card">
                <div className="a-stat-num-row"><RocketIcon size={18} className="a-stat-icon" /><span className="a-stat-num">10+</span></div>
                <span className="a-stat-lbl">Projects Shipped</span>
              </div>
              <div className="a-stat-card">
                <div className="a-stat-num-row"><Award01Icon size={18} className="a-stat-icon" /><span className="a-stat-num">Finalist</span></div>
                <span className="a-stat-lbl">Lovable Hackathon · 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ reverse seam ══ */}
      <div className="seam-up" />

      {/* ══ CONTACT / FOOTER ══ */}
      <footer className="foot" id="contact">
        <div className="wrap">
          <div className="foot-left">
            <p className="eyebrow2">Let&apos;s connect</p>
            <div className="cta-row">
              <a className="btn btn-solid" href="mailto:gangishettysanjana084@gmail.com">Email me →</a>
              <a className="btn btn-ghost" href="https://www.linkedin.com/in/sanjana-gangishetty" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <button className="btn btn-ghost" onClick={() => setResumeOpen(true)}>Résumé ↗</button>
            </div>
            <p className="meta">Sanjana Gangishetty · Product Designer · open to work · 2026</p>
          </div>

          <div className="fortune">
            <div className="slip" id="slip" hidden>
              <div className="crack">
                <p className="strip"><span id="slipMsg" /></p>
              </div>
              <button className="again" id="refill" hidden>refill the plate ↻</button>
            </div>
            <div className="bowl">
              <div className="plate" />
              <div className="cookies">
                <button className="ck c-bl" data-i="0" aria-label="Fortune cookie 1 of 5">🥠</button>
                <button className="ck c-br" data-i="1" aria-label="Fortune cookie 2 of 5">🥠</button>
                <button className="ck c-fl" data-i="2" aria-label="Fortune cookie 3 of 5">🥠</button>
                <button className="ck c-fr" data-i="3" aria-label="Fortune cookie 4 of 5">🥠</button>
                <button className="ck c-top" data-i="4" aria-label="Fortune cookie 5 of 5">🥠</button>
              </div>
            </div>
            <p className="fhint">pick a cookie ✦</p>
          </div>
        </div>
      </footer>
      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
    </div>
  )
}
