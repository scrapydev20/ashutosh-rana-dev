import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PostArticle from '@/components/PostArticle'
import { profile, SITE_URL } from '@/data/siteData'
import { getAllEssays, getEssayBySlug } from '@/lib/posts'

// Same static export constraint as app/(site)/blog/[slug]/page.tsx.
export function generateStaticParams() {
  const params = getAllEssays().map((essay) => ({ slug: essay.slug }))
  return params.length > 0 ? params : [{ slug: '_empty' }]
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const essay = getEssayBySlug(params.slug)
  if (!essay) return {}
  const url = `${SITE_URL}${essay.href}`

  return {
    title: essay.title,
    description: essay.description,
    alternates: { canonical: url },
    openGraph: {
      title: essay.title,
      description: essay.description,
      url,
      type: 'article',
      publishedTime: essay.date,
      ...(essay.updated ? { modifiedTime: essay.updated } : {}),
      authors: [profile.fullName],
      tags: essay.topics,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: essay.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: essay.title,
      description: essay.description,
      images: ['/twitter-image.png'],
    },
  }
}

export default function EssayPage({ params }: { params: { slug: string } }) {
  const essay = getEssayBySlug(params.slug)
  if (!essay) notFound()

  return <PostArticle post={essay} backHref="/essays" backLabel="Back to essays" />
}
