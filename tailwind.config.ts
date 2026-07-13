import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/app/**/*.{ts,tsx,mdx}',
    './src/components/**/*.{ts,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: 'var(--ink)',
          soft: 'var(--ink-soft)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          hover: 'var(--surface-hover)',
          border: 'var(--surface-border)',
        },
        paper: {
          DEFAULT: 'var(--paper)',
          muted: 'var(--paper-muted)',
          faint: 'var(--paper-faint)',
        },
        signal: {
          DEFAULT: 'var(--signal)',
          dim: 'var(--signal-dim)',
          soft: 'var(--signal-soft)',
        },
        severity: {
          info: 'var(--sev-info)',
          low: 'var(--sev-low)',
          medium: 'var(--sev-medium)',
          high: 'var(--sev-high)',
          critical: 'var(--sev-critical)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.04em' }],
      },
      maxWidth: {
        console: '76rem',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '8px',
        lg: '10px',
      },
      boxShadow: {
        panel: '0 1px 0 0 rgba(233, 235, 231, 0.04) inset, 0 8px 24px -12px rgba(0,0,0,0.5)',
        'panel-hover': '0 1px 0 0 rgba(233, 235, 231, 0.06) inset, 0 16px 40px -16px rgba(0,0,0,0.65)',
      },
      keyframes: {
        sweep: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        sweep: 'sweep 1.4s ease-out 1',
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
