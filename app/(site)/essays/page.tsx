import type { Metadata } from 'next'
import PostList from '@/components/PostList'
import { getAllEssays } from '@/lib/posts'

const description = 'Longer, more considered pieces. Fewer of them, each worked over.'

export const metadata: Metadata = {
  title: 'Essays',
  description,
  openGraph: { title: 'Essays', description },
}

export default function EssaysIndex() {
  return (
    <>
      <h1 className="mb-3 text-[1.45rem] font-medium tracking-tight">Essays</h1>
      <p className="mb-9 max-w-[62ch] text-[1.02rem] leading-[1.75] text-muted">{description}</p>
      <section aria-label="All essays">
        <PostList posts={getAllEssays()} empty="No essays yet." />
      </section>
    </>
  )
}
