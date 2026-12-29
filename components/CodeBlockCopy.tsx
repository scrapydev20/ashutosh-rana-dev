'use client'

import { useEffect, useRef } from 'react'

/** Attaches copy-to-clipboard behavior to build-time rendered `.code-card` blocks.
 *  Confirmation happens inline on the button itself (no corner toast). */
export default function CodeBlockCopy({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = containerRef.current
    if (!root) return

    const timers = new WeakMap<HTMLButtonElement, number>()

    const onClick = async (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-copy-code]')
      if (!target || !root.contains(target)) return

      const card = target.closest('.code-card')
      const code = card?.querySelector('pre code')
      const text = code?.textContent ?? ''
      if (!text) return

      try {
        await navigator.clipboard.writeText(text)
      } catch {
        const area = document.createElement('textarea')
        area.value = text
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        document.body.removeChild(area)
      }

      const prev = timers.get(target)
      if (prev) window.clearTimeout(prev)

      target.textContent = 'Copied'
      target.setAttribute('data-copied', 'true')

      const timer = window.setTimeout(() => {
        target.textContent = 'Copy'
        target.removeAttribute('data-copied')
      }, 1800)
      timers.set(target, timer)
    }

    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [])

  return <div ref={containerRef}>{children}</div>
}
