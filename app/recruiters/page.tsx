'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import '../home-v2.css'

export default function RecruitersPage() {
  const [jd, setJd] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const resultRef = useRef<HTMLDivElement>(null)

  async function handleCheck() {
    if (!jd.trim() || loading) return
    setLoading(true)
    setResult('')
    setError('')

    try {
      const res = await fetch('/api/fit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jd }),
      })

      if (!res.ok) throw new Error('Request failed')

      const reader = res.body?.getReader()
      const decoder = new TextDecoder()
      if (!reader) throw new Error('No stream')

      let text = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        text += decoder.decode(value, { stream: true })
        setResult(text)
        if (resultRef.current) {
          resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
        }
      }
    } catch {
      setError('Couldn\'t reach the AI — check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  function renderResult(text: string) {
    return text.split('\n').map((line, i) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/)
      return (
        <p key={i} className={line === '' ? 'fit-spacer' : 'fit-line'}>
          {parts.map((part, j) =>
            part.startsWith('**') && part.endsWith('**')
              ? <strong key={j}>{part.slice(2, -2)}</strong>
              : part
          )}
        </p>
      )
    })
  }

  return (
    <div className="home-v2">
      <img id="sky" src="/sky.png" alt="" aria-hidden="true" />
      <div className="sky-tint" />

      <nav>
        <div className="nav-left">
          <Link href="/" className="brand">Sanjana G.</Link>
        </div>
        <div className="nav-right">
          <div className="navlinks">
            <Link href="/#work">Work</Link>
            <Link href="/#about">About</Link>
          </div>
        </div>
      </nav>

      <main className="fit-main">
        <div className="fit-hero">
          <span className="fit-eyebrow">Fit checker</span>
          <h1 className="fit-h1">Wondering if I&apos;m a fit?</h1>
          <p className="fit-sub">
            Paste a job description and I&apos;ll tell you honestly — score, matches, gaps, and one straight answer.
          </p>
        </div>

        <div className="fit-card">
          <label htmlFor="jd-input" className="fit-label">Job description</label>
          <textarea
            id="jd-input"
            className="fit-textarea"
            placeholder="Paste the full JD here…"
            value={jd}
            onChange={e => setJd(e.target.value)}
            rows={9}
          />
          <button
            className="fit-btn"
            onClick={handleCheck}
            disabled={!jd.trim() || loading}
          >
            {loading ? 'Checking…' : 'Check fit →'}
          </button>
        </div>

        {(result || error) && (
          <div ref={resultRef} className="fit-result">
            {error
              ? <p className="fit-error">{error}</p>
              : <div className="fit-result-body">{renderResult(result)}</div>
            }
          </div>
        )}

        <p className="fit-disclaimer">AI-generated. Based on my actual background — not every role gets a 10.</p>
      </main>

      <style>{`
        .fit-main {
          min-height: calc(100vh - 90px);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: clamp(48px, 8vw, 96px) clamp(16px, 5vw, 40px) 80px;
          gap: 32px;
        }
        .fit-hero { text-align: center; max-width: 540px; }
        .fit-eyebrow {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--blue);
          opacity: 0.8;
          margin-bottom: 12px;
        }
        .fit-h1 {
          font-family: var(--serif);
          font-size: clamp(32px, 5vw, 52px);
          font-weight: 600;
          line-height: 1.12;
          letter-spacing: -0.02em;
          color: var(--ink);
          margin: 0 0 16px;
        }
        .fit-sub {
          font-size: 15px;
          color: var(--muted);
          line-height: 1.6;
          margin: 0;
        }
        .fit-card {
          width: 100%;
          max-width: 580px;
          background: rgba(255,255,255,0.78);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255,255,255,0.75);
          border-radius: 20px;
          box-shadow: 0 8px 32px -8px rgba(20,28,40,0.14), 0 2px 8px -4px rgba(20,28,40,0.08);
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .fit-label {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .fit-textarea {
          width: 100%;
          border: 1.5px solid rgba(20,28,40,0.12);
          border-radius: 12px;
          padding: 14px 16px;
          font-size: 14px;
          line-height: 1.6;
          color: var(--ink);
          background: rgba(255,255,255,0.6);
          resize: vertical;
          font-family: inherit;
          transition: border-color 0.15s;
          outline: none;
        }
        .fit-textarea:focus { border-color: var(--blue); }
        .fit-textarea::placeholder { color: rgba(28,42,58,0.38); }
        .fit-btn {
          align-self: flex-end;
          background: var(--ink);
          color: #fff;
          border: none;
          border-radius: 100px;
          padding: 12px 24px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: opacity 0.15s, transform 0.12s;
          letter-spacing: -0.01em;
        }
        .fit-btn:hover:not(:disabled) { opacity: 0.85; transform: translateY(-1px); }
        .fit-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .fit-result {
          width: 100%;
          max-width: 580px;
          background: rgba(255,255,255,0.84);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255,255,255,0.8);
          border-radius: 20px;
          box-shadow: 0 8px 32px -8px rgba(20,28,40,0.12);
          padding: 24px 28px;
        }
        .fit-result-body {
          font-size: 12.5px;
          line-height: 1.6;
          color: var(--ink);
        }
        .fit-line { margin: 0; }
        .fit-spacer { margin: 4px 0 0; }
        .fit-result-body strong { font-weight: 700; color: var(--ink); font-size: 12px; }
        .fit-error { color: #c0392b; font-size: 14px; margin: 0; }
        .fit-disclaimer {
          font-size: 12px;
          color: rgba(28,42,58,0.42);
          text-align: center;
          max-width: 400px;
          line-height: 1.5;
          margin: 0;
        }
      `}</style>
    </div>
  )
}
