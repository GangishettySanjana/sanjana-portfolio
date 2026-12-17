'use client'

const PROJECTS = [
  { slug: 'flairx', title: 'Redesigning the Recruiter Workflow', label: 'FlairX AI · 2025', image: '/flairx/Screenshot%202025-12-08%20at%2011.07.15%20AM%201.jpg' },
  { slug: 'trinner', title: 'Planning group road trips without losing the plan', label: 'Trinner · 2026', image: '/projects/trinner/trinner-thumb.png' },
  { slug: 'meridian', title: 'A Risk Console for Wealth Advisors', label: 'Private Wealth · 2026', image: '' },
  { slug: 'fireside', title: 'A Wildfire Exhibit Anyone Could Use', label: 'CU Boulder · 2024', image: '/projects/fireside/exhibit-in-use.png' },
]

export default function OtherProjects({ current }: { current: string }) {
  const skipIntro = () => sessionStorage.setItem('skipIntro', '1')
  return (
    <nav aria-label="Other projects" style={{ maxWidth: 720, margin: '0 auto', padding: '56px 20px 64px' }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: '#002448', margin: '0 0 20px' }}>Other projects</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {PROJECTS.filter(p => p.slug !== current).map(p => (
          <a key={p.slug} href={`/projects/${p.slug}`} onClick={skipIntro}
            style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 12, borderRadius: 16, border: '1px solid rgba(0,36,72,0.12)', background: '#fff', textDecoration: 'none' }}>
            <span style={{ width: 112, height: 76, flexShrink: 0, borderRadius: 10, overflow: 'hidden', background: '#eaf2fc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {p.image
                /* eslint-disable-next-line @next/next/no-img-element */
                ? <img src={p.image} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : <span style={{ fontSize: 12, fontWeight: 700, color: '#2f6bd6', textAlign: 'center' }}>40 min → 30 sec</span>}
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#5a6a7a' }}>{p.label}</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#002448', lineHeight: 1.3 }}>{p.title}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#2f6bd6' }}>View case study →</span>
            </span>
          </a>
        ))}
      </div>
      <a href="/#work" onClick={skipIntro} style={{ display: 'inline-block', marginTop: 24, fontSize: 14, color: '#002448' }}>← Back to work</a>
    </nav>
  )
}
