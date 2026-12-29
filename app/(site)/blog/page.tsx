import type { Metadata } from 'next'
import PostList from '@/components/PostList'
import TopicLinks from '@/components/TopicLinks'
import { profile, SITE_URL } from '@/data/siteData'
import { getAllPosts, getAllTopics } from '@/lib/posts'

const description = 'Technical research notes on Rust, time and clocks in distributed systems, protocols, and AI workflows.'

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
        <TopicLinks topics={getAllTopics()} />
      </nav>
      <section aria-label="Research notes">
        <PostList posts={getAllPosts()} />
      </section>
    </>
  )
}
