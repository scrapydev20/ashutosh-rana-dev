import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { Marked } from 'marked'
import hljs from 'highlight.js'
import { TOPICS, topicSlug } from '@/data/topics'

/** "blog" lives at /blog/<slug>, "essay" at /essays/<slug>. */
export type PostKind = 'blog' | 'essay'

export interface Post {
  kind: PostKind
  slug: string
  /** Site path, e.g. "/blog/what-is-time" or "/essays/on-craft". */
  href: string
  title: string
  /** ISO 8601, with time and offset when given, e.g. "2026-11-23T21:44:00-05:00". */
  date: string
  series?: string
  /** Topic slugs, e.g. ["time"]. */
  topics: string[]
  /** Meta description; falls back to the excerpt. */
  description: string
  excerpt: string
  /** Estimated minutes to read, at 220 words a minute. */
  readingTime: number
  html: string
}

const directories: Record<PostKind, string> = {
  blog: path.join(process.cwd(), 'content/posts'),
  essay: path.join(process.cwd(), 'content/essays'),
}
const routes: Record<PostKind, string> = { blog: '/blog', essay: '/essays' }
const basePath = process.env.BASE_PATH || ''

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const marked = new Marked({
  gfm: true,
  breaks: true,
  // Root-relative links and images in markdown ("/images/x.png") need the
  // base path when deployed under a subpath (GitHub Pages).
  walkTokens(token) {
    if ((token.type === 'link' || token.type === 'image') && token.href.startsWith('/')) {
      token.href = basePath + token.href
    }
  },
  renderer: {
    // Highlighted at build time; no JavaScript ships to the browser.
    code({ text, lang }) {
      const language = (lang || '').split(/\s/)[0]
      const body =
        language && hljs.getLanguage(language)
          ? hljs.highlight(text, { language }).value
          : escapeHtml(text)
      const cls = language ? ` class="hljs language-${escapeHtml(language)}"` : ' class="hljs"'
      const header = language ? `<div class="code-header">${escapeHtml(language)}</div>` : ''
      return `<div class="code-card not-prose">${header}<pre><code${cls}>${body}</code></pre></div>\n`
    },
    image({ href, title, text }) {
      const t = title ? ` title="${escapeHtml(title)}"` : ''
      return `<img src="${escapeHtml(href)}" alt="${escapeHtml(text)}"${t} loading="lazy" decoding="async">`
    },
  },
})

function readPost(kind: PostKind, fileName: string): Post {
  const { data, content } = matter(fs.readFileSync(path.join(directories[kind], fileName), 'utf8'))
  const rawTopics: unknown = data.topics ?? data.tags ?? []
  const topics = (Array.isArray(rawTopics) ? rawTopics : [rawTopics])
    .map((t) => topicSlug(String(t)))
    .filter(Boolean)

  const slug: string = data.slug || fileName.replace(/\.md$/, '')

  return {
    kind,
    slug,
    href: `${routes[kind]}/${slug}`,
    title: data.title || '',
    // Quote dates in front matter to keep the original offset; unquoted
    // YAML timestamps arrive as Date objects and are normalized to UTC.
    date: data.date instanceof Date ? data.date.toISOString() : String(data.date || ''),
    series: data.series || undefined,
    topics: Array.from(new Set(topics)),
    description: data.description || data.excerpt || '',
    excerpt: data.excerpt || '',
    readingTime: Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 220)),
    html: marked.parse(content) as string,
  }
}

const cache: Partial<Record<PostKind, Post[]>> = {}

/** Every file in one collection, newest first. Cached per build (dev re-reads
 *  on each request). */
function getCollection(kind: PostKind): Post[] {
  const cached = cache[kind]
  if (cached && process.env.NODE_ENV === 'production') return cached
  const dir = directories[kind]
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')) : []
  const posts = files
    .map((f) => readPost(kind, f))
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  cache[kind] = posts
  return posts
}

/** All blog posts, newest first. */
export function getAllPosts(): Post[] {
  return getCollection('blog')
}

export function getPostBySlug(slug: string): Post | null {
  return getAllPosts().find((post) => post.slug === slug) ?? null
}

/** All essays, newest first. */
export function getAllEssays(): Post[] {
  return getCollection('essay')
}

export function getEssayBySlug(slug: string): Post | null {
  return getAllEssays().find((essay) => essay.slug === slug) ?? null
}

/** Blog posts and essays with this topic, newest first. */
export function getPostsByTopic(topic: string): Post[] {
  return [...getAllPosts(), ...getAllEssays()]
    .filter((post) => post.topics.includes(topic))
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
}

/** Configured topics first (in config order), then any extra tags used by
 *  posts or essays. */
export function getAllTopics(): string[] {
  const used = [...getAllPosts(), ...getAllEssays()].flatMap((p) => p.topics)
  return Array.from(new Set([...Object.keys(TOPICS), ...used]))
}
