import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FlairX · Redesigning the Recruiter Workflow · Sanjana Gangishetty',
  description: 'Recruiters distrust AI when they can\'t see inside it. I redesigned FlairX\'s workflow to make every decision explainable, cutting review time from 2 hours to 30 minutes.',
  alternates: { canonical: 'https://gangishettysanjana.com/projects/flairx' },
  openGraph: {
    title: 'FlairX · Redesigning the Recruiter Workflow · Sanjana Gangishetty',
    description: 'Recruiters distrust AI when they can\'t see inside it. I redesigned FlairX\'s workflow to make every decision explainable, cutting review time from 2 hours to 30 minutes.',
    url: 'https://gangishettysanjana.com/projects/flairx',
    images: [{ url: 'https://gangishettysanjana.com/flairx/overview.png', width: 1200, height: 630, alt: 'FlairX recruiter workflow redesign by Sanjana Gangishetty' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://gangishettysanjana.com/flairx/overview.png'],
  },
}

export default function FlairXLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
