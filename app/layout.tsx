import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { themeInitScript } from '@/components/ThemeToggle'
import { profile, SITE_URL } from '@/data/siteData'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' })
const mono = JetBrains_Mono({
  subsets: ['latin'],
  // 600/700 are downloaded only on pages that use them (such as /scratee).
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: profile.fullName, template: `%s · ${profile.fullName}` },
  description: profile.description,
  authors: [{ name: profile.fullName, url: SITE_URL }],
  creator: profile.fullName,
  alternates: {
    types: {
      'application/rss+xml': [{ url: '/rss.xml', title: `${profile.fullName} RSS Feed` }],
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: profile.fullName,
    title: profile.fullName,
    description: profile.description,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${profile.fullName} · Systems Engineering Essays & Notes`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: profile.fullName,
    description: profile.description,
    creator: '@ashutoshrana_20',
    images: ['/twitter-image.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FCFCFB' },
    { media: '(prefers-color-scheme: dark)', color: '#0D1117' },
  ],
}

// Shared by the main site and the SCRATEE landing page. The editorial header
// and footer live in components/SiteChrome.tsx, used by app/(site)/layout.tsx.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The init script adds `dark` before hydration, so React must not complain.
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${profile.fullName} RSS Feed`}
          href="/rss.xml"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
