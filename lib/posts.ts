import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { Marked } from 'marked'
import hljs from 'highlight.js'
import { TOPICS, topicSlug } from '@/data/topics'

/** "blog" lives at /blog/<slug> (research notes), "essay" at /essays/<slug> (long-form). */
export type PostKind = 'blog' | 'essay'

export interface HeadingItem {
  depth: 2 | 3
  id: string
  text: string
}

export interface Post {
  kind: PostKind
  slug: string
  /** Site path, e.g. "/blog/what-is-time" or "/essays/karma-consequences". */
  href: string
  title: string
  /** Published ISO 8601 date string. */
  date: string
  /** Optional last-updated ISO 8601 date string. */
  updated?: string
  series?: string
  /** Topic slugs, e.g. ["rust", "time"]. */
  topics: string[]
  /** Meta description; falls back to the excerpt. */
  description: string
  excerpt: string
  /** Estimated minutes to read, at 220 words per minute. */
  readingTime: number
  /** Extracted H2/H3 headings for optional Table of Contents. */
  headings: HeadingItem[]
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

const decodeHtmlEntities = (s: string) =>
  s
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')

function slugifyHeading(text: string): string {
  return text
    .replace(/<[^>]+>/g, '')
    .toLowerCase()
    .trim()
    .replace(/['"`]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function estimateReadingTime(markdown: string): number {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[^\n]*/g, ' '))
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[`*_>#~|-]/g, ' ')
  const words = cleaned.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 220))
}

/**
 * Extract GFM-style footnotes (`[^key]` references and `[^key]: text` definitions)
 * outside fenced code blocks so technical essays can include clean citations.
 */
function preprocessFootnotes(markdown: string): {
  body: string
  definitions: Map<string, string>
  order: string[]
} {
  const lines = markdown.split(/\r?\n/)
  const definitions = new Map<string, string>()
  const keptLines: string[] = []
  let inFence = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence
      keptLines.push(line)
      continue
    }

    if (!inFence) {
      const defMatch = line.match(/^\[\^([^\]]+)\]:\s*(.*)$/)
      if (defMatch) {
        const key = defMatch[1].trim()
        const parts = [defMatch[2].trim()]
        while (i + 1 < lines.length && (/^( {2,}|\t)/.test(lines[i + 1]) || lines[i + 1].trim() === '')) {
          if (lines[i + 1].trim() === '') {
            if (i + 2 < lines.length && /^( {2,}|\t)/.test(lines[i + 2])) {
              parts.push('')
              i++
              continue
            }
            break
          }
          parts.push(lines[i + 1].trim())
          i++
        }
        definitions.set(key, parts.join('\n').trim())
        continue
      }
    }

    keptLines.push(line)
  }

  if (definitions.size === 0) {
    return { body: markdown, definitions, order: [] }
  }

  const order: string[] = []
  const outLines: string[] = []
  inFence = false

  for (const line of keptLines) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence
      outLines.push(line)
      continue
    }
    if (inFence) {
      outLines.push(line)
      continue
    }

    // Replace footnote refs outside inline code spans.
    const segments = line.split(/(`[^`]*`)/g)
    const replaced = segments
      .map((seg, idx) => {
        if (idx % 2 === 1) return seg
        return seg.replace(/\[\^([^\]]+)\]/g, (full, rawKey: string) => {
          const key = rawKey.trim()
          if (!definitions.has(key)) return full
          let num = order.indexOf(key) + 1
          if (num === 0) {
            order.push(key)
            num = order.length
          }
          return `<sup><a id="fnref-${num}" href="#fn-${num}" data-footnote-ref aria-label="Footnote ${num}">[${num}]</a></sup>`
        })
      })
      .join('')
    outLines.push(replaced)
  }

  return { body: outLines.join('\n'), definitions, order }
}

function renderMarkdown(markdown: string): { html: string; headings: HeadingItem[] } {
  const headings: HeadingItem[] = []
  const slugCounts = new Map<string, number>()

  const { body, definitions, order } = preprocessFootnotes(markdown)

  const parser = new Marked({
    gfm: true,
    breaks: false,
    walkTokens(token) {
      if ((token.type === 'link' || token.type === 'image') && token.href.startsWith('/')) {
        token.href = basePath + token.href
      }
    },
    renderer: {
      heading({ tokens, depth }) {
        const rendered = this.parser.parseInline(tokens)
        const plain = decodeHtmlEntities(rendered.replace(/<[^>]+>/g, '')).trim()
        const baseSlug = slugifyHeading(plain) || `section-${headings.length + 1}`
        const seen = slugCounts.get(baseSlug) ?? 0
        slugCounts.set(baseSlug, seen + 1)
        const id = seen === 0 ? baseSlug : `${baseSlug}-${seen + 1}`

        if (depth === 2 || depth === 3) {
          headings.push({ depth, id, text: plain })
        }

        const anchor =
          depth >= 2 && depth <= 4
            ? `<a class="heading-anchor" href="#${id}" aria-label="Link to section: ${escapeHtml(plain)}">#</a>`
            : ''
        return `<h${depth} id="${id}">${rendered}${anchor}</h${depth}>\n`
      },
      // Syntax-highlighted at build time; zero highlighting JS ships to the browser.
      code({ text, lang }) {
        const language = (lang || '').split(/\s/)[0]
        const highlighted =
          language && hljs.getLanguage(language)
            ? hljs.highlight(text, { language }).value
            : escapeHtml(text)
        const cls = language ? ` class="hljs language-${escapeHtml(language)}"` : ' class="hljs"'
        const label = language ? escapeHtml(language) : 'text'
        return `<div class="code-card not-prose"><div class="code-header"><span>${label}</span><button type="button" class="code-copy-btn" data-copy-code aria-label="Copy code to clipboard">Copy</button></div><pre tabindex="0"><code${cls}>${highlighted}</code></pre></div>\n`
      },
      table(token) {
        const header = this.tablerow({
          text: token.header.map((cell) => this.tablecell(cell)).join(''),
        })
        const rows = token.rows
          .map((row) =>
            this.tablerow({
              text: row.map((cell) => this.tablecell(cell)).join(''),
            }),
          )
          .join('')
        return `<div class="table-wrap"><table><thead>${header}</thead><tbody>${rows}</tbody></table></div>\n`
      },
      paragraph({ tokens }) {
        if (tokens.length === 1 && tokens[0].type === 'image') {
          const img = tokens[0]
          const src = escapeHtml(img.href)
          const alt = escapeHtml(img.text || '')
          const caption = img.title
            ? `<figcaption>${escapeHtml(img.title)}</figcaption>`
            : ''
          return `<figure class="essay-figure"><img src="${src}" alt="${alt}" loading="lazy" decoding="async" />${caption}</figure>\n`
        }
        return `<p>${this.parser.parseInline(tokens)}</p>\n`
      },
      image({ href, title, text }) {
        const t = title ? ` title="${escapeHtml(title)}"` : ''
        return `<img src="${escapeHtml(href)}" alt="${escapeHtml(text)}"${t} loading="lazy" decoding="async">`
      },
    },
  })

  let html = parser.parse(body) as string

  if (order.length > 0) {
    const inlineParser = new Marked({ gfm: true, breaks: false })
    const items = order
      .map((key, idx) => {
        const num = idx + 1
        const defText = definitions.get(key) || ''
        const renderedDef = (inlineParser.parseInline(defText) as string).trim()
        return `<li id="fn-${num}"><p>${renderedDef} <a href="#fnref-${num}" data-footnote-backref aria-label="Back to reference ${num}">↩</a></p></li>`
      })
      .join('\n')
    html += `\n<section class="footnotes" aria-labelledby="footnotes-heading"><h2 id="footnotes-heading">Notes & References</h2><ol>${items}</ol></section>\n`
  }

  return { html, headings }
}

function normalizeIsoDate(raw: unknown): string {
  if (!raw) return ''
  return raw instanceof Date ? raw.toISOString() : String(raw)
}

function readPost(kind: PostKind, fileName: string): Post | null {
  const { data, content } = matter(fs.readFileSync(path.join(directories[kind], fileName), 'utf8'))

  // Never publish files marked `draft: true` in production builds.
  if (data.draft === true && process.env.NODE_ENV === 'production') {
    return null
  }

  const rawTopics: unknown = data.topics ?? data.tags ?? []
  const topics = (Array.isArray(rawTopics) ? rawTopics : [rawTopics])
    .map((t) => topicSlug(String(t)))
    .filter(Boolean)

  const slug: string = data.slug || fileName.replace(/\.md$/, '')
  const { html, headings } = renderMarkdown(content)
  const updated = normalizeIsoDate(data.updated ?? data.updatedDate ?? data.lastModified)

  return {
    kind,
    slug,
    href: `${routes[kind]}/${slug}`,
    title: data.title || '',
    date: normalizeIsoDate(data.date),
    updated: updated || undefined,
    series: data.series || undefined,
    topics: Array.from(new Set(topics)),
    description: data.description || data.summary || data.excerpt || '',
    excerpt: data.excerpt || data.summary || '',
    readingTime: estimateReadingTime(content),
    headings,
    html,
  }
}

const cache: Partial<Record<PostKind, Post[]>> = {}

/** Every published file in one collection, newest first. Cached per production build. */
function getCollection(kind: PostKind): Post[] {
  const cached = cache[kind]
  if (cached && process.env.NODE_ENV === 'production') return cached
  const dir = directories[kind]
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')) : []
  const posts = files
    .map((f) => readPost(kind, f))
    .filter((p): p is Post => p !== null)
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  cache[kind] = posts
  return posts
}

/** All research notes / blog posts, newest first. */
export function getAllPosts(): Post[] {
  return getCollection('blog')
}

export function getPostBySlug(slug: string): Post | null {
  return getAllPosts().find((post) => post.slug === slug) ?? null
}

/** All long-form essays, newest first. */
export function getAllEssays(): Post[] {
  return getCollection('essay')
}

export function getEssayBySlug(slug: string): Post | null {
  return getAllEssays().find((essay) => essay.slug === slug) ?? null
}

/** Unified writing archive (essays + notes), newest first. */
export function getAllWriting(): Post[] {
  return [...getAllEssays(), ...getAllPosts()].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
}

/** All posts and essays in a named series, oldest first (reading order). */
export function getSeriesPosts(series: string): Post[] {
  return getAllWriting()
    .filter((post) => post.series === series)
    .sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
}

/** Blog posts and essays with this topic, newest first. */
export function getPostsByTopic(topic: string): Post[] {
  return getAllWriting().filter((post) => post.topics.includes(topic))
}

/** Configured core topics first (in config order), then any extra tags used by content. */
export function getAllTopics(): string[] {
  const used = getAllWriting().flatMap((p) => p.topics)
  return Array.from(new Set([...Object.keys(TOPICS), ...used]))
}
