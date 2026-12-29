import Link from 'next/link'
import CodeBlockCopy from '@/components/CodeBlockCopy'
import { profile, SITE_URL } from '@/data/siteData'
import { topicLabel } from '@/data/topics'
import { getSeriesPosts, type Post } from '@/lib/posts'
import { formatDate } from '@/lib/utils'

/** A full essay or research note: back link, editorial header, optional TOC,
 *  rendered markdown with copyable code blocks, optional series links, and JSON-LD. */
export default function PostArticle({
  post,
  backHref,
  backLabel,
}: {
  post: Post
  backHref: string
  backLabel: string
}) {
  const seriesPosts = post.series ? getSeriesPosts(post.series) : []
  const canonicalUrl = `${SITE_URL}${post.href}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': post.kind === 'essay' ? 'TechArticle' : 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    ...(post.updated ? { dateModified: post.updated } : {}),
    author: {
      '@type': 'Person',
      name: profile.fullName,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Person',
      name: profile.fullName,
      url: SITE_URL,
    },
    mainEntityOfPage: canonicalUrl,
    url: canonicalUrl,
    ...(post.topics.length > 0 ? { keywords: post.topics.map(topicLabel) } : {}),
  }

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href={backHref}
        className="no-print mb-7 inline-flex min-h-[36px] items-center gap-2 font-mono text-[0.8rem] text-muted transition-colors hover:text-link"
      >
        <span aria-hidden="true">←</span>
        <span>{backLabel}</span>
      </Link>

      <header className="mb-8 border-b border-border pb-6">
        {post.series && (
          <p className="mb-2 font-mono text-[0.75rem] uppercase tracking-wider text-accent">
            Series: {post.series}
          </p>
        )}
        <h1 className="mb-4 text-[1.65rem] font-semibold leading-[1.28] tracking-tight sm:text-[1.95rem]">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.76rem] text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.updated && (
            <>
              <span aria-hidden="true" className="text-muted/50">
                ·
              </span>
              <span>
                Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </span>
            </>
          )}
          <span aria-hidden="true" className="text-muted/50">
            ·
          </span>
          <span>{post.readingTime} min read</span>
          {post.topics.length > 0 && (
            <>
              <span aria-hidden="true" className="text-muted/50">
                ·
              </span>
              <ul aria-label="Topics" className="flex flex-wrap gap-1.5">
                {post.topics.map((t) => (
                  <li key={t}>
                    <Link
                      href={`/topics/${t}`}
                      className="inline-block rounded border border-border bg-surface px-2 py-0.5 text-fg transition-colors hover:border-link hover:text-link"
                    >
                      {topicLabel(t)}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </header>

      {post.headings.length >= 3 && (
        <nav
          aria-label="Table of contents"
          className="mb-9 rounded-lg border border-border bg-surface/70 px-5 py-4"
        >
          <p className="mb-2.5 font-mono text-[0.74rem] uppercase tracking-wider text-muted">
            Contents
          </p>
          <ol className="space-y-1.5 text-[0.9rem] leading-snug">
            {post.headings.map((heading) => (
              <li key={heading.id} className={heading.depth === 3 ? 'pl-4' : undefined}>
                <a
                  href={`#${heading.id}`}
                  className="text-muted transition-colors hover:text-link hover:underline hover:underline-offset-4"
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <CodeBlockCopy>
        <div className="prose prose-site" dangerouslySetInnerHTML={{ __html: post.html }} />
      </CodeBlockCopy>

      {seriesPosts.length > 1 && post.series && (
        <aside
          aria-labelledby="series-heading"
          className="no-print mt-12 rounded-lg border border-border bg-surface/60 px-5 py-4"
        >
          <p
            id="series-heading"
            className="mb-2.5 font-mono text-[0.74rem] uppercase tracking-wider text-muted"
          >
            Series: {post.series}
          </p>
          <ol className="space-y-1.5 text-[0.94rem]">
            {seriesPosts.map((item, idx) => {
              const current = item.slug === post.slug && item.kind === post.kind
              return (
                <li key={`${item.kind}-${item.slug}`} className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[0.76rem] text-muted">{idx + 1}.</span>
                  {current ? (
                    <span className="font-medium text-fg" aria-current="page">
                      {item.title}
                    </span>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-link underline underline-offset-4 transition-colors hover:text-accent"
                    >
                      {item.title}
                    </Link>
                  )}
                </li>
              )
            })}
          </ol>
        </aside>
      )}
    </article>
  )
}
