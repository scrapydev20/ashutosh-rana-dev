export const SITE_URL = 'https://ashutosh-rana-dev.vercel.app'

export const profile = {
  fullName: 'Ashutosh Rana',
  role: 'Software Engineer',
  description:
    'Systems engineering essays, research notes, and open-source Rust tooling by Ashutosh Rana. Covering Rust, time and clocks in distributed systems, protocol internals, and AI workflows.',
  /** Concise positioning statement at the top of the homepage. */
  tagline:
    'Software engineer with 4+ years building enterprise systems in Go, TypeScript, and Node.js. Writing on Rust, time and clocks in distributed systems, protocol internals, and AI workflows.',
  /** About page bio, one paragraph per entry. */
  intro: [
    'I am Ashutosh Rana, a software engineer with over four years of experience building and maintaining production enterprise systems in Go, TypeScript, and Node.js.',
    'My work and writing focus on systems programming in Rust, time and clocks in distributed systems, blockchain protocol internals, and deterministic AI workflows.',
    'This site collects my long-form essays, technical research notes, and open-source projects.',
  ],
} as const

export const socials = {
  github: { label: 'GitHub', href: 'https://github.com/scrapydev20' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashutosh-rana-b09428167/' },
  x: { label: 'X', href: 'https://x.com/ashutoshrana_20' },
  threads: { label: 'Threads', href: 'https://www.threads.com/@scrapydev_20' },
  instagram: { label: 'Instagram', href: 'https://www.instagram.com/scrapydev20/' },
} as const

export const socialList = [
  socials.github,
  socials.linkedin,
  socials.x,
  socials.threads,
  socials.instagram,
] as const
