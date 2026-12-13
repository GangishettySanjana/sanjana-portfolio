'use client'

export default function TrinnerPage() {
  return (
    <iframe
      src="/trinner/index.html"
      style={{
        display: 'block',
        width: '100%',
        height: 'calc(100vh - 80px)',
        border: 'none',
        marginTop: '80px',
      }}
      title="Trinner — Group Road Trip Planner case study"
    />
  )
}
