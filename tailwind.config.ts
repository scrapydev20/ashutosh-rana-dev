import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'

// Colors are CSS variables (RGB channels) defined in app/globals.css: a light
// set on :root and a dark set on html.dark, so classes switch with the theme.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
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
          charcoal: '#111318',
          lift: '#161922',
          border: '#23262f',
          ink: '#f4f4f5',
          muted: '#a1a1aa',
          amber: { 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706' },
          emerald: '#10b981',
        },
      },
      maxWidth: {
        column: '700px',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', ...defaultTheme.fontFamily.sans],
        mono: ['var(--font-mono)', ...defaultTheme.fontFamily.mono],
      },
      typography: {
        site: {
          css: {
            '--tw-prose-body': 'rgb(var(--fg) / 0.95)',
            '--tw-prose-headings': 'rgb(var(--fg))',
            '--tw-prose-lead': 'rgb(var(--muted))',
            '--tw-prose-links': 'rgb(var(--link))',
            '--tw-prose-bold': 'rgb(var(--fg))',
            '--tw-prose-counters': 'rgb(var(--muted))',
            '--tw-prose-bullets': 'rgb(var(--muted))',
            '--tw-prose-hr': 'rgb(var(--border))',
            '--tw-prose-quotes': 'rgb(var(--fg) / 0.8)',
            '--tw-prose-quote-borders': 'rgb(var(--link))',
            '--tw-prose-captions': 'rgb(var(--muted))',
            '--tw-prose-code': 'rgb(var(--link))',
            '--tw-prose-pre-code': 'rgb(var(--code-fg))',
            '--tw-prose-pre-bg': 'rgb(var(--code-bg))',
            '--tw-prose-th-borders': 'rgb(var(--border))',
            '--tw-prose-td-borders': 'rgb(var(--border))',
            maxWidth: 'none',
            fontSize: '1.0625rem',
            lineHeight: '1.75',
            p: { marginTop: '0', marginBottom: '1.25rem' },
            'h2, h3, h4': { fontWeight: '500', letterSpacing: '-0.015em' },
            // Link color alone is under 3:1 against body text, so in-text
            // links stay underlined (WCAG 1.4.1).
            a: {
              fontWeight: '400',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              textDecorationThickness: '1px',
              transition: 'color 0.2s ease',
            },
            'a:hover': { color: 'rgb(var(--accent))' },
            em: { color: 'rgb(var(--fg))' },
            blockquote: {
              backgroundColor: 'rgb(var(--surface))',
              borderLeftWidth: '2px',
              borderRadius: '0 8px 8px 0',
              padding: '1.15rem 1.4rem',
              margin: '1.75rem 0',
              fontWeight: '400',
            },
            'blockquote p': { margin: '0' },
            'blockquote p:first-of-type::before': { content: 'none' },
            'blockquote p:last-of-type::after': { content: 'none' },
            ':not(pre) > code': {
              backgroundColor: 'rgb(var(--surface))',
              border: '1px solid rgb(var(--border))',
              borderRadius: '5px',
              padding: '0.12rem 0.38rem',
              fontSize: '0.85em',
              fontWeight: '400',
            },
            'code::before': { content: 'none' },
            'code::after': { content: 'none' },
            pre: {
              margin: '0',
              borderRadius: '0',
              padding: '1.15rem 1.25rem',
              fontSize: '0.84rem',
              lineHeight: '1.65',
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
