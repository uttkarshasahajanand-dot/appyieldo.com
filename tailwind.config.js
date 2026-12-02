/** @type {import('tailwindcss').Config} */
const c = (n) => `rgb(var(--c-${n}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Fixed AppYieldo palette only (Lavender & Indigo): no default Tailwind hues are available.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#ffffff',
      plum: c('plum'),
      deep: c('deep'),
      line: c('line'),
      hover: c('hover'),
      mist: c('mist'),
      rose: c('rose'),
      lemon: c('lemon'),
      cream: c('cream'),
      ivory: c('ivory'),
      aubergine: c('aubergine'),
      body: c('body'),
    },
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 22px 50px -24px rgb(var(--c-plum) / 0.45)',
        lift: '0 30px 70px -28px rgb(var(--c-aubergine) / 0.55)',
        pop: '6px 6px 0 0 rgb(var(--c-plum))',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0) rotate(var(--r, 0deg))' }, '50%': { transform: 'translateY(-12px) rotate(var(--r, 0deg))' } },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        nudge: { '0%,100%': { transform: 'translateX(0)' }, '50%': { transform: 'translateX(4px)' } },
        'fade-up': { from: { opacity: 0, transform: 'translateY(8px)' }, to: { opacity: 1, transform: 'none' } },
        draw: { to: { 'stroke-dashoffset': 0 } },
        wiggle: { '0%,100%': { transform: 'rotate(-4deg)' }, '50%': { transform: 'rotate(4deg)' } },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'spin-slow': 'spin-slow 22s linear infinite',
        nudge: 'nudge 1.8s ease-in-out infinite',
        'fade-up': 'fade-up .35s ease-out both',
        wiggle: 'wiggle 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
