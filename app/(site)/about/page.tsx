import type { Metadata } from 'next'
import Link from 'next/link'
import { profile } from '@/data/siteData'

export const metadata: Metadata = { title: 'About' }

export default function About() {
  return (
    <>
      <h1 className="mb-6 text-[1.45rem] font-medium tracking-tight">About</h1>

      <section className="space-y-5 text-fg/90">
        {profile.intro.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>

      <p className="mt-10 border-t border-border pt-7 font-mono text-[0.84rem]">
        <Link href="/projects" className="text-link transition-colors hover:text-accent">
          See what I&apos;m building →
        </Link>
      </p>
    </>
  )
}
