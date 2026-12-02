import ExternalLink from '@/components/ExternalLink'
import ExampleShowcase from '@/components/scratee/ExampleShowcase'
import FlowDiagram from '@/components/scratee/FlowDiagram'
import Waitlist from '@/components/scratee/Waitlist'
import {
  AlertShieldIcon,
  ArrowRightIcon,
  ChatIcon,
  CheckIcon,
  CrossIcon,
  DocPenIcon,
  LogoMark,
  NodesIcon,
  SearchIcon,
  ShieldLockIcon,
} from '@/components/scratee/icons'

// SCRATEE early access and PMF validation page. Served at
// scratee.scrapydev20.com (see vercel.json) and at /scratee. Static except
// for the example tabs and the waitlist form.

const aiChat = [
  ['Unpredictable output', 'The same document can give a different list every time you ask.'],
  ['Hallucinated definitions', 'It can describe terms that are not in your text at all.'],
  ['Your data leaves', 'Every document is sent to a third-party server.'],
  ['Slow and costly at scale', 'Fine for one page, painful for thousands.'],
]

const scratee = [
  ['100% repeatable', 'The same document always gives the same terms.'],
  ['Only what is in your text', 'Every term it returns appears in the document, exactly as written.'],
  ['Never logs your documents', 'Your text is not stored, logged, or used for training.'],
  ['Built for large doc sets', 'Made for whole wikis, spec libraries, and incident archives.'],
]

const audiences = [
  {
    Icon: SearchIcon,
    who: 'AI & Search Teams',
    why: 'Make exact IDs, error codes, and names findable in search and AI answers.',
  },
  {
    Icon: AlertShieldIcon,
    who: 'Security & Incident Responders',
    why: 'Pull CVEs, advisories, and error codes out of long incident reports fast.',
  },
  {
    Icon: DocPenIcon,
    who: 'Technical Writers & Docs Teams',
    why: 'Keep glossaries accurate and spot new terms as the docs change.',
  },
  {
    Icon: NodesIcon,
    who: 'Protocol & Systems Engineers',
    why: 'Track message types, fields, and constants across long specifications.',
  },
]

const wrap = 'mx-auto max-w-[960px] px-5 sm:px-6'
const h2 = 'text-xl font-bold tracking-tight sm:text-2xl'

export default function ScrateePage() {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-scratee-border bg-scratee-obsidian/85 backdrop-blur-md">
        <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <a href="#top" className="flex items-center gap-2.5 rounded" aria-label="SCRATEE, back to top">
            <LogoMark />
            <span className="font-mono text-base font-bold tracking-[0.14em] text-scratee-amber-500 sm:text-lg">
              SCRATEE
            </span>
          </a>
          <a
            href="#join"
            className="inline-flex items-center rounded-lg border border-scratee-border bg-scratee-charcoal px-3.5 py-2 text-xs font-medium transition-colors hover:border-scratee-amber-500/60 hover:bg-scratee-lift sm:text-sm"
          >
            Join early access
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="focus:outline-none">
        {/* Hero */}
        <section className="scratee-hero-glow border-b border-scratee-border py-14 sm:py-20">
          <div className={`${wrap} grid items-center gap-12 md:grid-cols-2 md:gap-10`}>
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-scratee-border bg-scratee-charcoal px-3 py-1 font-mono text-xs text-scratee-muted">
                <span className="scratee-pulse h-2 w-2 rounded-full bg-scratee-emerald" aria-hidden="true" />
                <span>In early development</span>
              </div>
              <h1 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-[2.6rem]">
                Stop losing exact technical terms in your docs and AI search.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-scratee-muted sm:text-lg">
                SCRATEE pulls the exact IDs, error codes, and domain terms out of dense documentation,
                with the same result every time and without ever logging your text.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#join"
                  className="inline-flex items-center gap-2 rounded-xl bg-scratee-amber-500 px-5 py-3 text-sm font-semibold text-scratee-obsidian shadow-lg shadow-scratee-amber-500/10 transition-all hover:bg-scratee-amber-600 active:scale-[0.98] sm:text-base"
                >
                  Join early access
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href="#examples"
                  className="rounded-lg px-1 py-2.5 text-sm font-medium text-scratee-muted underline decoration-scratee-border underline-offset-4 transition-colors hover:text-scratee-ink hover:decoration-scratee-muted"
                >
                  See examples
                </a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[440px]">
              <FlowDiagram />
            </div>
          </div>
        </section>

        {/* Examples */}
        <section id="examples" aria-labelledby="examples-heading" className="scroll-mt-20 border-b border-scratee-border py-16 sm:py-20">
          <div className={wrap}>
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
              <h2 id="examples-heading" className={h2}>
                See it on real-world docs
              </h2>
              <span className="rounded-md border border-scratee-border bg-scratee-charcoal px-2.5 py-1 font-mono text-xs text-scratee-muted">
                Illustrative preview
              </span>
            </div>
            <p className="-mt-2 mb-6 max-w-2xl text-sm text-scratee-muted">
              SCRATEE is still in development, so these examples show the output it is being built to
              produce. Hover or tap a highlighted term or a row to see how they match.
            </p>
            <ExampleShowcase />
          </div>
        </section>

        {/* Comparison */}
        <section aria-labelledby="compare-heading" className="border-b border-scratee-border py-16 sm:py-20">
          <div className={wrap}>
            <h2 id="compare-heading" className={`${h2} mb-7`}>
              Why not just paste into an AI chat?
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-scratee-border bg-scratee-charcoal p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-scratee-border bg-scratee-obsidian text-scratee-muted">
                    <ChatIcon className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold">Generic AI chat</h3>
                </div>
                <ul className="mt-5 space-y-4">
                  {aiChat.map(([title, body]) => (
                    <li key={title} className="flex gap-3">
                      <CrossIcon className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                      <div>
                        <div className="text-sm font-medium">{title}</div>
                        <p className="mt-0.5 text-sm text-scratee-muted">{body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-2xl border border-scratee-amber-500/40 bg-scratee-charcoal p-6 shadow-[0_0_40px_rgba(245,158,11,0.06)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-scratee-amber-500/40 bg-scratee-amber-500/10 text-scratee-amber-400">
                    <ShieldLockIcon className="h-5 w-5" />
                  </span>
                  <h3 className="font-semibold">SCRATEE</h3>
                </div>
                <ul className="mt-5 space-y-4">
                  {scratee.map(([title, body]) => (
                    <li key={title} className="flex gap-3">
                      <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-scratee-emerald" />
                      <div>
                        <div className="text-sm font-medium">{title}</div>
                        <p className="mt-0.5 text-sm text-scratee-muted">{body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section aria-labelledby="who-heading" className="border-b border-scratee-border py-16 sm:py-20">
          <div className={wrap}>
            <h2 id="who-heading" className={`${h2} mb-7`}>
              Who it&apos;s for
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {audiences.map(({ Icon, who, why }) => (
                <div key={who} className="rounded-xl border border-scratee-border bg-scratee-charcoal p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-scratee-amber-500/30 bg-scratee-amber-500/10 text-scratee-amber-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold">{who}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-scratee-muted">{why}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Waitlist */}
        <section id="join" aria-label="Join early access" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-[640px] px-5 sm:px-6">
            <Waitlist />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-scratee-border py-10">
        <div className={`${wrap} flex flex-col gap-3 font-mono text-xs text-scratee-muted sm:flex-row sm:items-center sm:justify-between`}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>scratee.scrapydev20.com</span>
            <span>
              Built by{' '}
              <ExternalLink
                href="https://github.com/scrapydev20"
                className="text-scratee-amber-400 underline underline-offset-4 hover:text-scratee-amber-500"
              >
                @scrapydev20
              </ExternalLink>
            </span>
          </div>
          <div className="text-zinc-400">Submitted responses are used only for SCRATEE early access.</div>
        </div>
      </footer>
    </>
  )
}
