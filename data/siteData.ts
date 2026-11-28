export const profile = {
  fullName: 'Ashutosh Rana',
  role: 'Software Engineer',
  description: 'Notes on Rust, software engineering, and building things, by Ashutosh Rana.',
  /** One-line intro under the header on the homepage. */
  tagline: 'Notes and blogs on the nature of time, learning Rust, blockchain, and AI.',
  /** About page intro, one paragraph per entry. */
  intro: [
    "I'm Ashutosh, a software engineer with four years of building and maintaining production software.",
    'This is my digital garden: notes on Rust, the realities of shipping software, and the things I am building. Some are polished, most are growing.',
  ],
} as const

export const socials = {
  github: { label: 'GitHub', href: 'https://github.com/scrapydev20/' },
  x: { label: 'X', href: 'https://x.com/ashutoshrana_20' },
  instagram: { label: 'Instagram', href: 'https://www.instagram.com/scrapydev20/' },
} as const
