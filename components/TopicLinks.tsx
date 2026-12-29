import Link from 'next/link'
import { topicLabel } from '@/data/topics'

/** Row of topic filter pills. Set `allActive` explicitly when viewing the unified homepage. */
export default function TopicLinks({
  topics,
  current,
  allActive = false,
}: {
  topics: string[]
  current?: string
  allActive?: boolean
}) {
  return (
    <ul className="flex flex-wrap items-center gap-2">
      <li>
        <Link href="/" className="filter-pill" aria-current={allActive && !current ? 'page' : undefined}>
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
