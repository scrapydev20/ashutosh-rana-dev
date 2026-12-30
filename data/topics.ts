// Core topics shown in the topic filter row, in this order.
// A post or essay can also use a tag outside this list and still receive
// a /topics/<tag> archive page.
export const TOPICS: Record<string, string> = {
  rust: 'Rust',
  time: 'Time',
  systems: 'Systems',
}

export const CORE_TOPICS = Object.keys(TOPICS)

export const TOPIC_DESCRIPTIONS: Record<string, string> = {
  rust: 'Systems programming notes, ownership patterns, and open-source Rust tooling.',
  time: 'Daily engineering lab reports on computational time: physical vs. monotonic clocks, drift, skew, Lamport and hybrid logical clocks (HLC), and event ordering.',
  systems: 'Distributed systems fundamentals, storage internals, consensus, and reliability engineering.',
}

/** "Machine Learning" -> "machine-learning" */
export function topicSlug(tag: string) {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const EXTRA_TOPIC_LABELS: Record<string, string> = {
  ai: 'AI',
}

/** Label from config, else "machine-learning" -> "Machine Learning". */
export function topicLabel(slug: string) {
  return (
    TOPICS[slug] ??
    EXTRA_TOPIC_LABELS[slug] ??
    slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  )
}

export function topicDescription(slug: string) {
  return TOPIC_DESCRIPTIONS[slug]
}
