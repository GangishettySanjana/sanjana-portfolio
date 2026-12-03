'use client'

import Link from 'next/link'

interface NextProjectProps {
  href: string
  title: string
  label: string
  outcome: string
  image?: string
  gradient?: string
}

export default function NextProject({ href, title, label, outcome, image, gradient }: NextProjectProps) {
  return (
    <section className="np-wrap">
      <div className="np-divider" aria-hidden="true" />
      <div className="np-inner">
        <p className="np-eyebrow">Next project</p>
        <Link href={href} className="np-card" onClick={() => sessionStorage.setItem('skipIntro', '1')}>
          <div
            className="np-thumb"
            style={gradient ? { background: gradient } : undefined}
          >
            {image && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={image} alt={title} loading="lazy" />
            )}
          </div>
          <div className="np-body">
            <span className="np-label">{label}</span>
            <h3 className="np-title">{title}</h3>
            <span className="np-outcome">{outcome}</span>
            <span className="np-cta">View case study →</span>
          </div>
        </Link>
      </div>
    </section>
  )
}
