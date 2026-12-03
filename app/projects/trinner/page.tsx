'use client'

export default function TrinnerPage() {
  return (
    <iframe
      src="/trinner/index.html"
      style={{
        position: 'fixed',
        top: '80px',
        left: 0,
        right: 0,
        bottom: 0,
        width: '100%',
        height: 'calc(100% - 80px)',
        border: 'none',
        display: 'block',
      }}
      title="Trinner — Group Road Trip Planner case study"
    />
  )
}
