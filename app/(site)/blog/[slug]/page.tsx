import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import PostArticle from '@/components/PostArticle'
import { getAllPosts, getPostBySlug } from '@/lib/posts'

// Don't add `export const dynamicParams = false` here: in Next 14.2 the dev
// server rejects it under `output: 'export'` with a misleading "missing
// generateStaticParams()" error. Static export only emits the slugs below
// anyway, and unknown slugs hit notFound() in dev.
export function generateStaticParams() {
  const params = getAllPosts().map((post) => ({ slug: post.slug }))
  // Next 14's static export fails on an empty list, so while content/posts is
  // empty we emit one placeholder that resolves to the 404 page.
  return params.length > 0 ? params : [{ slug: '_empty' }]
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      tags: post.topics,
    },
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  return <PostArticle post={post} backHref="/" backLabel="Back to blogs" />
}
