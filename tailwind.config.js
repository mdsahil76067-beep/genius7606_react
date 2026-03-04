/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      // ── Brand colour palette ────────────────────────────────
      colors: {
        bg:       '#0f172a',
        surface:  '#1e293b',
        surface2: '#162032',
        border:   '#2d3f57',
        accent:   {
          DEFAULT: '#38bdf8',
          hover:   '#7dd3fc',
        },
        yellow: {
          DEFAULT: '#facc15',
          dim:     '#fde68a',
        },
        muted:   '#94a3b8',
        success: '#34d399',
        danger:  '#f87171',
      },
      // ── Typography ─────────────────────────────────────────
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      // ── Shadows ────────────────────────────────────────────
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.35)',
        glow: '0 0 32px rgba(56,189,248,0.18)',
        'glow-lg': '0 0 48px rgba(56,189,248,0.25)',
      },
      // ── Border radius ──────────────────────────────────────
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.75rem',
      },
      // ── Animation ─────────────────────────────────────────
      keyframes: {
        pulse: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%':       { opacity: 0.5, transform: 'scale(0.7)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        orbFloat: {
          from: { transform: 'translateY(0) scale(1)' },
          to:   { transform: 'translateY(-30px) scale(1.05)' },
        },
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%':       { opacity: 0.3 },
        },
      },
      animation: {
        pulse:     'pulse 2s ease-in-out infinite',
        shimmer:   'shimmer 1.5s infinite',
        orbFloat:  'orbFloat 8s ease-in-out infinite alternate',
        'orb-slow': 'orbFloat 11s ease-in-out infinite alternate',
        blink:     'blink 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
