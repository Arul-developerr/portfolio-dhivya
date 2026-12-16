/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          main: 'var(--bg-main)',
          dark: 'var(--bg-dark)',
        },
        surface: {
          white: 'var(--surface-white)',
          dark: 'var(--surface-dark)',
        },
        accent: {
          primary: 'var(--accent-primary)',
          hover: 'var(--accent-primary-hover)',
          secondary: 'var(--accent-secondary)',
          coral: 'var(--accent-coral)',
        },
        ink: {
          main: 'var(--text-main)',
          secondary: 'var(--text-secondary)',
          light: 'var(--text-on-dark)',
          mutedDark: 'var(--text-muted-on-dark)',
        },
        line: {
          light: 'var(--border-light)',
          dark: 'var(--border-dark)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
