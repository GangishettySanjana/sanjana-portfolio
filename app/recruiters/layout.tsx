import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'For Recruiters · Sanjana Gangishetty',
  description: 'Paste a job description to see how Sanjana Gangishetty\'s product design experience matches the role.',
}

export default function RecruitersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
