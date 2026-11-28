import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { topicLabel } from '@/data/topics'
import { getAllPosts, getPostBySlug } from '@/lib/posts'
import { formatDateTime } from '@/lib/utils'

// Don't add `export const dynamicParams = false` here: in Next 14.2 the dev
// server rejects it under `output: 'export'` with a misleading "missing
// generateStaticParams()" error. Static export only emits the slugs below
// anyway, and unknown slugs hit notFound() in dev.
export function generateStaticParams() {
  const params = getAllPosts().map((post) => ({ slug: post.slug }))
  // Next 14's static export fails on an empty list, so while content/posts is
  // empty we emit one placeholder that resolves to the 404 page.
  return params.length > 0 ? params : [{ slug: '_empty' }]
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      tags: post.topics,
    },
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  return (
    <article>
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 font-mono text-[0.8rem] text-muted transition-colors hover:text-link"
      >
        <span aria-hidden="true">←</span>
        <span>Back to blogs</span>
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
