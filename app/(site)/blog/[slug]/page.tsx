import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PostArticle from '@/components/PostArticle'
import { profile, SITE_URL } from '@/data/siteData'
import { getAllPosts, getPostBySlug } from '@/lib/posts'

// Do not add `dynamicParams = false`: Next 14.2 rejects it under `output: 'export'`.
export function generateStaticParams() {
  const params = getAllPosts().map((post) => ({ slug: post.slug }))
  return params.length > 0 ? params : [{ slug: '_empty' }]
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug)
  if (!post) return {}
  const url = `${SITE_URL}${post.href}`

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: 'article',
      publishedTime: post.date,
      ...(post.updated ? { modifiedTime: post.updated } : {}),
      authors: [profile.fullName],
      tags: post.topics,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: ['/twitter-image.png'],
    },
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  return <PostArticle post={post} backHref="/" backLabel="Back to writing" />
}
