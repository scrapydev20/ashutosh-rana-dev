import ExternalLink from '@/components/ExternalLink'
import Waitlist from '@/components/scratee/Waitlist'

// SCRATEE early access landing page. Served at scratee.scrapydev20.com (see
// vercel.json) and at /scratee. Static except for the waitlist form.

const terms: { term: string; kind: string; tone: string }[] = [
  { term: 'CVE-2026-18421', kind: 'Security ID', tone: 'bg-scratee-amber-500/15 text-scratee-amber-400 border-scratee-amber-500/30' },
  { term: 'ERR_CONNECTION_RESET', kind: 'Error Code', tone: 'bg-red-500/10 text-red-300 border-red-500/25' },
  { term: 'retryWithBackoff()', kind: 'Symbol', tone: 'bg-sky-500/10 text-sky-300 border-sky-500/25' },
  { term: 'PutObject', kind: 'Symbol', tone: 'bg-sky-500/10 text-sky-300 border-sky-500/25' },
  { term: 'SlowDown', kind: 'Error Code', tone: 'bg-red-500/10 text-red-300 border-red-500/25' },
  { term: 'state_root', kind: 'Identifier', tone: 'bg-zinc-800 text-zinc-200 border-zinc-700' },
  { term: 'S3', kind: 'Acronym', tone: 'bg-scratee-emerald/15 text-scratee-emerald border-scratee-emerald/30' },
]

const reasons = [
  {
    dot: 'bg-scratee-amber-500',
    title: 'Repeatable results, zero guesswork',
    body: 'Same document in, same terms out every single time. It only reports what is actually in your text.',
  },
  {
    dot: 'bg-scratee-emerald',
    title: 'Private by default',
    body: 'Built for sensitive internal specs, incident reports, and compliance docs. Your text is never logged, stored, or used for training.',
  },
  {
    dot: 'bg-scratee-amber-500',
    title: 'Built for volume, not token bills',
    body: 'Tag thousands of documentation pages in seconds without paying per-token AI costs.',
  },
]

const audiences = [
  { who: 'AI & Search Engineers', why: 'Fixing missing exact IDs, error codes, and symbols in RAG retrieval.' },
  { who: 'Technical Writers', why: 'Maintaining accurate glossaries and tracking new terms across docs.' },
  { who: 'Security & Ops Teams', why: 'Parsing incident reports, advisories, and CVE logs cleanly.' },
  { who: 'Platform Teams', why: 'Indexing internal engineering wikis, runbooks, and RFCs.' },
]

const Term = ({ children }: { children: string }) => <span className="scratee-term">{children}</span>

const wrap = 'mx-auto max-w-[880px] px-5 sm:px-6'
const card = 'rounded-xl border border-scratee-border bg-scratee-charcoal'

export default function ScrateePage() {
  return (
    <>
      {/* 1. Header */}
      <header className="sticky top-0 z-40 border-b border-scratee-border bg-scratee-obsidian/85 backdrop-blur-md">
        <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <a
            href="#top"
            className="rounded font-mono text-base font-bold tracking-[0.14em] text-scratee-amber-500 transition-colors hover:text-scratee-amber-400 sm:text-lg"
          >
            SCRATEE
          </a>
          <a
            href="#join"
            className="inline-flex items-center rounded-lg border border-scratee-border bg-scratee-charcoal px-3.5 py-2 text-xs font-medium text-scratee-ink transition-colors hover:border-scratee-amber-500/60 hover:bg-scratee-lift sm:text-sm"
          >
            Join Waitlist
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="focus:outline-none">
        {/* 2. Hero */}
        <section className="scratee-hero-glow border-b border-scratee-border pb-16 pt-16 sm:pb-20 sm:pt-24">
          <div className={wrap}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-scratee-border bg-scratee-charcoal px-3 py-1 font-mono text-xs text-scratee-muted">
              <span className="scratee-pulse h-2 w-2 rounded-full bg-scratee-emerald" aria-hidden="true" />
              <span>Early Access: Currently in Development</span>
            </div>

            <h1 className="max-w-3xl text-3xl font-bold leading-[1.12] tracking-tight sm:text-5xl">
              Stop losing exact technical terms in your docs and AI search.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-scratee-muted sm:text-lg">
              SCRATEE automatically pulls exact identifiers, error codes, function names, and domain terms out
              of dense documentation. Get clean, repeatable metadata without burning LLM budgets or leaking
              private specs.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#join"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-scratee-amber-500 px-5 py-3 text-sm font-semibold text-scratee-obsidian shadow-lg shadow-scratee-amber-500/10 transition-all hover:bg-scratee-amber-600 active:scale-[0.98] sm:text-base"
              >
                <span>Request Early Access</span>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#example"
                className="inline-flex items-center justify-center rounded-lg px-3 py-2.5 text-sm font-medium text-scratee-muted underline decoration-scratee-border underline-offset-4 transition-colors hover:text-scratee-ink hover:decoration-scratee-muted"
              >
                See example
              </a>
            </div>
          </div>
        </section>

        {/* 3. What it does */}
        <section id="example" aria-labelledby="example-heading" className="scroll-mt-20 border-b border-scratee-border py-16 sm:py-20">
          <div className={wrap}>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="example-heading" className="text-xl font-bold tracking-tight sm:text-2xl">
                What it does
              </h2>
              <span className="rounded-md border border-scratee-border bg-scratee-charcoal px-2.5 py-1 font-mono text-xs text-scratee-muted">
                Illustrative example
              </span>
            </div>

            <div className="grid grid-cols-1 divide-y divide-scratee-border overflow-hidden rounded-2xl border border-scratee-border bg-scratee-charcoal md:grid-cols-12 md:divide-x md:divide-y-0">
              <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-6">
                <div>
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-scratee-muted">
                    Input: Dense documentation excerpt
                  </div>
                  <p className="text-sm leading-7 text-zinc-300 sm:text-[15px]">
                    During incident <Term>CVE-2026-18421</Term>, storage workers hit <Term>ERR_CONNECTION_RESET</Term>{' '}
                    while writing snapshots to <Term>S3</Term> via <Term>PutObject</Term>. When the bucket responds
                    with <Term>SlowDown</Term>, the client invokes <Term>retryWithBackoff()</Term> before committing
                    the updated <Term>state_root</Term> checksum.
                  </p>
                </div>
                <div className="mt-5 border-t border-scratee-border/70 pt-4 font-mono text-[11px] text-zinc-400">
                  Plain text, Markdown, runbooks, or internal specs
                </div>
              </div>

              <div className="flex flex-col justify-between bg-scratee-obsidian/45 p-5 sm:p-6 md:col-span-6">
                <div>
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-scratee-muted">
                    Output: Structured technical terms
                  </div>
                  <ul className="divide-y divide-scratee-border/70 text-xs sm:text-sm">
                    {terms.map((t) => (
                      <li key={t.term} className="flex items-center justify-between gap-3 py-2">
                        <span className="font-mono">{t.term}</span>
                        <span className={`rounded border px-2 py-0.5 font-mono text-[11px] ${t.tone}`}>{t.kind}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 flex items-center gap-2 border-t border-scratee-border/70 pt-3.5 font-mono text-[11px] text-scratee-emerald">
                  <span className="h-1.5 w-1.5 rounded-full bg-scratee-emerald" aria-hidden="true" />
                  <span>Ready for search filters &amp; glossaries</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Why teams look for this */}
        <section aria-labelledby="why-heading" className="border-b border-scratee-border py-16 sm:py-20">
          <div className={wrap}>
            <h2 id="why-heading" className="mb-7 text-xl font-bold tracking-tight sm:text-2xl">
              Why teams look for this
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {reasons.map((r) => (
                <article key={r.title} className={`${card} flex flex-col p-5`}>
                  <div className={`mb-3.5 h-2 w-2 rounded-full ${r.dot}`} aria-hidden="true" />
                  <h3 className="text-base font-semibold leading-snug">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-scratee-muted">{r.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Who it's for */}
        <section aria-labelledby="who-heading" className="border-b border-scratee-border py-16 sm:py-20">
          <div className={wrap}>
            <h2 id="who-heading" className="mb-6 text-xl font-bold tracking-tight sm:text-2xl">
              Who it&apos;s for
            </h2>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {audiences.map((a) => (
                <div key={a.who} className={`${card} p-4`}>
                  <h3 className="font-mono text-xs font-semibold text-scratee-amber-400">{a.who}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-scratee-muted sm:text-sm">{a.why}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Waitlist */}
        <section id="join" aria-label="Join the waitlist" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-[640px] px-5 sm:px-6">
            <Waitlist />
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="border-t border-scratee-border bg-scratee-obsidian py-10">
        <div className={`${wrap} flex flex-col gap-2 font-mono text-xs text-scratee-muted sm:flex-row sm:items-center sm:justify-between`}>
          <div>
            Built by{' '}
            <ExternalLink
              href="https://github.com/scrapydev20"
              className="text-scratee-amber-400 underline underline-offset-4 hover:text-scratee-amber-500"
            >
              @scrapydev20
            </ExternalLink>
          </div>
          <div className="text-zinc-400">Submitted responses are used only for SCRATEE early access.</div>
        </div>
      </footer>
    </>
  )
}
