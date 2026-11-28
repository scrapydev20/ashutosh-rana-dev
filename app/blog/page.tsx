import type { Metadata } from 'next'
import PostList from '@/components/PostList'
import TopicLinks from '@/components/TopicLinks'
import { getAllPosts, getAllTopics } from '@/lib/posts'

export const metadata: Metadata = { title: 'All posts' }

export default function BlogIndex() {
  return (
    <>
      <h1 className="mb-6 text-[1.45rem] font-medium tracking-tight">All posts</h1>
      <nav aria-label="Topics" className="mb-8">
        <TopicLinks topics={getAllTopics()} />
      </nav>
      <section>
        <PostList posts={getAllPosts()} />
      </section>
    </>
  )
}
