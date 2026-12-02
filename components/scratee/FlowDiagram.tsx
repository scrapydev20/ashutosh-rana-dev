// Hero diagram: a dense technical doc flows into the SCRATEE shield node and
// comes out as typed, color-coded terms. Static inline SVG, no image files.

const mono = { fontFamily: 'var(--font-mono), ui-monospace, monospace' }

const pills = [
  { label: 'Security ID', color: '#fbbf24', bg: 'rgba(245,158,11,0.14)', line: 'rgba(245,158,11,0.45)' },
  { label: 'Error Code', color: '#fca5a5', bg: 'rgba(239,68,68,0.12)', line: 'rgba(239,68,68,0.4)' },
  { label: 'Symbol', color: '#7dd3fc', bg: 'rgba(14,165,233,0.12)', line: 'rgba(14,165,233,0.4)' },
  { label: 'Identifier', color: '#e4e4e7', bg: 'rgba(113,113,122,0.22)', line: 'rgba(161,161,170,0.4)' },
  { label: 'Acronym', color: '#6ee7b7', bg: 'rgba(16,185,129,0.14)', line: 'rgba(16,185,129,0.45)' },
]

// Doc text lines: [x, width, highlight color or null]
const docLines: [number, number, string | null][][] = [
  [[22, 40, null], [66, 30, '#f59e0b'], [100, 14, null]],
  [[22, 58, null], [84, 30, null]],
  [[22, 22, null], [48, 38, '#ef4444'], [90, 24, null]],
  [[22, 70, null], [96, 18, null]],
  [[22, 34, null], [60, 30, '#0ea5e9'], [94, 20, null]],
  [[22, 50, null], [76, 38, null]],
  [[22, 26, '#a1a1aa'], [52, 46, null]],
  [[22, 44, null], [70, 22, '#10b981']],
]

const PILL_X = 290
const pillY = (i: number) => 48 + i * 40

export default function FlowDiagram() {
  return (
    <svg
      viewBox="0 0 440 340"
      className="h-auto w-full"
      role="img"
      aria-labelledby="flow-title flow-desc"
    >
      <title id="flow-title">How SCRATEE works</title>
      <desc id="flow-desc">
        A dense technical document goes into SCRATEE and comes out as exact terms sorted into
        Security ID, Error Code, Symbol, Identifier and Acronym. Your documents are never logged,
        and the result is 100% repeatable.
      </desc>

      <defs>
        <radialGradient id="flow-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f59e0b" stopOpacity="0.35" />
          <stop offset="0.55" stopColor="#f59e0b" stopOpacity="0.08" />
          <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="flow-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c1d22" />
          <stop offset="1" stopColor="#0f1115" />
        </linearGradient>
        <filter id="flow-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* Document */}
      <text x="70" y="40" textAnchor="middle" fill="#a1a1aa" fontSize="10.5" style={mono}>
        Dense Technical Doc
      </text>
      <rect x="10" y="52" width="122" height="196" rx="10" fill="#0f1115" stroke="#27272a" />
      <path d="M112 52v16h20" fill="none" stroke="#27272a" />
      {docLines.map((line, row) =>
        line.map(([x, w, c], i) => (
          <rect
            key={`${row}-${i}`}
            x={x}
            y={82 + row * 19}
            width={w}
            height={c ? 7 : 5}
            rx={c ? 2 : 2.5}
            fill={c ?? '#3f3f46'}
            opacity={c ? 0.85 : 1}
          />
        )),
      )}

      {/* Doc -> node */}
      <path d="M136 150h34" stroke="#f59e0b" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.8" />
      <path d="M166 145l6 5-6 5" fill="none" stroke="#f59e0b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />

      {/* SCRATEE node */}
      <circle cx="216" cy="150" r="62" fill="url(#flow-glow)" />
      <path
        d="M216 112l30 12v22c0 18-12.5 33-30 39-17.5-6-30-21-30-39v-22l30-12z"
        fill="#f59e0b"
        opacity="0.35"
        filter="url(#flow-soft)"
      />
      <path
        d="M216 112l30 12v22c0 18-12.5 33-30 39-17.5-6-30-21-30-39v-22l30-12z"
        fill="url(#flow-shield)"
        stroke="#f59e0b"
        strokeWidth="1.6"
      />
      <rect x="205" y="145" width="22" height="17" rx="3" fill="none" stroke="#f4f4f5" strokeWidth="1.6" />
      <path d="M209.5 145v-4.5a6.5 6.5 0 0 1 13 0v4.5" fill="none" stroke="#f4f4f5" strokeWidth="1.6" />
      <circle cx="216" cy="153.5" r="1.8" fill="#f59e0b" />
      <text x="216" y="206" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="700" letterSpacing="2" style={mono}>
        SCRATEE
      </text>

      {/* Node -> typed pills */}
      {pills.map((p, i) => {
        const y = pillY(i) + 13
        return (
          <path
            key={p.label}
            d={`M248 150C266 150 268 ${y} ${PILL_X - 4} ${y}`}
            fill="none"
            stroke={p.line}
            strokeWidth="1.4"
          />
        )
      })}
      {pills.map((p, i) => (
        <g key={p.label} transform={`translate(${PILL_X} ${pillY(i)})`}>
          <rect width="140" height="26" rx="13" fill={p.bg} stroke={p.line} />
          <circle cx="15" cy="13" r="3.5" fill={p.color} />
          <text x="26" y="17.2" fill={p.color} fontSize="11.5" style={mono}>
            {p.label}
          </text>
        </g>
      ))}

      {/* Badges */}
      <g transform="translate(36 290)">
        <rect width="178" height="30" rx="15" fill="rgba(16,185,129,0.1)" stroke="rgba(16,185,129,0.4)" />
        <rect x="16" y="13" width="10" height="8" rx="1.5" fill="none" stroke="#10b981" strokeWidth="1.4" />
        <path d="M18 13v-2a3 3 0 0 1 6 0v2" fill="none" stroke="#10b981" strokeWidth="1.4" />
        <text x="34" y="19.5" fill="#6ee7b7" fontSize="11" style={mono}>
          Private: never logged
        </text>
      </g>
      <g transform="translate(232 290)">
        <rect width="166" height="30" rx="15" fill="rgba(245,158,11,0.1)" stroke="rgba(245,158,11,0.4)" />
        <path d="M17 15a5 5 0 0 1 8.5-3.5M27 15a5 5 0 0 1-8.5 3.5" fill="none" stroke="#f59e0b" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M25.5 9v2.6h-2.6M18.5 21v-2.6h2.6" fill="none" stroke="#f59e0b" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <text x="36" y="19.5" fill="#fbbf24" fontSize="11" style={mono}>
          100% repeatable
        </text>
      </g>
    </svg>
  )
}
