import type { Metadata } from 'next'
import Link from 'next/link'
import ExternalLink from '@/components/ExternalLink'
import { profile, SITE_URL, socialList } from '@/data/siteData'

const description =
  'Background, systems engineering focus, and technical writing archive of Ashutosh Rana.'

export const metadata: Metadata = {
  title: 'About',
  description,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: `About · ${profile.fullName}`,
    description,
    url: `${SITE_URL}/about`,
    type: 'profile',
  },
}

export default function About() {
  return (
    <>
      <h1 className="mb-6 text-[1.5rem] font-semibold tracking-tight">About</h1>

      <section className="space-y-5 text-[1.03rem] leading-[1.75] text-fg/90">
        {profile.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      <section aria-labelledby="focus-heading" className="mt-10 border-t border-border pt-7">
        <h2 id="focus-heading" className="mb-3 font-mono text-[0.78rem] uppercase tracking-wider text-muted">
          Core Areas
        </h2>
        <ul className="space-y-2 text-[0.98rem] text-fg/90">
          <li>Production backend systems in Go, TypeScript, and Node.js</li>
          <li>Systems programming and deterministic tooling in Rust</li>
          <li>Computational time: physical vs. monotonic clocks, drift, skew, Lamport/HLC, and event ordering</li>
          <li>Distributed systems, storage engines, and consensus internals</li>
        </ul>
      </section>

      <section aria-labelledby="elsewhere-heading" className="mt-10 border-t border-border pt-7">
        <h2 id="elsewhere-heading" className="mb-3 font-mono text-[0.78rem] uppercase tracking-wider text-muted">
          Links
        </h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[0.84rem]">
          {socialList.map((social) => (
            <li key={social.label}>
              <ExternalLink href={social.href} className="text-link underline underline-offset-4 hover:text-accent">
                {social.label}
              </ExternalLink>
            </li>
          ))}
          <li>
            <Link href="/projects" className="text-link underline underline-offset-4 hover:text-accent">
              Projects
            </Link>
          </li>
        </ul>
      </section>
    </>
  )
}
