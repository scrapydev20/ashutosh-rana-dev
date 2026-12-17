import Link from 'next/link'
import { topicLabel } from '@/data/topics'
import type { Post } from '@/lib/posts'
import { formatDateTime } from '@/lib/utils'

/** A full blog post or essay: back link, header (series, title, topics, date,
 *  reading time) and the rendered markdown body. */
export default function PostArticle({
  post,
  backHref,
  backLabel,
}: {
  post: Post
  backHref: string
  backLabel: string
}) {
  return (
    <article>
      <Link
        href={backHref}
        className="mb-8 inline-flex items-center gap-2 font-mono text-[0.8rem] text-muted transition-colors hover:text-link"
      >
        <span aria-hidden="true">←</span>
        <span>{backLabel}</span>
      </Link>

      <header className="mb-9 border-b border-border pb-7">
        {post.series && (
          <p className="mb-2 font-mono text-[0.76rem] uppercase tracking-wider text-accent">
            {post.series}
          </p>
        )}
        <h1 className="mb-4 text-[1.65rem] font-medium leading-[1.3] tracking-tight sm:text-[1.95rem]">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[0.76rem] text-muted">
          {post.topics.length > 0 && (
            <ul aria-label="Topics" className="flex flex-wrap gap-2">
              {post.topics.map((t) => (
                <li key={t}>
                  <Link
                    href={`/topics/${t}`}
                    className="inline-block rounded-full border border-link/50 bg-link/10 px-2.5 py-0.5 text-link transition-colors hover:border-link"
                  >
                    {topicLabel(t)}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <time dateTime={post.date}>{formatDateTime(post.date)}</time>
          <span aria-hidden="true" className="text-muted/50">
            ·
          </span>
          <span>{post.readingTime} min read</span>
        </div>
      </header>

      <div className="prose prose-site" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  )
}
