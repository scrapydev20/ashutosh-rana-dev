export const SITE_URL = 'https://ashutosh-rana-dev.vercel.app'

export const profile = {
  fullName: 'Ashutosh Rana',
  role: 'Software Engineer',
  description:
    'Engineering notes on Rust, computational time, and distributed systems by Ashutosh Rana, alongside open-source Rust tooling.',
  /** Concise positioning statement at the top of the homepage. */
  tagline: 'Engineering notes on Rust, computational time, and distributed systems.',
  /** About page bio, one paragraph per entry. */
  intro: [
    'I am Ashutosh Rana, a software engineer with over four years of experience building and maintaining production enterprise systems in Go, TypeScript, and Node.js.',
    'My work and writing focus on systems programming in Rust, computational time (physical vs. monotonic clocks, drift, skew, Lamport/HLC, and event ordering), and distributed systems.',
    'This site collects my daily time lab reports, technical notes, long-form essays, and open-source Rust projects.',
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
