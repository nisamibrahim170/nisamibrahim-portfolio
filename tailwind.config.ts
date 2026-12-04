import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        ink: '#1C1B1A',      // primary text
  taupe: '#6E6A64',    // secondary text
  stone: '#EBE6DF',    // borders
  ivory: '#FAF8F5',    // section background
  clay: { DEFAULT: '#C68B6B', dark: '#B37757' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '7xl': '80rem',
      },
    },
  },
  plugins: [],
} satisfies Config;