'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

/** Primary nav. "Blogs" stays active on posts, topics and the post index. */
export default function SiteNav() {
  const path = usePathname()
  const blogs = path === '/' || path.startsWith('/blog') || path.startsWith('/topics')
  const essays = path.startsWith('/essays')
  const projects = path.startsWith('/projects')
  const about = path.startsWith('/about')

  return (
    <nav aria-label="Primary" className="flex items-center gap-6 font-mono text-[0.82rem]">
      <Link href="/" className="nav-link py-1" aria-current={blogs ? 'page' : undefined}>
        Blogs
      </Link>
      <Link href="/essays" className="nav-link py-1" aria-current={essays ? 'page' : undefined}>
        Essays
      </Link>
      <Link href="/projects" className="nav-link py-1" aria-current={projects ? 'page' : undefined}>
        Projects
      </Link>
      <Link href="/about" className="nav-link py-1" aria-current={about ? 'page' : undefined}>
        About
      </Link>
    </nav>
  )
}
