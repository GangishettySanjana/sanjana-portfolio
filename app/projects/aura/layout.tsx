import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aura · Bouquet Customization App · Sanjana Gangishetty',
  description: 'A mobile app for a Hyderabad florist after COVID. Custom bouquets, live inventory, a checkout that feels helped, not processed.',
  alternates: { canonical: 'https://gangishettysanjana.com/projects/aura' },
  openGraph: {
    title: 'Aura · Bouquet Customization App · Sanjana Gangishetty',
    description: 'A mobile app for a Hyderabad florist after COVID. Custom bouquets, live inventory, a checkout that feels helped, not processed.',
    url: 'https://gangishettysanjana.com/projects/aura',
    images: [{ url: 'https://gangishettysanjana.com/projects/aura/thumbnail.png', width: 1200, height: 630, alt: 'Aura bouquet customization app by Sanjana Gangishetty' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://gangishettysanjana.com/projects/aura/thumbnail.png'],
  },
}

export default function AuraLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
