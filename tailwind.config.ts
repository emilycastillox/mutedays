import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream:   '#F5F0E8',
        charcoal:'#1A1A1A',
        gold:    '#C9A96E',
        stone:   '#8A8680',
        sage:    '#9FAF98',
        night:   '#0E0E0E',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans:  ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
