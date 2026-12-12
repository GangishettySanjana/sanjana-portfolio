'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import ResumeModal from '@/components/ResumeModal'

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
  { dates: 'Jan 2026 — Jun 2026', title: 'Product Designer', company: 'Northern Trust' },
  { dates: 'Apr 2025 — Dec 2025', title: 'Founding Designer', company: 'FlairxAI' },
  { dates: 'Feb 2025 — Apr 2025', title: 'Product Designer', company: 'GetUp Nutrition' },
  { dates: 'Sep 2024 — Feb 2025', title: 'Product Designer', company: 'Keel Foundation' },
  { dates: 'Jan 2024 — May 2024', title: 'UX Researcher', company: 'Distro' },
]

const photos = [
  { src: '/About/IMG_0298.jpg', width: 220 },
  { src: '/About/IMG_0476.jpg', width: 320 },
  { src: '/About/IMG_7265.jpg', width: 220 },
  { src: '/About/IMG_8183.jpg', width: 260 },
  { src: '/About/IMG_0675.jpg', width: 220 },
  { src: '/About/IMG_5333.jpg', width: 320 },
  { src: '/About/IMG_7161.jpg', width: 260 },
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

  return (
    <main style={{ fontFamily: SANS, background: '#fff' }}>

      {/* ── 1 · HERO ─────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(96px, 10vw, 140px) 0 clamp(72px, 8vw, 112px)` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${PAD_X}`, display: 'flex', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'center', flexWrap: 'wrap' }}>

          <motion.div {...fade} style={{ flex: '1 1 480px', minWidth: 0 }}>
            <h1 style={{ fontFamily: SANS, fontWeight: 800, fontSize: 'clamp(32px, 4vw, 48px)', lineHeight: 1.05, color: INK, margin: '0 0 8px' }}>
              Hi, I&apos;m Sanjana
            </h1>
            <p style={{ fontFamily: SANS, fontSize: 16, color: MUTED, margin: '0 0 36px', fontWeight: 600 }}>
              Product Designer · 0 to 1 designer
            </p>

            <p style={{ fontSize: 'clamp(16px, 1.3vw, 18px)', color: BODY, lineHeight: 1.7, margin: '0 0 20px', fontWeight: 500 }}>
              I&apos;m based in New York with 3 years across fintech, AI-native products, and B2B SaaS. I turn ambiguous product problems into clear direction by understanding what users actually need and connecting it to what moves the business.
            </p>

            <p style={{ fontSize: 'clamp(16px, 1.3vw, 18px)', color: BODY, lineHeight: 1.7, margin: '0 0 20px', fontWeight: 500 }}>
              Most recently at Northern Trust, I ran 8 stakeholder sessions to map how analysts worked across three risk systems, then consolidated the view to cut portfolio review time from 40 minutes to 12. At FlairxAI as founding designer, I shipped an end-to-end AI hiring MVP in 3 weeks, two months ahead of schedule, cutting candidate review from 40 minutes to 5 and scheduling from 2 hours to 30 minutes.
            </p>

            <p style={{ fontSize: 'clamp(16px, 1.3vw, 18px)', color: BODY, lineHeight: 1.7, margin: '0 0 44px', fontWeight: 500 }}>
              Before focusing on product design, I studied interior design at Woxsen University. That background taught me to figure out what a space needs to feel like before anyone has the words for it. It turns out that is most of what product design is too, just in a different medium.
            </p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a href={`mailto:${EMAIL}`} style={{
                display: 'inline-flex', alignItems: 'center', minHeight: 44,
                padding: '12px 26px', borderRadius: 999, background: INK, color: '#fff',
                fontFamily: SANS, fontSize: 14, fontWeight: 700, letterSpacing: '0.02em', textDecoration: 'none',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease',
              }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = '0 8px 20px -6px rgba(0,0,0,0.35)' }}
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

          <motion.div
            {...fade}
            transition={{ ...(reduce ? {} : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }), delay: 0.15 }}
            style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'center' }}
          >
            {/* Photo + stars */}
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {/* Gold star accents */}
              <span style={{ position: 'absolute', top: 12, left: -20, fontSize: 24, color: '#D4A843', lineHeight: 1, zIndex: 2, pointerEvents: 'none' }}>★</span>
              <span style={{ position: 'absolute', top: 70, right: -18, fontSize: 16, color: '#D4A843', lineHeight: 1, zIndex: 2, pointerEvents: 'none' }}>★</span>
              <span style={{ position: 'absolute', bottom: 44, left: -14, fontSize: 13, color: '#D4A843', lineHeight: 1, zIndex: 2, pointerEvents: 'none' }}>★</span>

              {/* Photo */}
              <div style={{
                width: 220, height: 290,
                borderRadius: 20,
                overflow: 'hidden',
                background: '#E8F3F9',
                boxShadow: '0 20px 60px -16px rgba(0,0,0,0.14)',
              }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sanjana-starburst.webp"
                  alt="Sanjana Gangishetty"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
                />
              </div>

              {/* "THAT'S ME" pill */}
              <div style={{
                marginTop: 10,
                background: '#fff', borderRadius: 999, padding: '5px 14px',
                fontFamily: SANS, fontSize: 11, fontWeight: 700, color: MUTED,
                boxShadow: '0 2px 10px -2px rgba(0,0,0,0.14)',
                letterSpacing: '0.06em', textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}>that&apos;s me ✦</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 2 · HOW I WORK ───────────────────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(64px, 8vw, 96px) 0` }}>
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
      <section style={{ background: '#fff', padding: `clamp(64px, 8vw, 96px) 0` }}>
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
                <motion.div key={job.company} {...stagger(i)} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                  padding: '18px 0',
                  borderTop: i === 0 ? `1px solid rgba(0,0,0,0.12)` : 'none',
                  borderBottom: '1px solid rgba(0,0,0,0.08)',
                  gap: 16,
                }}>
                  <div>
                    <p style={{ fontFamily: SANS, fontWeight: 700, fontSize: 16, color: INK, margin: '0 0 3px' }}>{job.title}</p>
                    <p style={{ fontFamily: SANS, fontSize: 15, fontWeight: 600, color: INK, margin: 0 }}>{job.company}</p>
                  </div>
                  <p style={{ fontFamily: SANS, fontSize: 14, fontWeight: 600, color: INK, margin: 0, flexShrink: 0, textAlign: 'right' }}>{job.dates}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── 4 · OUTSIDE OF WORK ──────────────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(64px, 8vw, 96px) 0 clamp(40px, 5vw, 56px)` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${PAD_X}` }}>
          <motion.div {...fade} style={twoCol}>
            <div style={leftCol}>
              <Kicker>Outside of work</Kicker>
            </div>
            <div style={rightCol}>
              <p style={{ fontSize: 'clamp(17px, 1.4vw, 19px)', color: INK, lineHeight: 1.7, margin: 0, fontWeight: 500 }}>
                I love cooking — especially things that take longer than they should and are entirely worth it. I travel whenever I get the chance, watch shows with unreasonable commitment, and think some of my best ideas have come on long flights or over a really good meal.
              </p>
            </div>
          </motion.div>
        </div>

        {/* photo strip */}
        <motion.div {...fade} style={{ position: 'relative', zIndex: 1, width: '100vw', left: '50%', transform: 'translateX(-50%)', overflow: 'hidden', margin: 'clamp(36px, 4vw, 52px) 0 0' }}>
          <div className="about-photostrip" style={{ display: 'flex', gap: 12, width: 'max-content' }}>
            {[...Array(2)].map((_, rep) => (
              <div key={rep} style={{ display: 'flex', gap: 12, flexShrink: 0 }} aria-hidden={rep === 1}>
                {photos.map((photo, i) => (
                  <div key={i} style={{ flexShrink: 0, width: photo.width, height: 280, borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.06)' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.src} alt={rep === 0 ? 'A moment from life outside work' : ''} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── 5 · EDUCATION ────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(64px, 8vw, 96px) 0 0` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${PAD_X}` }}>
          <div style={twoCol}>

            <motion.div {...fade} style={leftCol}>
              <Kicker>Education</Kicker>
            </motion.div>

            <div style={rightCol}>
              {[
                { degree: 'Master of Science in Creative Technology and Design', school: 'University of Colorado Boulder', note: 'Merit Scholarship Recipient, 2023 to 2025', year: '2025' },
                { degree: 'Bachelor of Design', school: 'Woxsen University', note: '', year: '2022' },
              ].map((ed, i) => (
                <motion.div key={ed.school} {...stagger(i)} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                  padding: '18px 0',
                  borderTop: i === 0 ? '1px solid rgba(0,0,0,0.12)' : 'none',
                  borderBottom: '1px solid rgba(0,0,0,0.08)',
                  gap: 16,
                }}>
                  <div>
                    <p style={{ fontFamily: SANS, fontWeight: 700, fontSize: 16, color: INK, margin: '0 0 3px' }}>{ed.degree}</p>
                    <p style={{ fontFamily: SANS, fontSize: 15, fontWeight: 600, color: INK, margin: ed.note ? '0 0 3px' : 0 }}>{ed.school}</p>
                    {ed.note && <p style={{ fontFamily: SANS, fontSize: 14, fontWeight: 500, color: INK, margin: 0 }}>{ed.note}</p>}
                  </div>
                  <p style={{ fontFamily: SANS, fontSize: 14, fontWeight: 600, color: INK, margin: 0, flexShrink: 0, textAlign: 'right' }}>{ed.year}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── 6 · HONORS ───────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: `clamp(40px, 5vw, 60px) 0 clamp(64px, 8vw, 96px)` }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: `0 ${PAD_X}` }}>
          <div style={twoCol}>

            <motion.div {...fade} style={leftCol}>
              <Kicker>Honors</Kicker>
            </motion.div>

            <div style={rightCol}>
              {[
                'Finalist, Lovable AI Hackathon',
                'GetUp Nutrition Brand Campaign',
                'Merit Scholarship, University of Colorado Boulder',
              ].map((h, i) => (
                <motion.p key={h} {...stagger(i)} style={{
                  fontFamily: SANS, fontSize: 16, fontWeight: 600,
                  color: INK, margin: '0 0 12px', lineHeight: 1.5,
                  borderBottom: i < 2 ? '1px solid rgba(0,0,0,0.07)' : 'none',
                  paddingBottom: i < 2 ? 12 : 0,
                }}>{h}</motion.p>
              ))}
            </div>

          </div>
        </div>
      </section>

      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
    </main>
  )
}
