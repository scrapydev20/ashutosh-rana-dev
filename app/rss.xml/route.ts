import { profile, SITE_URL } from '@/data/siteData'
import { topicLabel } from '@/data/topics'
import { getAllWriting } from '@/lib/posts'

export const dynamic = 'force-static'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export function GET() {
  const items = getAllWriting()
  const lastBuildDate = items[0]?.date ? new Date(items[0].date).toUTCString() : new Date().toUTCString()

  const entries = items
    .map((item) => {
      const link = `${SITE_URL}${item.href}`
      const pubDate = item.date ? new Date(item.date).toUTCString() : lastBuildDate
      const categories = item.topics
        .map((t) => `      <category>${escapeXml(topicLabel(t))}</category>`)
        .join('\n')
      return [
        '    <item>',
        `      <title>${escapeXml(item.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <description>${escapeXml(item.description || item.excerpt)}</description>`,
        categories,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n')
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(profile.fullName)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(profile.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${entries}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  })
}
