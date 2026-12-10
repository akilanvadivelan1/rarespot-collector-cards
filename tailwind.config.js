/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0B0B0D',
        carbon: '#16161A',
        hair: '#26262C',
        crimson: { DEFAULT: '#D91E2A', soft: '#F0525C' },
        ink: '#F4F4F6',
        slate2: '#9A9AA2',
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
