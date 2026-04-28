import type { Metadata, Viewport } from 'next'
import './globals.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Whomst — which cursed character are you?',
    template: '%s · Whomst',
  },
  description:
    'Take 30 questions. Get one of 120+ characters that range from chaotic witch to Roomba with trauma. Find out whomst.',
  openGraph: {
    type: 'website',
    siteName: 'Whomst',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#F5EFE6',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-parchment text-ink">{children}</body>
    </html>
  )
}
