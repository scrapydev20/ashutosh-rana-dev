'use client'

import { useRef, useState } from 'react'

// Four illustrative examples. In each excerpt, [[term]] marks a highlighted
// term; every marked term must also appear in that example's `terms` list.

type Kind = 'Security ID' | 'Error Code' | 'Symbol' | 'Identifier' | 'Acronym'

interface Example {
  id: string
  tab: string
  source: string
  excerpt: string
  terms: { term: string; kind: Kind }[]
}

const examples: Example[] = [
  {
    id: 'cloud',
    tab: 'Cloud & API Docs',
    source: 'Cloud storage reference',
    excerpt:
      'To rotate credentials, call [[RotateAccessKey]] on the [[IAM]] service account. Requests signed with the old key fail with [[AccessDenied]] until the change propagates. Large exports should page through results with the [[next_page_cursor]] field. If you receive [[TooManyRequests]], wait for the time in the [[Retry-After]] header before retrying.',
    terms: [
      { term: 'RotateAccessKey', kind: 'Symbol' },
      { term: 'IAM', kind: 'Acronym' },
      { term: 'AccessDenied', kind: 'Error Code' },
      { term: 'next_page_cursor', kind: 'Identifier' },
      { term: 'TooManyRequests', kind: 'Error Code' },
      { term: 'Retry-After', kind: 'Identifier' },
    ],
  },
  {
    id: 'security',
    tab: 'Security & Incidents',
    source: 'Incident report',
    excerpt:
      'The [[SOC]] confirmed active exploitation of [[CVE-2026-18421]] in the edge gateway. Attackers replayed session cookies matched by rule [[WAF-4471]], which raised [[ERR_AUTH_REPLAY]] in the audit log. Affected hosts were isolated and keys rotated per runbook [[IR-112]]. Customers should upgrade and review advisory [[GHSA-x2f9-7mq4-pp3c]].',
    terms: [
      { term: 'SOC', kind: 'Acronym' },
      { term: 'CVE-2026-18421', kind: 'Security ID' },
      { term: 'WAF-4471', kind: 'Identifier' },
      { term: 'ERR_AUTH_REPLAY', kind: 'Error Code' },
      { term: 'IR-112', kind: 'Identifier' },
      { term: 'GHSA-x2f9-7mq4-pp3c', kind: 'Security ID' },
    ],
  },
  {
    id: 'protocol',
    tab: 'Protocol & Systems Specs',
    source: 'Network protocol spec',
    excerpt:
      'A node that receives a [[BLOCK_ANNOUNCE]] message must check the parent hash before relaying it. If the parent is unknown, it replies with [[ERR_UNKNOWN_PARENT]] and requests the missing range with [[GetBlockHeaders]]. Each header carries a [[state_root]] committed by the proposer. Peers that exceed [[MAX_INFLIGHT_REQUESTS]] are dropped from the [[P2P]] mesh.',
    terms: [
      { term: 'BLOCK_ANNOUNCE', kind: 'Identifier' },
      { term: 'ERR_UNKNOWN_PARENT', kind: 'Error Code' },
      { term: 'GetBlockHeaders', kind: 'Symbol' },
      { term: 'state_root', kind: 'Identifier' },
      { term: 'MAX_INFLIGHT_REQUESTS', kind: 'Identifier' },
      { term: 'P2P', kind: 'Acronym' },
    ],
  },
  {
    id: 'ops',
    tab: 'Enterprise & Ops Docs',
    source: 'Operations runbook',
    excerpt:
      'If the nightly [[billing_sync_v2]] job fails with [[ORA-01555]], page the data platform on-call and follow runbook [[OPS-2207]]. Do not restart the job until the [[SLA]] window closes. Confirm that [[reconcile_ledger()]] finished before reopening ticket [[INC-48213]] in the [[ITSM]] queue.',
    terms: [
      { term: 'billing_sync_v2', kind: 'Identifier' },
      { term: 'ORA-01555', kind: 'Error Code' },
      { term: 'OPS-2207', kind: 'Identifier' },
      { term: 'SLA', kind: 'Acronym' },
      { term: 'reconcile_ledger()', kind: 'Symbol' },
      { term: 'INC-48213', kind: 'Identifier' },
      { term: 'ITSM', kind: 'Acronym' },
    ],
  },
]

// Full class strings so Tailwind keeps them.
const styles: Record<Kind, { pill: string; mark: string; active: string }> = {
  'Security ID': {
    pill: 'border-scratee-amber-500/30 bg-scratee-amber-500/15 text-scratee-amber-400',
    mark: 'bg-scratee-amber-500/15 decoration-scratee-amber-500/70',
    active: 'bg-scratee-amber-500/35 ring-1 ring-scratee-amber-400',
  },
  'Error Code': {
    pill: 'border-red-500/30 bg-red-500/10 text-red-300',
    mark: 'bg-red-500/15 decoration-red-400/70',
    active: 'bg-red-500/35 ring-1 ring-red-300',
  },
  Symbol: {
    pill: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
    mark: 'bg-sky-500/15 decoration-sky-400/70',
    active: 'bg-sky-500/35 ring-1 ring-sky-300',
  },
  Identifier: {
    pill: 'border-zinc-600 bg-zinc-800 text-zinc-200',
    mark: 'bg-zinc-500/20 decoration-zinc-400/70',
    active: 'bg-zinc-500/45 ring-1 ring-zinc-300',
  },
  Acronym: {
    pill: 'border-scratee-emerald/30 bg-scratee-emerald/15 text-emerald-300',
    mark: 'bg-scratee-emerald/15 decoration-scratee-emerald/70',
    active: 'bg-scratee-emerald/35 ring-1 ring-emerald-300',
  },
}

export default function ExampleShowcase() {
  const [selected, setSelected] = useState(0)
  const [hovered, setHovered] = useState<string | null>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const ex = examples[selected]
  const kindOf = (term: string) => ex.terms.find((t) => t.term === term)?.kind ?? 'Identifier'

  const select = (i: number) => {
    setSelected(i)
    setHovered(null)
    tabRefs.current[i]?.focus()
  }

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = examples.length - 1
    const next =
      e.key === 'ArrowRight' ? (selected === last ? 0 : selected + 1)
      : e.key === 'ArrowLeft' ? (selected === 0 ? last : selected - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null
    if (next === null) return
    e.preventDefault()
    select(next)
  }

  const parts = ex.excerpt.split(/\[\[(.+?)\]\]/)

  return (
    <div>
      <div
        role="tablist"
        aria-label="Example documents"
        onKeyDown={onKeyDown}
        className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]"
      >
        {examples.map((e, i) => (
          <button
            key={e.id}
            ref={(el) => {
              tabRefs.current[i] = el
            }}
            role="tab"
            id={`tab-${e.id}`}
            aria-selected={i === selected}
            aria-controls={`panel-${e.id}`}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => select(i)}
            className={`shrink-0 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
              i === selected
                ? 'border-scratee-amber-500/60 bg-scratee-amber-500/10 text-scratee-amber-400'
                : 'border-scratee-border bg-scratee-charcoal text-scratee-muted hover:text-scratee-ink'
            }`}
          >
            {e.tab}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${ex.id}`}
        aria-labelledby={`tab-${ex.id}`}
        className="mt-4 grid grid-cols-1 divide-y divide-scratee-border overflow-hidden rounded-2xl border border-scratee-border bg-scratee-charcoal md:grid-cols-2 md:divide-x md:divide-y-0"
        onMouseLeave={() => setHovered(null)}
      >
        <div className="p-5 sm:p-6">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-scratee-muted">
            Input: {ex.source}
          </div>
          <p className="text-sm leading-7 text-zinc-300 sm:text-[15px]">
            {parts.map((part, i) =>
              i % 2 === 0 ? (
                part
              ) : (
                <mark
                  key={i}
                  onMouseEnter={() => setHovered(part)}
                  onMouseLeave={() => setHovered(null)}
                  className={`whitespace-nowrap rounded px-1 py-px font-mono text-[0.85em] text-scratee-ink underline decoration-1 underline-offset-4 transition-colors ${
                    hovered === part ? styles[kindOf(part)].active : styles[kindOf(part)].mark
                  }`}
                >
                  {part}
                </mark>
              ),
            )}
          </p>
        </div>

        <div className="bg-scratee-obsidian/40 p-5 sm:p-6">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-scratee-muted">
            Output: {ex.terms.length} exact terms
          </div>
          <ul className="divide-y divide-scratee-border/70 text-xs sm:text-sm">
            {ex.terms.map((t) => (
              <li
                key={t.term}
                onMouseEnter={() => setHovered(t.term)}
                onMouseLeave={() => setHovered(null)}
                className={`-mx-2 flex items-center justify-between gap-3 rounded-md px-2 py-2 transition-colors ${
                  hovered === t.term ? 'bg-scratee-lift' : ''
                }`}
              >
                <span className={`font-mono ${hovered === t.term ? 'text-scratee-amber-400' : ''}`}>{t.term}</span>
                <span className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[11px] ${styles[t.kind].pill}`}>
                  {t.kind}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
