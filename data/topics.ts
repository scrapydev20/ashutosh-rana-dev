// Core topics shown in the topic filter row, in this order.
// A post or essay can also use a tag outside this list and still receive
// a /topics/<tag> archive page.
export const TOPICS: Record<string, string> = {
  rust: 'Rust',
  time: 'Time',
  blockchain: 'Blockchain',
  ai: 'AI',
}

/** "Machine Learning" -> "machine-learning" */
export function topicSlug(tag: string) {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Label from config, else "machine-learning" -> "Machine Learning". */
export function topicLabel(slug: string) {
  return TOPICS[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}
