import Link from 'next/link'
import ExternalLink from '@/components/ExternalLink'
import SiteNav from '@/components/SiteNav'
import ThemeToggle from '@/components/ThemeToggle'
import { profile, socialList } from '@/data/siteData'

/** Editorial site chrome: restrained header, single reading column, and footer.
 *  Used by the (site) route group and the 404 page; /scratee has its own layout. */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-column flex-col px-5 pb-16 sm:px-8">
      <header className="no-print mb-10 flex flex-wrap items-center justify-between gap-x-5 gap-y-1 border-b border-border py-4 sm:mb-12 sm:flex-nowrap sm:py-6">
        <Link
          href="/"
          className="order-1 inline-flex min-h-[44px] items-center text-[1.06rem] font-semibold tracking-tight text-fg transition-colors hover:text-link"
        >
          {profile.fullName}
        </Link>
        <div className="order-3 w-full sm:order-2 sm:ml-auto sm:w-auto">
          <SiteNav />
        </div>
        <div className="order-2 flex items-center gap-3 sm:order-3">
          <span aria-hidden="true" className="hidden h-4 w-px bg-border sm:inline-block" />
          <ThemeToggle />
        </div>
      </header>

      <main id="main" tabIndex={-1} className="min-h-[55vh] flex-1 focus:outline-none">
        {children}
      </main>

      <footer className="no-print mt-20 flex flex-col justify-between gap-4 border-t border-border pt-7 font-mono text-[0.76rem] text-muted sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {socialList.map((social) => (
            <li key={social.label}>
              <ExternalLink href={social.href} className="transition-colors hover:text-link">
                {social.label}
              </ExternalLink>
            </li>
          ))}
          <li>
            <a href="/rss.xml" className="transition-colors hover:text-link">
              RSS
            </a>
          </li>
        </ul>
      </footer>
    </div>
  )
}
