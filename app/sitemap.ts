import { MetadataRoute } from 'next'
import { SITE_URL } from '@/data/siteData'
import { getAllEssays, getAllPosts, getAllTopics, getAllWriting } from '@/lib/posts'

export default function sitemap(): MetadataRoute.Sitemap {
  const writing = getAllWriting()
  const posts = getAllPosts()
  const essays = getAllEssays()
  const latest = writing[0] ? new Date(writing[0].updated ?? writing[0].date) : new Date()

  return [
    { url: SITE_URL, lastModified: latest, changeFrequency: 'weekly', priority: 1 },
    {
      url: `${SITE_URL}/essays`,
      lastModified: essays[0] ? new Date(essays[0].updated ?? essays[0].date) : latest,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: posts[0] ? new Date(posts[0].updated ?? posts[0].date) : latest,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    { url: `${SITE_URL}/projects`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.6 },
    ...getAllTopics().map((t) => ({
      url: `${SITE_URL}/topics/${t}`,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    })),
    ...writing.map((item) => ({
      url: `${SITE_URL}${item.href}`,
      lastModified: new Date(item.updated ?? item.date),
      changeFrequency: 'monthly' as const,
      priority: item.kind === 'essay' ? 0.85 : 0.75,
    })),
  ]
}
