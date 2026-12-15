'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import ResumeModal from '@/components/ResumeModal'
import HeroWrap from './HeroWrap'

const SANS = "'Cabinet Grotesk', 'Inter', sans-serif"
const EMAIL = 'sanjanagangishetty49@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/sanjana-gangishetty'
const RESUME = '/resume.pdf?v=0722'
const PAD_X = 'clamp(24px, 5vw, 40px)'

// Shared text colors — dark enough to actually read
const INK = '#0D0D0D'
const BODY = '#1A1A1A'
const MUTED = '#555'

const principles = [
  {
    title: 'The problem is rarely what it looks like on the brief',
    body: "Before anything gets designed, I spend time with the people who will actually use it. That research usually changes the question, and sometimes reveals the product that was hiding behind the original ask.",
  },
  {
    title: 'Design has to earn its place on both sides',
    body: "A solution that delights users but misses the business goal is just aesthetics. I look for the overlap, and that's where the real design work happens.",
  },
  {
    title: 'The best decisions happen in the room together',
    body: "I work closely with engineers, PMs, compliance, and stakeholders from the start. Getting people aligned early is usually the difference between a decision that ships and one that gets undone in review.",
  },
  {
    title: 'Real feedback changes what you thought you knew',
    body: "Prototypes reveal things that mockups never do. I test with real users before the team commits, so we learn when it is still easy to change something.",
  },
]

const experience = [
  { dates: 'Jan 2026 — Jun 2026', title: 'Product Designer', company: 'Northern Trust', caseHref: '/projects/meridian', peekKey: 'meridian' as const, bullets: ['Ran 8 stakeholder sessions to map how analysts toggled across three risk systems, then consolidated the view to cut portfolio review time from 40 min to 12', 'Designed progressive disclosure that surfaces risk categories by severity with drill-down, resolving competing constraints from Engineering, Compliance, and Operations in one view', 'Shipped in two sprints; operations teams began catching over-exposure problems they had missed for months'] },
  { dates: 'Apr 2025 — Dec 2025', title: 'Founding Designer', company: 'FlairxAI', caseHref: '/projects/flairx', peekKey: 'flairx' as const, bullets: ['Shipped an end-to-end AI hiring MVP in 3 weeks, two months ahead of schedule, across 4 core workflows with zero WCAG 2.1 AA violations at handoff', 'Redesigned candidate evaluation and recruiter scheduling workflows, cutting review time from 40 min to 5 and scheduling time from 2 hours to 30 min', 'Merged two conflicting design systems into a single 45-component source of truth covering tokens, spacing, and accessibility, adopted across mobile, web, and 4 engineers'] },
  { dates: 'Feb 2025 — Apr 2025', title: 'Product Designer', company: 'GetUp Nutrition', bullets: ['Increased sales conversion by 20% by shipping a celebrity partnership popup that connected brand storytelling, product discovery, checkout, and newsletter acquisition', 'Built a scalable design system and validated UX decisions through cross-functional workshops and rapid Lovable prototypes, without engineering support'] },
  { dates: 'Sep 2024 — Feb 2025', title: 'Product Designer', company: 'Keel Foundation', bullets: ['Owned the end-to-end IA redesign, reducing navigation complexity through usability testing with 12 participants, user-flow restructuring, and progressive disclosure', 'Increased user satisfaction by 15% by translating research into journey maps and evidence-backed narratives, securing design approval from non-technical leadership'] },
  { dates: 'Jan 2024 — May 2024', title: 'UX Researcher', company: 'Distro', bullets: ["Redirected a 5-month fintech project by owning end-to-end research with financial advisors, uncovering unmet needs through interviews and structured synthesis", "Findings revealed the product couldn't compete with enterprise tools, leading to a recommended B2B to B2C pivot toward everyday investors, significantly reducing build scope and cost"] },
]

const skills = [
  { label: 'Product & UX', items: 'End-to-end product design, Design systems, Interaction design, Visual craft, Systems thinking, Information architecture, User research, Prototyping, Accessibility (WCAG 2.1), Fintech domain fluency' },
  { label: 'Tools', items: 'Claude Code, Figma, Graphite, GitHub, VS Code, Pi' },
  { label: 'Code', items: 'Prototyping in code, API integration, Git-based workflows, Command line (CLI)' },
  { label: 'Design', items: 'Interaction design, Complex workflows, B2B SaaS, AI-assisted UX patterns, Design systems' },
]

const certs = [
  { name: 'Claude Academy: AI Fluency, Framework and Foundations', issuer: 'Anthropic', year: 'Dec 2026', href: 'https://academy.claude.com/verify/0c7789087ac700c2238867f18a8c13df' },
  { name: 'Claude 101', issuer: 'Anthropic', year: 'Jul 2026', href: 'https://verify.skilljar.com/c/xpogx7299xth' },
  { name: 'Google AI Essentials Specialization', issuer: 'Google, Coursera', year: 'Jul 2025', href: 'https://www.coursera.org/account/accomplishments/specialization/XGFHLY5P0E4N' },
  { name: 'Google UX Design, 6 courses', issuer: 'Google, Coursera', year: 'Aug to Dec 2022', href: 'https://www.coursera.org/account/accomplishments/records/AVR8Z7H8WKGQ' },
]

const photos = [
  { src: '/About/IMG_0298.jpg', width: 220, alt: 'Evergreen trees framing a calm lake under a cloudy sky' },
  { src: '/About/IMG_0476.jpg', width: 320, alt: 'A hand holding a colorful ice cream cone in front of a city skyline' },
  { src: '/About/IMG_7265.jpg', width: 220, alt: 'A tall red rock formation above outdoor food stalls under string lights and a blue sky' },
  { src: '/About/IMG_8183.jpg', width: 260, alt: 'A rocky coastline with ocean waves and seabirds on the shore' },
  { src: '/About/IMG_0675.jpg', width: 220, alt: 'Chocolate and tahini swirl batter in a loaf pan, topped with sesame seeds' },
  { src: '/About/IMG_5333.jpg', width: 320, alt: 'A white bowl of salad with grilled chicken, tomatoes, greens and pesto' },
  { src: '/About/IMG_7161.jpg', width: 260, alt: 'Two slices of avocado toast topped with fried eggs and chili crisp' },
]

const HERO_PARAGRAPHS = [
            "I'm based in New York with 3 years across fintech, AI-native products, and B2B SaaS. I turn ambiguous product problems into clear direction by understanding what users actually need and connecting it to what moves the business.",
            'Most recently at Northern Trust, I ran 8 stakeholder sessions to map how analysts worked across three risk systems, then consolidated the view to cut portfolio review time from 40 minutes to 12. At FlairxAI as founding designer, I shipped an end-to-end AI hiring MVP in 3 weeks, two months ahead of schedule, cutting candidate review from 40 minutes to 5 and scheduling from 2 hours to 30 minutes.',
            'Before focusing on product design, I studied interior design at Woxsen University. That background taught me to figure out what a space needs to feel like before anyone has the words for it. It turns out that is most of what product design is too, just in a different medium.',
]

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: SANS, fontSize: 11, fontWeight: 700,
      letterSpacing: '0.08em', textTransform: 'uppercase',
      color: '#888', margin: '0 0 14px',
    }}>{children}</p>
  )
}

export default function AboutPage() {
  const reduce = useReducedMotion()
  const [resumeOpen, setResumeOpen] = useState(false)
  const [peek, setPeek] = useState<{ key: 'meridian' | 'flairx'; x: number; y: number } | null>(null)

  const fade = reduce ? {} : {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  }

  const stagger = (i: number) => reduce ? {} : {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const, delay: i * 0.09 },
  }

  const twoCol = {
    display: 'flex',
    gap: 'clamp(40px, 6vw, 80px)',
    alignItems: 'flex-start',
    flexWrap: 'wrap' as const,
  }

  const leftCol = {
    flex: '0 0 clamp(200px, 28%, 280px)',
    minWidth: 0,
  }

  const rightCol = {
    flex: '1 1 360px',
    minWidth: 0,
  }

  const subHead = { fontFamily: SANS, fontSize: 14, fontWeight: 700, color: MUTED, margin: '0 0 10px' } as const
  const yearStyle = { fontFamily: SANS, fontSize: 14, fontWeight: 600, color: INK, margin: 0, flexShrink: 0, textAlign: 'right' } as const
  const credRow = (i: number) => ({
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16,
    padding: '18px 0',
    borderTop: i === 0 ? '1px solid rgba(0,0,0,0.12)' : 'none',
    borderBottom: '1px solid rgba(0,0,0,0.08)',
  }) as const

  return (
    <main style={{ fontFamily: SANS, background: '#fff' }}>

      {/* ── 1 · HERO ─────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(96px, 10vw, 140px) 0 clamp(16px, 2vw, 32px)` }}>
        <motion.div {...fade} style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${PAD_X}` }}>
          <h1 style={{ fontFamily: SANS, fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', lineHeight: 1.05, color: INK, margin: '0 0 8px' }}>
            Hi, I&apos;m Sanjana
          </h1>
          <p style={{ fontFamily: SANS, fontSize: 16, color: MUTED, margin: '0 0 36px', fontWeight: 600 }}>
            <span style={{ textDecoration: 'underline wavy #1E3A8A', textDecorationThickness: '2px', textUnderlineOffset: 7, textDecorationSkipInk: 'none' }}>Product Designer · 0 to 1 designer</span>
          </p>

          <HeroWrap
            src="/images/sanjana-badge.jpg"
            alt="Sanjana Gangishetty"
            color={BODY}
            paragraphs={HERO_PARAGRAPHS}
          />

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a href={`mailto:${EMAIL}`} style={{
              display: 'inline-flex', alignItems: 'center', minHeight: 44,
              padding: '12px 26px', borderRadius: 999, background: '#1E5DAC', color: '#fff',
              fontFamily: SANS, fontSize: 14, fontWeight: 700, letterSpacing: '0.02em', textDecoration: 'none',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = '0 8px 20px -6px rgba(30,93,172,0.55)' }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = ''; el.style.boxShadow = '' }}
            >Let&apos;s talk</a>
            <button onClick={() => setResumeOpen(true)} style={{
              display: 'inline-flex', alignItems: 'center', minHeight: 44,
              padding: '12px 26px', borderRadius: 999, border: '1.5px solid rgba(0,0,0,0.25)', color: INK,
              fontFamily: SANS, fontSize: 14, fontWeight: 700, letterSpacing: '0.02em', textDecoration: 'none', background: 'transparent',
              transition: 'transform 0.15s ease', cursor: 'pointer',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = '' }}
            >Resume</button>
          </div>
        </motion.div>
      </section>

      {/* ── 2 · HOW I WORK ───────────────────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(48px, 6vw, 72px) 0 clamp(16px, 2vw, 32px)` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${PAD_X}` }}>
          <div style={twoCol}>

            <motion.div {...fade} style={leftCol}>
              <Kicker>How I work</Kicker>
              <h2 style={{ fontFamily: SANS, fontWeight: 700, fontSize: 'clamp(20px, 2vw, 26px)', color: INK, margin: 0, lineHeight: 1.2 }}>
                A few things I keep coming back to.
              </h2>
            </motion.div>

            <div style={{ ...rightCol, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {principles.map((p, i) => (
                <motion.div key={p.title} {...stagger(i)} style={{
                  background: '#F6F6F4',
                  borderRadius: 14,
                  padding: 'clamp(18px, 2.2vw, 26px)',
                  display: 'flex', gap: 16, alignItems: 'flex-start',
                }}>
                  <div style={{
                    flexShrink: 0, width: 34, height: 34,
                    borderRadius: 9, background: '#fff',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: SANS, fontWeight: 700, fontSize: 11,
                    color: '#aaa', letterSpacing: '0.04em',
                  }}>0{i + 1}</div>
                  <div>
                    <h3 style={{ fontFamily: SANS, fontSize: 16, fontWeight: 700, color: INK, margin: '0 0 6px', lineHeight: 1.3 }}>{p.title}</h3>
                    <p style={{ fontSize: 15, fontWeight: 500, color: INK, lineHeight: 1.65, margin: 0 }}>{p.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── 3 · WORK EXPERIENCE ──────────────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(48px, 6vw, 72px) 0 clamp(16px, 2vw, 32px)` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${PAD_X}` }}>
          <div style={twoCol}>

            <motion.div {...fade} style={leftCol}>
              <Kicker>Work experience</Kicker>
              <h2 style={{ fontFamily: SANS, fontWeight: 700, fontSize: 'clamp(20px, 2vw, 26px)', color: INK, margin: '0 0 16px', lineHeight: 1.2 }}>
                The full picture.
              </h2>
              <p style={{ fontSize: 14, fontWeight: 500, color: MUTED, lineHeight: 1.65, margin: 0 }}>
                See more on{' '}
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" style={{ color: INK, fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 3 }}>LinkedIn</a>
                , or grab the{' '}
                <a href={RESUME} target="_blank" rel="noopener noreferrer" style={{ color: INK, fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 3 }}>resume</a>.
              </p>
            </motion.div>

            <div style={rightCol}>
              {experience.map((job, i) => (
                <motion.div key={job.company} {...stagger(i)}
                  {...(job.peekKey ? {
                    onMouseEnter: (e: React.MouseEvent) => setPeek({ key: job.peekKey, x: e.clientX, y: e.clientY }),
                    onMouseMove: (e: React.MouseEvent) => setPeek({ key: job.peekKey, x: e.clientX, y: e.clientY }),
                    onMouseLeave: () => setPeek(null),
                  } : {})}
                  className="about-job"
                  style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                  padding: '18px 0',
                  borderTop: i === 0 ? `1px solid rgba(0,0,0,0.12)` : 'none',
                  borderBottom: '1px solid rgba(0,0,0,0.08)',
                  gap: 16,
                }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: SANS, fontWeight: 700, fontSize: 16, color: INK, margin: '0 0 3px' }}>{job.title}</p>
                    <p style={{ fontFamily: SANS, fontSize: 15, fontWeight: 600, color: INK, margin: 0 }}>
                      {job.caseHref ? (
                        <a href={job.caseHref}
                          onFocus={e => { const r = e.currentTarget.getBoundingClientRect(); setPeek({ key: job.peekKey, x: r.right, y: r.top }) }}
                          onBlur={() => setPeek(null)}
                          style={{ color: INK, textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: 'rgba(0,0,0,0.25)' }}
                        >{job.company}<span style={{ fontWeight: 700 }}> · View case study ↗</span></a>
                      ) : job.company}
                    </p>
                    <ul style={{ margin: '12px 0 0', paddingLeft: 18, display: 'grid', gap: 6, listStyle: 'disc' }}>
                      {job.bullets.map(t => (
                        <li key={t} style={{ fontFamily: SANS, fontSize: 14, fontWeight: 500, color: BODY, lineHeight: 1.6 }}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="about-job-dates" style={{ fontFamily: SANS, fontSize: 14, fontWeight: 600, color: INK, margin: 0, flexShrink: 0, textAlign: 'right' }}>{job.dates}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── 3b · TOOLS & SKILLS ──────────────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(48px, 6vw, 72px) 0 clamp(16px, 2vw, 32px)` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${PAD_X}` }}>
          <div style={twoCol}>

            <motion.div {...fade} style={leftCol}>
              <Kicker>Tools &amp; skills</Kicker>
              <h2 style={{ fontFamily: SANS, fontWeight: 700, fontSize: 'clamp(20px, 2vw, 26px)', color: INK, margin: 0, lineHeight: 1.2 }}>
                What I work with.
              </h2>
            </motion.div>

            <div style={rightCol}>
              {skills.map((row, i) => (
                <motion.div key={row.label} {...stagger(i)} style={{
                  display: 'flex', gap: 'clamp(16px, 3vw, 32px)', flexWrap: 'wrap',
                  padding: '18px 0',
                  borderTop: i === 0 ? `1px solid rgba(0,0,0,0.12)` : 'none',
                  borderBottom: '1px solid rgba(0,0,0,0.08)',
                }}>
                  <p style={{ fontFamily: SANS, fontWeight: 700, fontSize: 16, color: INK, margin: 0, flex: '0 0 104px' }}>{row.label}</p>
                  <p style={{ fontFamily: SANS, fontSize: 15, fontWeight: 600, color: INK, lineHeight: 1.6, margin: 0, flex: '1 1 240px', minWidth: 0 }}>{row.items}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── 4 · OUTSIDE OF WORK ──────────────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(48px, 6vw, 72px) 0 clamp(16px, 2vw, 32px)` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${PAD_X}` }}>
          <motion.div {...fade} style={twoCol}>
            <div style={leftCol}>
              <Kicker>Outside of work</Kicker>
              <h2 style={{ fontFamily: SANS, fontWeight: 700, fontSize: 'clamp(20px, 2vw, 26px)', color: INK, margin: 0, lineHeight: 1.2 }}>
                What I do for fun.
              </h2>
            </div>
            <div style={rightCol}>
              <p style={{ fontSize: 'clamp(17px, 1.4vw, 19px)', color: INK, lineHeight: 1.7, margin: 0, fontWeight: 500 }}>
                I love cooking — especially things that take longer than they should and are entirely worth it. I travel whenever I get the chance, watch shows with unreasonable commitment, and think some of my best ideas have come on long flights or over a really good meal.
              </p>
              <a href="https://open.spotify.com/episode/7I5EGVw51a9Y68yW5Aqv7z" target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 20, minHeight: 44,
                padding: '10px 20px', borderRadius: 999, border: '1.5px solid rgba(0,0,0,0.25)', color: INK,
                fontFamily: SANS, fontSize: 14, fontWeight: 700, textDecoration: 'none',
              }}>🎙️ I was recently on a podcast. Listen on Spotify ↗</a>
            </div>
          </motion.div>
        </div>

        {/* photo strip */}
        <motion.div {...fade} style={{ position: 'relative', zIndex: 1, width: '100vw', overflow: 'hidden', margin: 'clamp(36px, 4vw, 52px) 0 0 calc(50% - 50vw)' }}>
          <div className="about-photostrip" style={{ display: 'flex', gap: 12, width: 'max-content' }}>
            {[...Array(2)].map((_, rep) => (
              <div key={rep} style={{ display: 'flex', gap: 12, flexShrink: 0 }} aria-hidden={rep === 1}>
                {photos.map((photo, i) => (
                  <div key={i} style={{ flexShrink: 0, width: photo.width, height: 280, borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.06)' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.src} alt={photo.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── 5 · EDUCATION & CREDENTIALS ──────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(48px, 6vw, 72px) 0 clamp(64px, 8vw, 96px)` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${PAD_X}` }}>
          <div style={twoCol}>

            <motion.div {...fade} style={leftCol}>
              <h2 style={{ fontFamily: SANS, fontWeight: 700, fontSize: 'clamp(20px, 2vw, 26px)', color: INK, margin: 0, lineHeight: 1.2 }}>
                Education &amp; credentials
              </h2>
            </motion.div>

            <div style={rightCol}>
              <h3 style={subHead}>Education</h3>
              {[
                { degree: 'Master of Science in Creative Technology and Design', school: 'University of Colorado Boulder', note: 'Merit Scholarship Recipient, 2023 to 2025', year: '2025' },
                { degree: 'Bachelor of Design', school: 'Woxsen University', note: '', year: '2022' },
              ].map((ed, i) => (
                <motion.div key={ed.school} {...stagger(i)} style={credRow(i)}>
                  <div>
                    <p style={{ fontFamily: SANS, fontWeight: 700, fontSize: 16, color: INK, margin: '0 0 3px' }}>{ed.degree}</p>
                    <p style={{ fontFamily: SANS, fontSize: 15, fontWeight: 600, color: INK, margin: ed.note ? '0 0 3px' : 0 }}>{ed.school}</p>
                    {ed.note && <p style={{ fontFamily: SANS, fontSize: 14, fontWeight: 500, color: INK, margin: 0 }}>{ed.note}</p>}
                  </div>
                  <p style={yearStyle}>{ed.year}</p>
                </motion.div>
              ))}

              <h3 style={{ ...subHead, marginTop: 44 }}>Certifications</h3>
              {certs.map((c, i) => (
                <motion.div key={c.name} {...stagger(i)} style={credRow(i)}>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontFamily: SANS, fontWeight: 700, fontSize: 16, color: INK, margin: '0 0 3px' }}>
                      <a href={c.href} target="_blank" rel="noopener noreferrer" aria-label={`${c.name}, view credential`} style={{ color: INK, textDecoration: 'underline', textUnderlineOffset: 3, textDecorationColor: 'rgba(0,0,0,0.25)' }}>{c.name}</a>
                    </p>
                    <p style={{ fontFamily: SANS, fontSize: 15, fontWeight: 600, color: INK, margin: 0 }}>{c.issuer}</p>
                  </div>
                  <p style={yearStyle}>{c.year}</p>
                </motion.div>
              ))}

              <h3 style={{ ...subHead, marginTop: 44 }}>Honors</h3>
              {['Finalist, Lovable AI Hackathon', 'GetUp Nutrition Brand Campaign'].map((h, i) => (
                <motion.div key={h} {...stagger(i)} style={credRow(i)}>
                  <p style={{ fontFamily: SANS, fontWeight: 700, fontSize: 16, color: INK, margin: 0 }}>{h}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {peek && typeof window !== 'undefined' && (
        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'fixed', zIndex: 60, pointerEvents: 'none', width: 312,
            left: Math.min(peek.x + 28, window.innerWidth - 332),
            top: Math.min(Math.max(peek.y - 120, 72), window.innerHeight - 260),
            borderRadius: 16, overflow: 'hidden', background: '#fff',
            boxShadow: '0 24px 60px -18px rgba(0,0,0,0.28), 0 0 0 1px rgba(0,0,0,0.06)',
          }}
        >
          {peek.key === 'flairx' ? (
            <div style={{ height: 190, background: 'radial-gradient(ellipse 60% 50% at 95% 8%, rgba(0,37,75,0.08) 0%, transparent 55%), #FAFAF8', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/flairx/Screenshot%202025-12-08%20at%2011.07.15%20AM%201.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }} />
            </div>
          ) : (
            <div style={{ height: 190, background: 'radial-gradient(ellipse 60% 50% at 95% 8%, rgba(59,130,246,0.14) 0%, transparent 55%), #F8F9FC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: 272 }}>
                <div style={{ background: '#fff', border: '1px solid rgba(59,130,246,0.14)', borderRadius: 14, overflow: 'hidden', boxShadow: '0 2px 14px rgba(0,36,72,0.07)' }}>
                  {[['Client', 'Risk', 'Exposure', ''], ['Hartwell, D.', 'High', '68.4%', 'r'], ['Osei, K.', 'Review', '51.2%', 'a'], ['Patel, R.', 'Safe', '29.7%', 'g']].map((r, i) => {
                    const pill = r[3] === 'r' ? ['rgba(239,68,68,.1)', '#dc2626'] : r[3] === 'a' ? ['rgba(245,158,11,.1)', '#d97706'] : ['rgba(34,197,94,.12)', '#16a34a']
                    return (
                      <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 8, alignItems: 'center', padding: '8px 12px', borderBottom: i < 3 ? '1px solid rgba(0,36,72,0.05)' : 'none' }}>
                        <span style={{ fontSize: 12, fontFamily: SANS, color: i === 0 ? 'rgba(0,36,72,0.72)' : '#002448', fontWeight: i === 0 ? 700 : 500 }}>{r[0]}</span>
                        <span style={i === 0 ? { fontSize: 12, fontFamily: SANS, fontWeight: 700, color: 'rgba(0,36,72,0.72)' } : { fontSize: 12, fontFamily: SANS, fontWeight: 700, borderRadius: 4, padding: '2px 7px', textAlign: 'center', background: pill[0], color: pill[1] }}>{r[1]}</span>
                        <span style={{ fontSize: 12, fontFamily: SANS, color: 'rgba(0,36,72,0.72)', fontVariantNumeric: 'tabular-nums' }}>{r[2]}</span>
                      </div>
                    )
                  })}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 }}>
                  <span style={{ background: '#2f6bd6', color: '#fff', borderRadius: 8, padding: '5px 12px', fontSize: 12, fontWeight: 700, fontFamily: SANS }}>40 min → 30 sec</span>
                  <span style={{ fontSize: 12, fontFamily: SANS, color: 'rgba(0,36,72,0.72)' }}>to surface at-risk clients</span>
                </div>
              </div>
            </div>
          )}
          <div style={{ padding: '10px 14px', fontFamily: SANS, fontSize: 13, fontWeight: 700, color: INK, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
            {peek.key === 'flairx' ? 'FlairX case study' : 'Meridian case study'} ↗
          </div>
        </motion.div>
      )}

      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
    </main>
  )
}
