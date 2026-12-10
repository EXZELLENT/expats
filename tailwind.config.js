// Every colour is a CSS variable (see src/styles.css) so light, dark and the
// viewer's own theme all come from one set of tokens.
export default {
  content: ['./src/**/*.{js,jsx,html}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        quiet: 'var(--quiet)',
        brand: { DEFAULT: 'var(--brand)', strong: 'var(--brand-strong)', soft: 'var(--brand-soft)', ink: 'var(--brand-ink)', on: 'var(--on-brand)' },
        honey: { DEFAULT: 'var(--honey)', soft: 'var(--honey-soft)', ink: 'var(--honey-ink)' },
        clay: { DEFAULT: 'var(--clay)', soft: 'var(--clay-soft)', ink: 'var(--clay-ink)' },
        sage: { DEFAULT: 'var(--sage)', soft: 'var(--sage-soft)', ink: 'var(--sage-ink)' },
      },
      fontFamily: {
        sans: ['Poppins', '"Helvetica Neue"', 'Helvetica', '"Segoe UI"', 'Arial', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '1240px' },
      boxShadow: {
        soft: '0 1px 2px var(--shadow), 0 8px 24px -12px var(--shadow)',
        lift: '0 2px 4px var(--shadow), 0 18px 40px -18px var(--shadow-strong)',
      },
    },
  },
  plugins: [],
};
