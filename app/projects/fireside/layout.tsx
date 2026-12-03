import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Fireside · Interactive Wildfire Exhibit · Sanjana Gangishetty',
  description: 'A 3D projected table that teaches wildfire science to anyone who walks up, no instructions needed. Deployed at 4 public events for CU Boulder, ages 8 to 80.',
  alternates: { canonical: 'https://gangishettysanjana.com/projects/fireside' },
  openGraph: {
    title: 'Fireside · Interactive Wildfire Exhibit · Sanjana Gangishetty',
    description: 'A 3D projected table that teaches wildfire science to anyone who walks up, no instructions needed. Deployed at 4 public events for CU Boulder, ages 8 to 80.',
    url: 'https://gangishettysanjana.com/projects/fireside',
    images: [{ url: 'https://gangishettysanjana.com/projects/fireside/thumbnail.png', width: 1200, height: 630, alt: 'Fireside interactive wildfire exhibit by Sanjana Gangishetty' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://gangishettysanjana.com/projects/fireside/thumbnail.png'],
  },
}

export default function FiresideLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
