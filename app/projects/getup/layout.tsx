import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GetUp · Pre-Order Pop-Up Campaign · Sanjana Gangishetty',
  description: 'Three weeks. No copywriter, no brand guidelines, one celebrity backer. Derived the voice, wrote the copy, designed the pop-up. Shipped on time.',
  alternates: { canonical: 'https://gangishettysanjana.com/projects/getup' },
  openGraph: {
    title: 'GetUp · Pre-Order Pop-Up Campaign · Sanjana Gangishetty',
    description: 'Three weeks. No copywriter, no brand guidelines, one celebrity backer. Derived the voice, wrote the copy, designed the pop-up. Shipped on time.',
    url: 'https://gangishettysanjana.com/projects/getup',
    images: [{ url: 'https://gangishettysanjana.com/projects/getup/thumbnail.png', width: 1200, height: 630, alt: 'GetUp pre-order pop-up campaign by Sanjana Gangishetty' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://gangishettysanjana.com/projects/getup/thumbnail.png'],
  },
}

export default function GetUpLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
