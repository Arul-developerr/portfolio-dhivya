/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        elevated: 'var(--bg-elevated)',
        glass: 'var(--bg-glass)',
        aubergine: {
          DEFAULT: 'var(--text-primary)',
          muted: 'var(--text-secondary)',
        },
        orchid: {
          DEFAULT: 'var(--accent-primary)',
          hover: 'var(--accent-primary-hover)',
          soft: 'var(--accent-rose-soft)',
          blush: 'var(--bg-mesh-blush)',
        },
        lavender: {
          DEFAULT: 'var(--accent-secondary)',
          mist: 'var(--bg-mesh-lavender)',
        },
        peach: {
          glow: 'var(--accent-peach)',
          mist: 'var(--bg-mesh-peach)',
        },
        gold: {
          DEFAULT: 'var(--accent-gold)',
          ink: 'var(--accent-gold-ink)',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        script: ['"Allura"', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
