/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        iron: {
          900: '#0b0d10',
          800: '#111418',
          700: '#1a1e23',
          600: '#2a2f36',
          500: '#3b414b',
        },
        ember: {
          500: '#ff6b1a',
          400: '#ff8f3d',
          300: '#ffb36a',
        },
      },
      fontFamily: {
        got: ['Cinzel', 'serif'],
        ui: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        ember:
          '0 0 20px rgba(255,107,26,0.35), inset 0 0 10px rgba(255,107,26,0.15)',
      },
      keyframes: {
        emberFloat: {
          '0%': { transform: 'translateY(0) translateX(0)', opacity: '0.4' },
          '50%': {
            transform: 'translateY(-40px) translateX(10px)',
            opacity: '0.8',
          },
          '100%': {
            transform: 'translateY(-80px) translateX(-10px)',
            opacity: '0',
          },
        },
        heatShimmer: {
          '0%': { filter: 'blur(0px)' },
          '50%': { filter: 'blur(1.2px)' },
          '100%': { filter: 'blur(0px)' },
        },
        impactRing: {
          '0%': { transform: 'scale(0.7)', opacity: '0.0' },
          '60%': { transform: 'scale(1.15)', opacity: '1' },
          '100%': { transform: 'scale(1.4)', opacity: '0' },
        },
      },
      animation: {
        emberFloat: 'emberFloat 2.5s linear infinite',
        heatShimmer: 'heatShimmer 4s ease-in-out infinite',
        impactRing: 'impactRing 800ms ease-out 1',
      },
    },
  },
  plugins: [],
}
