import type { Metadata } from 'next'
import PostList from '@/components/PostList'
import TopicLinks from '@/components/TopicLinks'
import { profile, SITE_URL } from '@/data/siteData'
import { CORE_TOPICS, topicDescription, topicLabel } from '@/data/topics'
import { getAllTopics, getPostsByTopic } from '@/lib/posts'

// Do not add `dynamicParams = false`; Next 14.2's dev server rejects it under `output: 'export'`.
export function generateStaticParams() {
  return getAllTopics().map((topic) => ({ topic }))
}

export function generateMetadata({ params }: { params: { topic: string } }): Metadata {
  const label = topicLabel(params.topic)
  const description =
    topicDescription(params.topic) ?? `Essays and technical notes on ${label} by ${profile.fullName}.`
  const url = `${SITE_URL}/topics/${params.topic}`
  return {
    title: label,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${label} · ${profile.fullName}`, description, url, type: 'website' },
  }
}

export default function TopicPage({ params }: { params: { topic: string } }) {
  const label = topicLabel(params.topic)
  const intro = topicDescription(params.topic)
  const items = getPostsByTopic(params.topic)

  return (
    <>
      <h1 className={intro ? 'mb-3 text-[1.5rem] font-semibold tracking-tight' : 'mb-6 text-[1.5rem] font-semibold tracking-tight'}>
        {label}
      </h1>
      {intro && <p className="mb-8 max-w-[64ch] text-[1rem] leading-[1.72] text-muted">{intro}</p>}
      <nav aria-label="Filter by topic" className="mb-7">
        <TopicLinks topics={CORE_TOPICS} current={params.topic} />
      </nav>
      <section aria-label={`${label} entries`}>
        <PostList
          posts={items}
          showKind
          empty={`No published notes or lab reports filed under ${label} yet.`}
        />
      </section>
    </>
  )
}
