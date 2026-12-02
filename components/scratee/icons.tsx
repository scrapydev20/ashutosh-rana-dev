// Inline SVG icons and the logo mark for the SCRATEE page. Stroke icons on a
// 24px grid; decorative, so hidden from screen readers.

type P = { className?: string }
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 24 24',
  'aria-hidden': true,
}

/** Geometric mark: two brackets holding one extracted, highlighted line. */
export function LogoMark({ className = 'h-7 w-7' }: P) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="#0f1115" stroke="#27272a" />
      <path d="M11 9H8v14h3M21 9h3v14h-3" fill="none" stroke="#a1a1aa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="11.5" y="14.5" width="9" height="3" rx="1.5" fill="#f59e0b" />
      <circle cx="16" cy="11.5" r="1" fill="#52525b" />
      <circle cx="16" cy="20.5" r="1" fill="#52525b" />
    </svg>
  )
}

export const ChatIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeWidth={2.6} />
  </svg>
)

export const ShieldLockIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 3l7 3v5.5c0 4.4-3 8.1-7 9.5-4-1.4-7-5.1-7-9.5V6l7-3z" />
    <rect x="9" y="11" width="6" height="5" rx="1" />
    <path d="M10.2 11V9.6a1.8 1.8 0 0 1 3.6 0V11" />
  </svg>
)

export const CrossIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 9l6 6M15 9l-6 6" />
  </svg>
)

export const CheckIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l2.7 2.7L16 9.8" />
  </svg>
)

export const SearchIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M20 20l-4.2-4.2M8.5 11h5" />
  </svg>
)

export const AlertShieldIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 3l7 3v5.5c0 4.4-3 8.1-7 9.5-4-1.4-7-5.1-7-9.5V6l7-3z" />
    <path d="M12 8.5v4M12 15.5h.01" strokeWidth={2.2} />
  </svg>
)

export const DocPenIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5" />
    <path d="M14 3l5 5h-5V3zM8.5 12h6M8.5 15.5h3" />
    <path d="M18.4 13.6a1.4 1.4 0 0 1 2 2L16 20l-2.6.6.6-2.6 4.4-4.4z" />
  </svg>
)

export const NodesIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="9" y="3" width="6" height="5" rx="1.2" />
    <rect x="3" y="16" width="6" height="5" rx="1.2" />
    <rect x="15" y="16" width="6" height="5" rx="1.2" />
    <path d="M12 8v4M6 16v-2h12v2" />
  </svg>
)

export const ArrowRightIcon = ({ className }: P) => (
  <svg {...base} className={className} strokeWidth={2.2}>
    <path d="M13 6l6 6-6 6M19 12H5" />
  </svg>
)
