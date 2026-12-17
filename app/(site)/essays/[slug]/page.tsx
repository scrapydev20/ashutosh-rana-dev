import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PostArticle from '@/components/PostArticle'
import { getAllEssays, getEssayBySlug } from '@/lib/posts'

// Same constraints as app/(site)/blog/[slug]/page.tsx: no `dynamicParams =
// false`, and a placeholder param while content/essays is empty.
export function generateStaticParams() {
  const params = getAllEssays().map((essay) => ({ slug: essay.slug }))
  return params.length > 0 ? params : [{ slug: '_empty' }]
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const essay = getEssayBySlug(params.slug)
  if (!essay) return {}
  return {
    title: essay.title,
    description: essay.description,
    openGraph: {
      title: essay.title,
      description: essay.description,
      type: 'article',
      publishedTime: essay.date,
      tags: essay.topics,
    },
  }
}

export default function EssayPage({ params }: { params: { slug: string } }) {
  const essay = getEssayBySlug(params.slug)
  if (!essay) notFound()

  return <PostArticle post={essay} backHref="/essays" backLabel="Back to essays" />
}
