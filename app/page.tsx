import PostList from '@/components/PostList'
import TopicLinks from '@/components/TopicLinks'
import { getAllPosts, getAllTopics } from '@/lib/posts'
import { profile } from '@/data/siteData'

export default function Home() {
  return (
    <>
      {/* The header already shows the name; keep a heading for screen readers. */}
      <h1 className="sr-only">{profile.fullName}</h1>

      <p className="mb-9 max-w-[62ch] text-[1.02rem] leading-[1.75] text-muted">{profile.tagline}</p>

      <nav aria-label="Topics" className="mb-8">
        <TopicLinks topics={getAllTopics()} />
      </nav>

      <section aria-label="All posts">
        <PostList posts={getAllPosts()} />
      </section>
    </>
  )
}
