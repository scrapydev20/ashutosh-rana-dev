import Link from 'next/link'
import SiteChrome from '@/components/SiteChrome'

export default function NotFound() {
  // Outside the (site) route group, so it wraps itself in SiteChrome.
  return (
    <SiteChrome>
      <div className="py-12">
        <p className="font-mono text-sm text-muted">404</p>
        <h1 className="mt-2 text-[1.6rem] font-semibold tracking-tight text-fg">
          Page not found
        </h1>
        <p className="mt-3 max-w-[54ch] text-[1rem] leading-[1.7] text-muted">
          This URL does not match any published essay, research note, or project page.
        </p>

        <ul className="mt-8 flex flex-wrap gap-6 font-mono text-[0.84rem]">
          <li>
            <Link href="/" className="text-link underline underline-offset-4 transition-colors hover:text-accent">
              Writing index
            </Link>
          </li>
          <li>
            <Link href="/essays" className="text-link underline underline-offset-4 transition-colors hover:text-accent">
              Essays
            </Link>
          </li>
          <li>
            <Link href="/projects" className="text-link underline underline-offset-4 transition-colors hover:text-accent">
              Projects
            </Link>
          </li>
        </ul>
      </div>
    </SiteChrome>
  )
}
