import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import Navigation from '@/components/Navigation'
import SmoothScroll from '@/components/SmoothScroll'
import ChatWidget from '@/components/ChatWidget'
import Footer from '@/components/Footer'
import Intro from '@/components/Intro'
import { PHProvider } from './providers'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://gangishettysanjana.com'),
  // Relative canonical: resolves to each page's own URL. Pages that set their own canonical override it.
  alternates: { canonical: './' },
  title: 'Sanjana Gangishetty · Product Designer',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: '16x16 32x32', type: 'image/x-icon' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon-32.png',
    apple: '/apple-touch-icon.png',
  },
  description:
    'Product Designer and UX Designer based in the United States. I make complex things feel obvious, and I am currently open to full-time roles.',
  keywords: [
    'Product Designer', 'UX Designer', 'AI Product Designer',
    'Sanjana Gangishetty', 'Portfolio', 'CU Boulder', 'Design',
  ],
  openGraph: {
    title: 'Sanjana Gangishetty · Product Designer',
    description: 'Product Designer who makes the complex feel obvious.',
    url: 'https://gangishettysanjana.com',
    siteName: 'Sanjana Gangishetty',
    type: 'website',
    images: [{ url: 'https://gangishettysanjana.com/og-image.jpg', width: 1200, height: 630, alt: 'Sanjana Gangishetty – Product Designer portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sanjana Gangishetty · Product Designer',
    description: 'Product Designer who makes the complex feel obvious.',
    images: ['https://gangishettysanjana.com/og-image.jpg'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className=""
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Sanjana Gangishetty',
              jobTitle: 'Product Designer',
              url: 'https://gangishettysanjana.com',
              sameAs: ['https://www.linkedin.com/in/sanjana-gangishetty'],
            }),
          }}
        />
        <link rel="preconnect" href="https://api.fontshare.com"/>
        <link href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,600,700,800&display=swap" rel="stylesheet"/>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>
      </head>
      <body className="bg-white text-roasted antialiased">
        <PHProvider>
          <a href="#main-content" className="skip-to-main">Skip to main content</a>
          <Intro />
          <SmoothScroll />
          <Navigation />
          <div id="main-content">
          {children}
          </div>
          <Footer />
          <ChatWidget />
        </PHProvider>
        <Analytics />
      </body>
    </html>
  )
}
