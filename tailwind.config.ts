import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // The original design switches layout at 900px.
      screens: { md: '900px' },
      colors: {
        // Theme tokens (values live in src/index.css and change with light/dark).
        page: 'var(--bg)',
        surface: 'var(--surface)',
        paper: 'var(--paper)',
        ink: 'var(--ink)',
        line: 'var(--line)',
        accent: 'var(--accent)',
        // The whole palette: lime + violet (plus black/white from the theme tokens).
        lime: '#c3f04e',
        violet: '#7048f5',
      },
      fontFamily: {
        display: ['"Archivo Black"', '"Noto Sans Khmer"', '"Arial Black"', 'Impact', 'sans-serif'],
        mono: ['"Space Mono"', '"Noto Sans Khmer"', 'ui-monospace', 'Menlo', 'Consolas', 'monospace'],
      },
      borderWidth: { 3: '3px' },
      boxShadow: {
        hard: '4px 4px 0 var(--line)',
        'hard-sm': '2px 2px 0 var(--line)',
        'hard-lg': '8px 8px 0 var(--line)',
        ink: '5px 5px 0 #000',
        'ink-lg': '8px 8px 0 #000',
      },
      backgroundImage: {
        barcode:
          'repeating-linear-gradient(90deg,#000 0 2px,#fff 2px 5px,#000 5px 6px,#fff 6px 10px)',
      },
    },
  },
  plugins: [],
} satisfies Config
