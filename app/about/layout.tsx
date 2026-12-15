import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About · Sanjana Gangishetty',
  description: '~7 years in design, ~3 in product. Started in interior spaces, moved into product design. Now building AI-powered products that people actually trust.',
  alternates: { canonical: 'https://gangishettysanjana.com/about' },
  openGraph: {
    title: 'About · Sanjana Gangishetty',
    description: '~7 years in design, ~3 in product. Started in interior spaces, moved into product design. Now building AI-powered products that people actually trust.',
    url: 'https://gangishettysanjana.com/about',
    images: [{ url: 'https://gangishettysanjana.com/og-image.jpg', width: 1200, height: 630, alt: 'Sanjana Gangishetty – Product Designer' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://gangishettysanjana.com/og-image.jpg'],
  },
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
