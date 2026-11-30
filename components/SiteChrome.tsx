import Link from 'next/link'
import ExternalLink from '@/components/ExternalLink'
import HorizonBanner from '@/components/HorizonBanner'
import SiteNav from '@/components/SiteNav'
import ThemeToggle from '@/components/ThemeToggle'
import { profile, socials } from '@/data/siteData'

/** The blog's header, banner, reading column and footer. Used by the (site)
 *  route group and the 404 page; the SCRATEE landing page has its own. */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="signature-bar" aria-hidden="true" />
      <HorizonBanner />

      <div className="mx-auto flex min-h-[calc(100vh-200px)] w-full max-w-column flex-col px-5 pb-16 sm:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 pb-10 pt-8 sm:pb-12 sm:pt-10">
          <Link
            href="/"
            className="brand-link text-[1.08rem] font-medium tracking-tight text-fg hover:text-link"
          >
            {profile.fullName}
            <span className="brand-dot" aria-hidden="true" />
          </Link>
          <div className="flex items-center gap-5">
            <SiteNav />
            <span aria-hidden="true" className="h-5 w-px bg-border" />
            <ThemeToggle />
          </div>
        </header>

        <main id="main" tabIndex={-1} className="view-fade min-h-[55vh] flex-1 focus:outline-none">
          {children}
        </main>

        <footer className="mt-20 flex flex-col justify-between gap-4 border-t border-border pt-8 font-mono text-[0.76rem] text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.fullName}
          </p>
          <ul className="flex items-center gap-5">
            <li>
              <ExternalLink href={socials.github.href} className="transition-colors hover:text-link">
                {socials.github.label}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={socials.x.href} className="transition-colors hover:text-link">
                {socials.x.label}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={socials.instagram.href} className="transition-colors hover:text-link">
                {socials.instagram.label}
              </ExternalLink>
            </li>
          </ul>
        </footer>
      </div>
    </>
  )
}
