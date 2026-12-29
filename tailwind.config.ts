import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

// Colors are CSS variables (RGB channels) defined in app/globals.css: a light
// set on :root and a dark set on html.dark, so classes switch with the theme.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        border: token('border'),
        fg: token('fg'),
        muted: token('muted'),
        accent: token('accent'),
        link: token('link'),
        amber: token('amber'),
        'code-bg': token('code-bg'),
        'code-fg': token('code-fg'),
        // SCRATEE landing page (app/scratee): fixed dark palette, separate
        // from the blog's light/dark tokens.
        scratee: {
          obsidian: '#09090b',
          charcoal: '#0f1115',
          lift: '#16181d',
          border: '#27272a',
          ink: '#f4f4f5',
          muted: '#a1a1aa',
          amber: { 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706' },
          emerald: '#10b981',
        },
      },
      maxWidth: {
        // ~68 to 74ch reading measure once horizontal padding is applied.
        column: '710px',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', ...defaultTheme.fontFamily.sans],
        mono: ['var(--font-mono)', ...defaultTheme.fontFamily.mono],
      },
      typography: {
        site: {
          css: {
            '--tw-prose-body': 'rgb(var(--fg) / 0.94)',
            '--tw-prose-headings': 'rgb(var(--fg))',
            '--tw-prose-lead': 'rgb(var(--muted))',
            '--tw-prose-links': 'rgb(var(--link))',
            '--tw-prose-bold': 'rgb(var(--fg))',
            '--tw-prose-counters': 'rgb(var(--muted))',
            '--tw-prose-bullets': 'rgb(var(--muted))',
            '--tw-prose-hr': 'rgb(var(--border))',
            '--tw-prose-quotes': 'rgb(var(--fg) / 0.85)',
            '--tw-prose-quote-borders': 'rgb(var(--border))',
            '--tw-prose-captions': 'rgb(var(--muted))',
            '--tw-prose-code': 'rgb(var(--fg))',
            '--tw-prose-pre-code': 'rgb(var(--code-fg))',
            '--tw-prose-pre-bg': 'rgb(var(--code-bg))',
            '--tw-prose-th-borders': 'rgb(var(--border))',
            '--tw-prose-td-borders': 'rgb(var(--border))',
            maxWidth: 'none',
            fontSize: '1.05rem',
            lineHeight: '1.75',
            p: { marginTop: '0', marginBottom: '1.25rem' },
            h2: {
              fontWeight: '600',
              letterSpacing: '-0.018em',
              marginTop: '2.25rem',
              marginBottom: '0.85rem',
              scrollMarginTop: '2rem',
            },
            h3: {
              fontWeight: '600',
              letterSpacing: '-0.012em',
              marginTop: '1.75rem',
              marginBottom: '0.65rem',
              scrollMarginTop: '2rem',
            },
            h4: {
              fontWeight: '600',
              scrollMarginTop: '2rem',
            },
            // Keep in-text links underlined so they do not depend on color alone (WCAG 1.4.1).
            a: {
              fontWeight: '400',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              textDecorationThickness: '1px',
              transition: 'color 0.16s ease',
            },
            'a:hover': { color: 'rgb(var(--accent))' },
            em: { color: 'rgb(var(--fg))' },
            blockquote: {
              backgroundColor: 'rgb(var(--surface))',
              borderLeftWidth: '2px',
              borderLeftColor: 'rgb(var(--muted) / 0.5)',
              borderRadius: '0 6px 6px 0',
              padding: '1rem 1.35rem',
              margin: '1.65rem 0',
              fontStyle: 'normal',
              fontWeight: '400',
            },
            'blockquote p': { margin: '0' },
            'blockquote p:first-of-type::before': { content: 'none' },
            'blockquote p:last-of-type::after': { content: 'none' },
            ':not(pre) > code': {
              backgroundColor: 'rgb(var(--surface))',
              border: '1px solid rgb(var(--border))',
              borderRadius: '4px',
              padding: '0.1rem 0.36rem',
              fontSize: '0.85em',
              fontWeight: '400',
            },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            pre: {
              margin: '0',
              borderRadius: '0',
              padding: '1.05rem 1.2rem',
              fontSize: '0.85rem',
              lineHeight: '1.65',
            },
            table: {
              fontSize: '0.92rem',
              lineHeight: '1.55',
            },
            'thead th': {
              fontWeight: '600',
              borderBottomWidth: '1px',
              borderBottomColor: 'rgb(var(--border))',
            },
            img: { borderRadius: '0.5rem', height: 'auto' },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
