/** @type {import('tailwindcss').Config} */
export default {
  // Tell Tailwind which files to scan for class names
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ── Brand colours ──────────────────────────────────────────────
      colors: {
        // Primary — navy #1B2E4B
        navy: {
          50:  '#f0f3f8',
          100: '#dce3ed',
          200: '#b6c4d8',
          300: '#8ea3be',
          400: '#5e7fa2',
          500: '#3d607f',
          600: '#2e4a62',
          700: '#1b2e4b', // ← primary CTA, logo, key UI
          800: '#142236',
          900: '#0d1822',
        },
        // Secondary — sand #C9B99A
        sand: {
          50:  '#faf8f4',
          100: '#f3ede3',
          200: '#e8dac9',
          300: '#d9c7ae',
          400: '#c9b99a', // ← secondary accent
          500: '#b5a080',
          600: '#9a8465',
          700: '#7d6a50',
          800: '#62523e',
          900: '#49392c',
        },
        // Accent — sage green #7D9B7A
        sage: {
          50:  '#f3f7f3',
          100: '#e4ede3',
          200: '#c6dbc5',
          300: '#9dbf9b',
          400: '#7d9b7a', // ← accent (pros, icons, subtle highlights)
          500: '#618064',
          600: '#4d664f',
          700: '#3d5240',
          800: '#314133',
          900: '#263328',
        },
        // Background — off-white #FAF7F2
        cream: {
          50:  '#fefdfb',
          100: '#faf7f2', // ← page background
          200: '#f3ece0',
          300: '#e9dfc9',
        },
      },
      // ── Typography ─────────────────────────────────────────────────
      fontFamily: {
        serif:  ['"Playfair Display"', 'Georgia', 'serif'],
        sans:   ['"Inter"', 'system-ui', 'sans-serif'],
      },
      // ── Spacing / sizing extras ────────────────────────────────────
      maxWidth: {
        '8xl': '88rem',
      },
    },
  },
  plugins: [],
}
