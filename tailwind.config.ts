import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: '#F5EFE6',
          50: '#FBF8F2',
          100: '#F5EFE6',
          200: '#EDE3D2',
          300: '#E0D2B8',
        },
        ink: {
          DEFAULT: '#1A1A1A',
          50: '#3A3A3A',
          100: '#2A2A2A',
          900: '#0A0A0A',
        },
        rarity: {
          common: '#7C8B7E',
          uncommon: '#2E7D5B',
          rare: '#3D6CC4',
          legendary: '#B8842C',
          cursed: '#6E2D5C',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fade-in 200ms ease-out',
        'slide-up': 'slide-up 240ms ease-out',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
