import Link from 'next/link'
import SiteChrome from '@/components/SiteChrome'

// Night: a road of red light trails running into a crimson and teal spiral
// galaxy. Day: the same scene with its lightness flipped, so it reads as a
// pale rose and teal sky. Raw <img> paths need the base path on GitHub Pages.
const base = process.env.BASE_PATH || ''
const alt = 'A road lined with pine trees and streaks of light, running toward a vast spiral galaxy'

export default function NotFound() {
  // Outside the (site) route group, so it adds the blog chrome itself.
  return (
    <SiteChrome>
    <div className="text-center">
      {/* Lazy-loading means the hidden version is never downloaded. */}
      <img
        src={`${base}/images/404-day.webp`}
        alt={alt}
        width={1024}
        height={1024}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full rounded-lg border border-border object-cover dark:hidden"
      />
      <img
        src={`${base}/images/404-night.webp`}
        alt={alt}
        width={1024}
        height={1024}
        loading="lazy"
        decoding="async"
        className="hidden aspect-[4/3] w-full rounded-lg border border-border object-cover shadow-[0_0_40px_rgb(var(--accent)/0.18)] dark:block"
      />

      <p aria-hidden="true" className="mt-10 font-mono text-7xl font-medium tracking-tight sm:text-8xl">
        {/* Separate colors: a crimson-to-teal gradient turns grey in the middle. */}
        <span className="text-accent">4</span>
        <span className="text-fg">0</span>
        <span className="text-link">4</span>
      </p>
      <h1 className="mt-3 text-[1.45rem] font-medium tracking-tight sm:text-[1.65rem]">
        <span className="sr-only">Page not found: </span>Lost somewhere in time
      </h1>
      <p className="mx-auto mt-3 max-w-md text-muted">
        This page doesn&apos;t exist, or the road that led here has moved.
      </p>

      <ul className="mt-8 flex justify-center gap-6 font-mono text-[0.84rem]">
        <li>
          <Link href="/" className="text-link transition-colors hover:text-accent">
            ← Back to blogs
          </Link>
        </li>
        <li>
          <Link href="/projects" className="text-link transition-colors hover:text-accent">
            Projects
          </Link>
        </li>
      </ul>
    </div>
    </SiteChrome>
  )
}
