import type { Metadata, Viewport } from 'next'
import { SCRATEE_URL } from '@/data/scratee'

const title = 'SCRATEE: Exact Technical Term Extraction | Early Access Waitlist'
const description =
  'SCRATEE automatically pulls exact identifiers, error codes, function names, and domain terms out of dense documentation. Join the early access waitlist.'

export const metadata: Metadata = {
  // `absolute` skips the blog's "%s · Ashutosh Rana" title template.
  title: { absolute: title },
  description,
  alternates: { canonical: SCRATEE_URL },
  openGraph: { title, description, url: SCRATEE_URL, siteName: 'SCRATEE', type: 'website' },
  twitter: { card: 'summary', title, description },
}

export const viewport: Viewport = { themeColor: '#09090b' }

// Outside the (site) route group: no blog header, banner or footer.
// Always dark, whatever the blog's theme toggle says. Overriding --link makes
// the site-wide focus ring amber here instead of teal.
export default function ScrateeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      id="top"
      className="min-h-screen bg-scratee-obsidian text-base leading-normal text-scratee-ink [--link:245_158_11] [color-scheme:dark]"
    >
      {children}
    </div>
  )
}
