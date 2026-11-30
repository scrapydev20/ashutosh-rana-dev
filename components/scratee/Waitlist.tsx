'use client'

import { useEffect, useRef, useState } from 'react'
import { FORMSPREE_FORM_ID } from '@/data/scratee'

// Two-step waitlist: (1) email + consent, (2) optional feedback questions.
// Both steps post to the same Formspree form; `form_step` tells them apart.
// Nothing is stored in the browser.

type Step = 'email' | 'feedback' | 'done'

const endpoint = FORMSPREE_FORM_ID ? `https://formspree.io/f/${FORMSPREE_FORM_ID}` : ''
// Without a form ID, dev walks through the steps without sending anything.
const simulate = !endpoint && process.env.NODE_ENV === 'development'

const input =
  'w-full rounded-xl border border-scratee-border bg-scratee-obsidian text-sm text-scratee-ink placeholder-zinc-500 focus:border-scratee-amber-500 focus:outline-none focus:ring-1 focus:ring-scratee-amber-500'
const label = 'mb-1.5 block text-sm font-medium'
const primary =
  'rounded-xl bg-scratee-amber-500 font-semibold text-sm text-scratee-obsidian transition-all hover:bg-scratee-amber-600 active:scale-[0.98] disabled:opacity-60'

/** Thrown with Formspree's own message when it rejects a submission. */
class SubmitError extends Error {}

// Formspree's AJAX API: POST the form data with `Accept: application/json`.
// On failure it replies { errors: [{ field?, message, code? }] }.
async function send(form: HTMLFormElement) {
  if (simulate) return
  if (!endpoint) throw new Error('not-configured')
  const res = await fetch(endpoint, {
    method: 'POST',
    body: new FormData(form),
    headers: { Accept: 'application/json' },
  })
  if (res.ok) return
  const body = await res.json().catch(() => null)
  const errors: { field?: string; message?: string }[] = body?.errors ?? []
  const message = errors
    .map((e) => (e.field ? `${e.field}: ${e.message}` : e.message))
    .filter(Boolean)
    .join(' ')
  throw message ? new SubmitError(message) : new Error('failed')
}

function errorText(err: unknown, fallback: string) {
  if (err instanceof SubmitError) return err.message
  if ((err as Error).message === 'not-configured') return 'The waitlist is not open yet. Please check back soon.'
  return fallback
}

function Honeypot() {
  return <input className="scratee-hp" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
}

const Check = ({ className }: { className: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

export default function Waitlist() {
  const [step, setStep] = useState<Step>('email')
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [doneText, setDoneText] = useState('We will reach out as soon as early access opens.')
  const [toast, setToast] = useState('')
  const headingRef = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)

  // Move keyboard/screen-reader focus to the new step's heading.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    headingRef.current?.focus()
  }, [step])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 3200)
    return () => clearTimeout(t)
  }, [toast])

  async function submitEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const value = String(data.get('email') || '').trim().toLowerCase()
    setStatus('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setStatus('Please enter a valid email address.')
      form.querySelector<HTMLInputElement>('#wl-email')?.focus()
      return
    }
    if (!data.get('consent')) {
      setStatus('Please check the updates consent box to continue.')
      form.querySelector<HTMLInputElement>('#wl-consent')?.focus()
      return
    }
    setBusy(true)
    try {
      await send(form)
      setEmail(value)
      setStep('feedback')
      setToast(simulate ? 'Dev mode: nothing was sent (no Formspree ID set).' : 'You are on the early access waitlist.')
    } catch (err) {
      setStatus(errorText(err, 'Could not submit right now. Please try again.'))
    } finally {
      setBusy(false)
    }
  }

  async function submitFeedback(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('')
    setBusy(true)
    try {
      await send(e.currentTarget)
      setDoneText('Your feedback was saved and will directly shape SCRATEE early access.')
      setStep('done')
      setToast('Feedback received. Thank you!')
    } catch (err) {
      setStatus(errorText(err, 'Could not send feedback. Please try again or skip.'))
    } finally {
      setBusy(false)
    }
  }

  const select = (id: string, name: string, text: string, placeholder: string, options: string[]) => (
    <div>
      <label htmlFor={id} className={label}>
        {text}
      </label>
      <select id={id} name={name} className={`${input} h-11 px-3`}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  )

  return (
    <div className="rounded-2xl border border-scratee-border bg-scratee-charcoal p-6 shadow-2xl shadow-black/40 sm:p-8">
      {step === 'email' && (
        <div>
          <div className="flex items-center justify-between gap-2">
            <h2 ref={headingRef} tabIndex={-1} className="text-xl font-bold tracking-tight focus:outline-none sm:text-2xl">
              Request early access
            </h2>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-scratee-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-scratee-emerald" aria-hidden="true" />
              <span>Early Access Waitlist</span>
            </span>
          </div>
          <p className="mt-1.5 text-sm text-scratee-muted">
            Leave your email to get notified when SCRATEE opens for early testing.
          </p>

          <form onSubmit={submitEmail} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="wl-email" className={label}>
                Work or personal email <span className="text-scratee-amber-500">*</span>
              </label>
              <input
                id="wl-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                className={`${input} h-11 px-3.5 font-mono`}
              />
            </div>

            <label className="flex cursor-pointer select-none items-start gap-2.5">
              <input
                id="wl-consent"
                name="consent"
                type="checkbox"
                value="yes"
                required
                className="mt-1 h-4 w-4 accent-scratee-amber-500"
              />
              <span className="text-xs leading-snug text-scratee-muted sm:text-sm">
                Send me SCRATEE early access updates. Unsubscribe anytime. <span className="text-scratee-amber-500">*</span>
              </span>
            </label>

            <Honeypot />
            <input type="hidden" name="form_step" value="waitlist_email" />

            <div className="pt-1">
              <button type="submit" disabled={busy} className={`${primary} w-full px-6 py-3 sm:w-auto`}>
                {busy ? 'Joining...' : 'Join the Waitlist'}
              </button>
            </div>
            <p role="status" aria-live="polite" className="min-h-[1.25rem] font-mono text-xs text-scratee-amber-400">
              {status}
            </p>
          </form>
        </div>
      )}

      {step === 'feedback' && (
        <div>
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-scratee-emerald/30 bg-scratee-emerald/10 p-4">
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-scratee-emerald" />
            <div className="min-w-0">
              <h2 ref={headingRef} tabIndex={-1} className="text-sm font-semibold focus:outline-none sm:text-base">
                You are on the list! Help shape SCRATEE (optional, 30 seconds)
              </h2>
              <p className="mt-0.5 break-all font-mono text-xs text-scratee-muted">
                Saved: <span className="text-scratee-ink">{email}</span>
              </p>
            </div>
          </div>

          <form onSubmit={submitFeedback} className="space-y-4">
            <input type="hidden" name="email" value={email} />
            <input type="hidden" name="form_step" value="pmf_feedback" />
            <Honeypot />

            {select('pmf-role', 'role', 'Your role', 'Select a role (optional)', [
              'AI / Search Engineer',
              'Backend / Platform Engineer',
              'Security / Compliance',
              'Technical Writer',
              'Founder / Indie Builder',
              'Other',
            ])}

            <div>
              <label htmlFor="pmf-today" className={label}>
                How do you pull exact terms or tags out of documents today?
              </label>
              <textarea
                id="pmf-today"
                name="current_approach"
                rows={2}
                placeholder="e.g., manual tagging, custom scripts, prompting an LLM..."
                className={`${input} resize-y p-3`}
              />
            </div>

            {select('pmf-frequency', 'frequency_30d', 'How often did this come up in the last 30 days?', 'Choose one (optional)', [
              'Never',
              '1-3 times',
              'Weekly',
              'Daily',
            ])}
            {select('pmf-pain', 'biggest_frustration', 'What is the biggest frustration with your current approach?', 'Choose one (optional)', [
              'LLM costs or latency',
              'Inconsistent or hallucinated output',
              'Privacy or compliance restrictions',
              'Too manual or brittle',
              'Other',
            ])}
            {select('pmf-delivery', 'delivery_preference', 'How would you want to use SCRATEE?', 'Choose one (optional)', [
              'Hosted API',
              'Local tool / self-hosted',
              'Web app',
              'Not sure yet',
            ])}

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button type="submit" disabled={busy} className={`${primary} px-5 py-2.5`}>
                {busy ? 'Sending...' : 'Send Feedback'}
              </button>
              <button
                type="button"
                onClick={() => setStep('done')}
                className="font-mono text-xs text-scratee-muted underline underline-offset-4 transition-colors hover:text-scratee-ink"
              >
                Skip for now
              </button>
            </div>
            <p role="status" aria-live="polite" className="min-h-[1.25rem] font-mono text-xs text-scratee-emerald">
              {status}
            </p>
          </form>
        </div>
      )}

      {step === 'done' && (
        <div className="space-y-3 py-4 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-scratee-emerald/30 bg-scratee-emerald/15">
            <Check className="h-5 w-5 text-scratee-emerald" />
          </div>
          <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold focus:outline-none">
            Thank you. You are on the SCRATEE waitlist.
          </h2>
          <p className="mx-auto max-w-md text-sm text-scratee-muted">{doneText}</p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setEmail('')
                setStatus('')
                setDoneText('We will reach out as soon as early access opens.')
                setStep('email')
              }}
              className="font-mono text-xs text-scratee-muted underline underline-offset-4 transition-colors hover:text-scratee-ink"
            >
              Add another email
            </button>
          </div>
        </div>
      )}

      {/* Toast: announced politely, never steals focus. */}
      <div aria-live="polite" className="pointer-events-none fixed bottom-5 right-5 z-50 w-full max-w-sm px-4 sm:px-0">
        {toast && (
          <div className="flex items-center gap-2.5 rounded-xl border border-scratee-emerald/40 bg-scratee-lift px-3.5 py-2.5 font-mono text-xs shadow-xl">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-scratee-emerald" aria-hidden="true" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </div>
  )
}
