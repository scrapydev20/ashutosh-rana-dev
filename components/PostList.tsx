import Link from 'next/link'
import type { Post } from '@/lib/posts'
import { topicLabel } from '@/data/topics'
import { formatDate, formatMonth } from '@/lib/utils'

export default function PostList({
  posts,
  empty = 'No entries published here yet.',
  showKind = false,
}: {
  posts: Post[]
  empty?: string
  showKind?: boolean
}) {
  if (posts.length === 0) {
    return <p className="text-[0.96rem] text-muted">{empty}</p>
  }

  return (
    <ul className="flex flex-col">
      {posts.map((post) => (
        <li key={`${post.kind}-${post.slug}`} className="row">
          <Link
            href={post.href}
            className="flex flex-col justify-between gap-1.5 py-[1.05rem] sm:flex-row sm:items-baseline sm:gap-6"
          >
            <div className="min-w-0">
              <h2 className="row-title text-[1.02rem] font-normal leading-[1.45]">{post.title}</h2>
            </div>

            <span className="shrink-0 whitespace-nowrap font-mono text-[0.75rem] text-muted">
              {showKind && post.kind === 'essay' && (
                <>
                  <span className="text-accent">Essay</span>
                  <span aria-hidden="true" className="mx-1.5 text-muted/50">
                    ·
                  </span>
                </>
              )}
              {post.topics.length > 0 && (
                <>
                  <span>{topicLabel(post.topics[0])}</span>
                  <span aria-hidden="true" className="mx-1.5 text-muted/50">
                    ·
                  </span>
                </>
              )}
              <span>{post.readingTime} min</span>
              <span aria-hidden="true" className="mx-1.5 text-muted/50">
                ·
              </span>
              <time dateTime={post.date} title={formatDate(post.date)}>
                {formatMonth(post.date)}
              </time>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
