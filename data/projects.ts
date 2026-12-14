export interface Project {
  id: string
  name: string
  description: string
  /** Short status, e.g. "Live" or "In progress". yes */
  status?: string
  /** Omit for private/unreleased work. */
  href?: string
  /** Small chips under the description. */
  tags?: string[]
}

/** One-line intro at the top of the Projects page. */
export const projectsIntro = "Things I've built and am building, from learning platforms to Rust tooling."


export const projects: Project[] = [
  {
    id: 'scrapybytes',
    name: 'ScrapyBytes',
    description:
      'A visual CS education platform that breaks down NLP, RAG, hashing, and distributed systems into digestible explainers.',
    status: 'Live',
    href: 'https://scrapybytes.vercel.app',
    tags: ['CS Education', 'NLP', 'Distributed Systems'],
  },
  {
    id: 'tee',
    name: 'Scrappy Composable Rust Automatic Term Extraction Engine (SCRATEE) ',
    description:
      'SCRATEE is a deterministic terminology extraction engine built in Rust (tee-core and tee-cli). It scans dense technical documentation to pull out exact identifiers, security IDs, symbols, and acronyms with UTF-8 byte offsets, repeatable scoring, and zero LLM overhead.',
    status: 'In progress',
    href: 'https://scratee.scrapydev20.com/',
    tags: ['Rust', 'CLI', 'Text Extraction', 'RAG Tooling',"API"],
  },
]
