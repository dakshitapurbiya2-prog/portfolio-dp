/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        atelier: 'rgb(var(--bg-atelier) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface) / <alpha-value>)',
        elevated: 'rgb(var(--bg-elevated) / <alpha-value>)',
        ivory: 'rgb(var(--bg-ivory) / <alpha-value>)',
        ink: 'rgb(var(--text-ink) / <alpha-value>)',
        'ink-secondary': 'rgb(var(--text-secondary) / <alpha-value>)',
        muted: 'rgb(var(--text-muted) / <alpha-value>)',
        border: 'rgb(var(--border-subtle) / <alpha-value>)',
        bronze: 'rgb(var(--accent-bronze) / <alpha-value>)',
        'bronze-light': 'rgb(var(--accent-bronze-light) / <alpha-value>)',
        steel: 'rgb(var(--accent-steel) / <alpha-value>)',
        'bronze-soft': 'rgb(var(--accent-bronze-soft) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        container: '1200px',
      },
      boxShadow: {
        atelier: '0 24px 60px -24px rgba(0, 0, 0, 0.72)',
        bronze: '0 0 48px -16px rgb(var(--accent-bronze) / 0.3)',
      },
    },
  },
  plugins: [],
};
