/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#080808',
        'bg-surface': '#111111',
        'bg-card': '#161616',
        'accent-gold': '#c9a84c',
        'accent-glow': '#f0c060',
        'accent-dim': '#8a6f2e',
        'text-primary': '#ffffff',
        'text-secondary': '#a0a0a0',
        'text-muted': '#555555',
        'border-gold': 'rgba(201,168,76,0.2)',
      },
      fontFamily: {
        bebas: ['Bebas Neue', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
      },
      boxShadow: {
        'gold': '0 0 20px rgba(201,168,76,0.3)',
        'gold-lg': '0 0 40px rgba(201,168,76,0.4)',
        'gold-xl': '0 0 60px rgba(201,168,76,0.5)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201,168,76,0.3)' },
          '50%': { boxShadow: '0 0 60px rgba(201,168,76,0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}