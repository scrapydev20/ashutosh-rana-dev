export interface ProjectLink {
  label: string
  href: string
}

export type ProjectSection = 'currently-building' | 'shipped' | 'earlier'

export interface Project {
  id: string
  name: string
  section: ProjectSection
  description: string
  /** Set true to keep the entry in code while hiding it from rendered pages and feeds. */
  hidden?: boolean
  /** Short status or version label, e.g. "Shipped (v0.2.1 on crates.io)". */
  status?: string
  /** Primary external link. */
  href?: string
  /** Optional secondary links such as source repository or live site. */
  links?: ProjectLink[]
  /** Small tags under the description. */
  tags?: string[]
}

/** One-line intro at the top of the Projects page. */
export const projectsIntro =
  'Rust systems infrastructure, shipped open-source crates, and earlier engineering projects by Ashutosh Rana.'

const allProjects: Project[] = [
  {
    id: 'rust-systems-workspace',
    name: 'Rust Systems Workspace',
    section: 'currently-building',
    hidden: true,
    description:
      'Unified Rust systems workspace building core distributed infrastructure primitives from scratch: time-core (physical and monotonic clock measurement, drift, and HLC), merkle-engine (verifiable hash trees and inclusion proofs), storage-engine (log-structured storage and indexing), and raft-kv (replicated key-value store).',
    status: 'In progress',
    href: 'https://github.com/scrapydev20/rust-systems-workspace',
    links: [{ label: 'GitHub', href: 'https://github.com/scrapydev20/rust-systems-workspace' }],
    tags: ['Rust', 'time-core', 'merkle-engine', 'storage-engine', 'raft-kv'],
  },
  {
    id: 'scratee',
    name: 'SCRATEE',
    section: 'shipped',
    description:
      'Deterministic, zero-AI terminology extraction engine written in Rust across five crates (scratee-core, scratee-pdf, scratee-log, scratee-mcp, and scratee-wasm). Extracts exact identifiers, CVEs, error codes, symbols, and acronyms from technical docs, logs, and PDFs with UTF-8 byte offsets, repeatable scoring, CLI, HTTP API, WebAssembly, and MCP server support.',
    status: 'Shipped (v0.2.1 on crates.io)',
    href: 'https://scratee.scrapydev20.com',
    links: [
      { label: 'Site', href: 'https://scratee.scrapydev20.com' },
      { label: 'GitHub', href: 'https://github.com/scrapydev20/scratee' },
      { label: 'crates.io', href: 'https://crates.io/crates/scratee-core' },
    ],
    tags: ['Rust', 'scratee-core', 'scratee-pdf', 'scratee-log', 'scratee-mcp', 'scratee-wasm'],
  },
  {
    id: 'scrapybytes',
    name: 'ScrapyBytes',
    section: 'earlier',
    description:
      'Visual computer science platform breaking down NLP, RAG, hashing, and distributed systems into clear technical explainers.',
    status: 'Live',
    href: 'https://scrapybytes.vercel.app',
    links: [{ label: 'Visit site', href: 'https://scrapybytes.vercel.app' }],
    tags: ['CS Education', 'NLP', 'RAG', 'Distributed Systems'],
  },
]

export const projects: Project[] = allProjects.filter((p) => !p.hidden)
export const currentlyBuildingProjects = projects.filter((p) => p.section === 'currently-building')
export const shippedProjects = projects.filter((p) => p.section === 'shipped')
export const earlierProjects = projects.filter((p) => p.section === 'earlier')
