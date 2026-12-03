import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Trinner · Planning group road trips without losing the plan · Sanjana Gangishetty',
  description: 'A group road-trip planner for the US, designed from the first survey to the live product. Founding designer and UI/UX lead.',
}

export default function TrinnerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
