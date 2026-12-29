export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  name: string
  description: string
  /** Short status or version label, e.g. "v0.2.1" or "Live". */
  status?: string
  /** Primary external link. */
  href?: string
  /** Optional secondary links such as source repository or documentation. */
  links?: ProjectLink[]
  /** Small tags under the description. */
  tags?: string[]
  /** Distinguishes flagship engineering tooling from separate archive/curriculum sites. */
  category: 'flagship' | 'archive'
}

/** One-line intro at the top of the Projects page. */
export const projectsIntro =
  'Open-source Rust tooling and standalone technical explainers built and maintained by Ashutosh Rana.'

export const projects: Project[] = [
  {
    id: 'scratee',
    name: 'SCRATEE',
    description:
      'Deterministic, zero-AI terminology extraction engine written in Rust (scratee-core and scratee-mcp, v0.2.1). Extracts exact identifiers, CVEs, error codes, symbols, and acronyms from technical docs, logs, and PDFs with UTF-8 byte offsets, repeatable scoring, CLI, HTTP API, WebAssembly, and MCP server support.',
    status: 'v0.2.1 · Open Source',
    href: 'https://scratee.scrapydev20.com',
    links: [
      { label: 'Site', href: 'https://scratee.scrapydev20.com' },
      { label: 'GitHub', href: 'https://github.com/scrapydev20/scratee' },
    ],
    tags: ['Rust', 'CLI', 'MCP', 'WASM', 'Deterministic Extraction'],
    category: 'flagship',
  },
  {
    id: 'scrapybytes',
    name: 'ScrapyBytes',
    description:
      'Standalone visual computer science curriculum and reference archive breaking down NLP, RAG, hashing, and distributed systems concepts.',
    status: 'Live',
    href: 'https://scrapybytes.vercel.app',
    links: [{ label: 'Visit archive', href: 'https://scrapybytes.vercel.app' }],
    tags: ['CS Curriculum', 'NLP', 'RAG', 'Distributed Systems'],
    category: 'archive',
  },
]
