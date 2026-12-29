# Ashutosh Rana

A reading-first technical writing hub and project archive built with Next.js, TypeScript, and Tailwind CSS.

## Design & Architecture

- Light and dark themes (toggle in the header, follows system preference by default) using WCAG AA+ RGB CSS tokens in `app/globals.css`.
- Single centered editorial reading column (~68 to 74ch) with Inter for prose and JetBrains Mono for code blocks and metadata.
- Build-time syntax highlighting via `highlight.js` with a lightweight client copy button, GFM footnotes, heading deep-link anchors, optional Table of Contents, and series navigation.
- Built-in RSS feed (`/rss.xml`), `sitemap.xml`, `robots.txt`, `/llms.txt`, JSON-LD structured data, OpenGraph/Twitter preview cards, and clean `@media print` styling.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```text
app/
  layout.tsx              Root layout: fonts, theme script, metadata, icons, RSS autodiscovery
  globals.css             Editorial light/dark tokens, prose/code/footnote styles, print CSS
  not-found.tsx           Editorial 404 page
  sitemap.ts              XML sitemap
  robots.ts               Crawler rules
  rss.xml/route.ts        Static RSS 2.0 feed
  llms.txt/route.ts       Plain-text site index
  (site)/
    layout.tsx            SiteChrome + Person/WebSite JSON-LD
    page.tsx              Homepage: intro, topic pills, unified writing list, projects
    essays/               Essays index and essay pages
    blog/                 Research notes index and note pages
    topics/[topic]/       Topic archive pages
    projects/             SCRATEE and ScrapyBytes index
    about/                Engineering background and links
  scratee/                Standalone SCRATEE landing page (scratee.scrapydev20.com)
components/               SiteChrome, SiteNav, ThemeToggle, TopicLinks, PostList, PostArticle, CodeBlockCopy
content/
  essays/                 Long-form Markdown essays
  posts/                  Technical research notes
data/
  siteData.ts             Canonical URL, bio, and social profiles
  projects.ts             SCRATEE and ScrapyBytes metadata
  topics.ts               Core topic ordering (Rust, Time, Blockchain, AI)
lib/
  posts.ts                Markdown rendering, footnotes, anchors, TOC, syntax highlighting
  utils.ts                Date formatting helpers
```

## Frontmatter Schema

Add a Markdown file to `content/essays/` or `content/posts/`:

```markdown
---
title: "Clock Drift in Distributed Consensus"
date: "2026-12-28T10:00:00-05:00"
updated: "2026-12-30"
series: "Thinking About Time"
excerpt: "One concise sentence shown in previews and feeds."
topics: [rust, time]
draft: false
---
```

Supported Markdown extensions:
- Fenced code blocks with language labels (highlighted at build time with copy button)
- Footnotes and citations using `[^1]` and `[^1]: Citation text`
- Automatic `h2`/`h3` deep-link anchors and a Table of Contents for pieces with 3+ headings

## Build

```bash
npm run build   # static export to ./out
```
