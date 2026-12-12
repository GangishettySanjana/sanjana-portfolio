'use client'

const SANS = "'Cabinet Grotesk', 'Inter', sans-serif"
const PAD_X = 'clamp(24px, 5vw, 40px)'
const BG = '#E8F3F9'

const links = [
  { label: 'LinkedIn',  href: 'https://www.linkedin.com/in/sanjana-gangishetty', external: true },
  { label: 'Email',     href: 'mailto:sanjanagangishetty49@gmail.com', external: false },
  { label: 'Resume',    href: '/resume.pdf?v=0722', external: true },
]

export default function Footer() {
  return (
    <footer style={{ background: BG, position: 'relative', zIndex: 1 }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: `clamp(56px, 7vw, 80px) ${PAD_X}`,
        display: 'flex',
        gap: 'clamp(40px, 6vw, 80px)',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
      }}>

        {/* left: heading + copy */}
        <div style={{ flex: '1 1 320px', minWidth: 0 }}>
          <h2 style={{
            fontFamily: SANS, fontWeight: 800,
            fontSize: 'clamp(28px, 3.5vw, 42px)',
            color: '#0D0D0D', margin: '0 0 16px', lineHeight: 1.1,
          }}>Let&apos;s Talk</h2>
          <p style={{
            fontFamily: SANS, fontSize: 'clamp(14px, 1.4vw, 16px)', fontWeight: 400,
            color: 'rgba(13,13,13,0.6)', lineHeight: 1.7,
            margin: 0, maxWidth: 420,
          }}>
            Looking for a team where design is part of figuring things out, not just finishing them. Where discovery is real, ownership is genuine, and hard problems are worth sitting with.
          </p>
        </div>

        {/* right: links + attribution */}
        <div style={{
          flex: '0 0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: 24,
          paddingTop: 4,
        }}>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                style={{
                  fontFamily: SANS, fontWeight: 600, fontSize: 13,
                  color: '#0D0D0D',
                  border: '1.5px solid rgba(13,13,13,0.22)',
                  borderRadius: 100,
                  padding: '8px 18px',
                  textDecoration: 'none',
                  transition: 'background 0.18s, border-color 0.18s',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = 'rgba(13,13,13,0.07)'
                  el.style.borderColor = 'rgba(13,13,13,0.4)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = 'transparent'
                  el.style.borderColor = 'rgba(13,13,13,0.22)'
                }}
              >
                {l.label}
              </a>
            ))}
          </div>

          <p style={{
            fontFamily: SANS, fontSize: 12, fontWeight: 400,
            color: 'rgba(13,13,13,0.4)',
            margin: 0, textAlign: 'right', lineHeight: 1.6,
          }}>
            Sanjana Gangishetty · Product Designer<br />
            New York · {new Date().getFullYear()}
          </p>
        </div>

      </div>
    </footer>
  )
}
