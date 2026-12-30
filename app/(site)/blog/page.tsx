import type { Metadata } from 'next'
import PostList from '@/components/PostList'
import TopicLinks from '@/components/TopicLinks'
import { profile, SITE_URL } from '@/data/siteData'
import { CORE_TOPICS } from '@/data/topics'
import { getAllPosts } from '@/lib/posts'

const description =
  'Daily engineering lab reports and technical notes on Rust, computational time (physical vs. monotonic clocks, drift, skew, Lamport/HLC, and event ordering), and distributed systems.'

export const metadata: Metadata = {
  title: 'Notes',
  description,
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: `Notes · ${profile.fullName}`,
    description,
    url: `${SITE_URL}/blog`,
    type: 'website',
  },
}

export default function BlogIndex() {
  return (
    <>
      <h1 className="mb-3 text-[1.5rem] font-semibold tracking-tight">Research Notes</h1>
      <p className="mb-8 max-w-[64ch] text-[1rem] leading-[1.72] text-muted">{description}</p>
      <nav aria-label="Filter by topic" className="mb-7">
        <TopicLinks topics={CORE_TOPICS} />
      </nav>
      <section aria-label="Research notes">
        <PostList posts={getAllPosts()} />
      </section>
    </>
  )
}
