'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** Primary site navigation. */
export default function SiteNav() {
  const path = usePathname()
  const writing = path === '/' || path.startsWith('/blog') || path.startsWith('/topics')
  const essays = path.startsWith('/essays')
  const projects = path.startsWith('/projects')
  const about = path.startsWith('/about')

  return (
    <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[0.82rem]">
      <Link href="/" className="nav-link" aria-current={writing ? 'page' : undefined}>
        Writing
      </Link>
      <Link href="/essays" className="nav-link" aria-current={essays ? 'page' : undefined}>
        Essays
      </Link>
      <Link href="/projects" className="nav-link" aria-current={projects ? 'page' : undefined}>
        Projects
      </Link>
      <Link href="/about" className="nav-link" aria-current={about ? 'page' : undefined}>
        About
      </Link>
    </nav>
  )
}
