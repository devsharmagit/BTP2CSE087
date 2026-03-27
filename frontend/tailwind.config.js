/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f7f9',
          100: '#e9edf2',
          200: '#c8d2dd',
          300: '#a2b3c5',
          400: '#6f849c',
          500: '#4e647d',
          600: '#394d65',
          700: '#2b3c50',
          800: '#223041',
          900: '#1a2533',
        },
        signal: {
          ok: '#0f8b6d',
          warn: '#ea7317',
          bad: '#d64550',
          repair: '#146ca4',
        },
      },
      boxShadow: {
        panel: '0 24px 40px -28px rgba(20, 39, 63, 0.45)',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'mesh-grid':
          'linear-gradient(to right, rgba(26, 37, 51, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(26, 37, 51, 0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '34px 34px',
      },
    },
  },
  plugins: [],
}

