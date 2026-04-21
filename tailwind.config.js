/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'fd-bg':           'var(--bg)',
        'fd-bg-elevated':  'var(--bg-elevated)',
        'fd-surface':      'var(--surface)',
        'fd-surface-hover':'var(--surface-hover)',
        'fd-border':       'var(--border)',
        'fd-fg1':          'var(--fg1)',
        'fd-fg2':          'var(--fg2)',
        'fd-fg3':          'var(--fg3)',
        'fd-fg4':          'var(--fg4)',
        'fd-accent':       'var(--accent)',
        'fd-accent-ink':   'var(--accent-ink)',
        'fd-success':      '#3ddc84',
        'fd-danger':       '#ff4d4d',
        ember: {
          300: '#ff8c4a',
          400: '#ff6b35',
          500: '#f04e1a',
          600: '#c93a12',
          700: '#8f2808',
        },
        flare: {
          300: '#ffe08a',
          400: '#ffd166',
          500: '#f5b82e',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body:    ['var(--font-body)'],
        mono:    ['var(--font-mono)'],
      },
      maxWidth: {
        '8xl': '1240px',
        '9xl': '1440px',
      },
      animation: {
        marquee:    'marquee 40s linear infinite',
        'pulse-dot':'pulse-dot 2s infinite',
      },
      keyframes: {
        marquee: {
          to: { transform: 'translateX(-50%)' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.4' },
        },
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        spring:     'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
