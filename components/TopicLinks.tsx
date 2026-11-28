import Link from 'next/link'
import { topicLabel } from '@/data/topics'

/** Row of topic filter pills. `current` is the topic being viewed; with no
 *  `current`, the leading "All" pill is marked active. */
export default function TopicLinks({ topics, current }: { topics: string[]; current?: string }) {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      <li>
        <Link href="/" className="filter-pill" aria-current={current ? undefined : 'page'}>
          All
        </Link>
      </li>
      {topics.map((t) => (
        <li key={t}>
          <Link
            href={`/topics/${t}`}
            className="filter-pill"
            aria-current={t === current ? 'page' : undefined}
          >
            {topicLabel(t)}
          </Link>
        </li>
      ))}
    </ul>
  )
}
