import type { Metadata } from 'next'
import PostList from '@/components/PostList'
import TopicLinks from '@/components/TopicLinks'
import { profile, SITE_URL } from '@/data/siteData'
import { topicLabel } from '@/data/topics'
import { getAllTopics, getPostsByTopic } from '@/lib/posts'

// Do not add `dynamicParams = false`; Next 14.2's dev server rejects it under `output: 'export'`.
export function generateStaticParams() {
  return getAllTopics().map((topic) => ({ topic }))
}

export function generateMetadata({ params }: { params: { topic: string } }): Metadata {
  const label = topicLabel(params.topic)
  const description = `Essays and technical notes on ${label} by ${profile.fullName}.`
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
  const items = getPostsByTopic(params.topic)

  return (
    <>
      <h1 className="mb-6 text-[1.5rem] font-semibold tracking-tight">{label}</h1>
      <nav aria-label="Filter by topic" className="mb-7">
        <TopicLinks topics={getAllTopics()} current={params.topic} />
      </nav>
      <section aria-label={`${label} entries`}>
        <PostList
          posts={items}
          showKind
          empty={`No published essays or notes filed under ${label} yet.`}
        />
      </section>
    </>
  )
}
