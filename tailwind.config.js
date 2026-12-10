/** @type {import('tailwindcss').Config} */
// Palette sampled from the RareSpot logo: black badge, brushed chrome, racing red.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0A0B',
        carbon: '#151518',
        hair: '#2A2B30',
        crimson: { DEFAULT: '#CC1F2A', soft: '#E8414B', deep: '#8E0F17' },
        chrome: { DEFAULT: '#D7D9DE', dim: '#8E9098' },
        ink: '#F2F3F5',
        slate2: '#9A9CA4',
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
