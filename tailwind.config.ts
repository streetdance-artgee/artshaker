import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'navy': '#010172',
        'orange': '#FF582C',
        'secondary-gray': '#E8EBED',
      },
      keyframes: {
        'pulse-custom': {
          '0%': { transform: 'scale(1)', opacity: '0.5' },
          '100%': { transform: 'scale(1.2)', opacity: '0.8' },
        },
        'slide-in-up': { // New keyframe for modal
          '0%': { transform: 'translateY(50px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'shake-custom': {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-5px) rotate(-5deg)' },
          '40%, 80%': { transform: 'translateX(5px) rotate(5deg)' },
        },
      },
      animation: {
        'pulse-custom': 'pulse-custom 4s infinite alternate',
        'shake-custom': 'shake-custom 0.5s ease',
        'slide-in-up': 'slide-in-up 0.3s ease-out forwards', // New animation
      },
    },
  },
  plugins: [],
}
export default config
