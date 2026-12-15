'use client'

// Visually hidden text (standard screen-reader pattern). It repeats the heading and
// summary that already appear inside the iframe, so crawlers and assistive tech get a
// real heading on this URL instead of an empty page.
const srOnly: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
}

export default function TrinnerPage() {
  return (
    <>
      <div style={srOnly}>
        <h1>Trinner: planning group road trips without losing the plan</h1>
        <p>
          A group road-trip planner for the US, designed from the first survey to the live
          product. Case study by Sanjana Gangishetty, founding designer and UI/UX lead.
        </p>
      </div>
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
    </>
  )
}
