import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Meridian · Risk Console Redesign · Sanjana Gangishetty',
  description: 'Wealth advisors were spending 40 minutes hunting for over-exposed clients. I redesigned the risk console. Now it takes 30 seconds.',
  alternates: { canonical: 'https://gangishettysanjana.com/projects/meridian' },
  openGraph: {
    title: 'Meridian · Risk Console Redesign · Sanjana Gangishetty',
    description: 'Wealth advisors were spending 40 minutes hunting for over-exposed clients. I redesigned the risk console. Now it takes 30 seconds.',
    url: 'https://gangishettysanjana.com/projects/meridian',
    images: [{ url: 'https://gangishettysanjana.com/og-image.jpg', width: 1200, height: 630, alt: 'Meridian risk console redesign by Sanjana Gangishetty' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://gangishettysanjana.com/og-image.jpg'],
  },
}

export default function MeridianLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
