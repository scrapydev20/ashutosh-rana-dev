import type { Metadata } from 'next'
import PostList from '@/components/PostList'
import { profile, SITE_URL } from '@/data/siteData'
import { getAllEssays } from '@/lib/posts'

const description = 'Long-form essays on systems thinking, engineering discipline, and technical craft.'

export const metadata: Metadata = {
  title: 'Essays',
  description,
  alternates: { canonical: `${SITE_URL}/essays` },
  openGraph: {
    title: `Essays · ${profile.fullName}`,
    description,
    url: `${SITE_URL}/essays`,
    type: 'website',
  },
}

export default function EssaysIndex() {
  return (
    <>
      <h1 className="mb-3 text-[1.5rem] font-semibold tracking-tight">Essays</h1>
      <p className="mb-9 max-w-[64ch] text-[1rem] leading-[1.72] text-muted">{description}</p>
      <section aria-label="All essays">
        <PostList posts={getAllEssays()} empty="No essays published yet." />
      </section>
    </>
  )
}
