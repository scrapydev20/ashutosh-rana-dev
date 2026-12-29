import { projects } from '@/data/projects'
import { profile, SITE_URL, socialList } from '@/data/siteData'
import { getAllEssays, getAllPosts } from '@/lib/posts'

export const dynamic = 'force-static'

export function GET() {
  const essays = getAllEssays()
  const posts = getAllPosts()

  const lines: string[] = [
    `# ${profile.fullName}`,
    '',
    `> ${profile.tagline}`,
    '',
    '## Core Pages',
    `- [Writing Index](${SITE_URL}/): Unified index of essays and research notes`,
    `- [Essays](${SITE_URL}/essays): Long-form essays`,
    `- [Research Notes](${SITE_URL}/blog): Technical research notes`,
    `- [Projects](${SITE_URL}/projects): Active engineering projects including SCRATEE and ScrapyBytes`,
    `- [About](${SITE_URL}/about): Engineering background and core areas`,
    `- [RSS Feed](${SITE_URL}/rss.xml): RSS 2.0 feed of all published writing`,
    '',
    '## Projects',
    ...projects.map((p) => `- [${p.name}](${p.href ?? `${SITE_URL}/projects`}): ${p.description}`),
    '',
    '## Essays',
    ...essays.map((e) => `- [${e.title}](${SITE_URL}${e.href}): ${e.description}`),
    '',
    '## Research Notes',
    ...posts.map((p) => `- [${p.title}](${SITE_URL}${p.href}): ${p.description}`),
    '',
    '## Profiles',
    ...socialList.map((s) => `- ${s.label}: ${s.href}`),
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
