/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif Pro"', 'Georgia', 'serif'],
        reader: ['"Source Serif Pro"', 'Georgia', 'serif'],
      },
      colors: {
        brand: {
          50: '#eefbf3',
          100: '#d6f5e1',
          200: '#aeeac4',
          300: '#7ad9a0',
          400: '#45c27d',
          500: '#1da85f',
          600: '#0f8a4a',
          700: '#0c6e3c',
          800: '#0b5732',
          900: '#0a4729',
          950: '#042817',
        },
        accent: {
          50: '#fff8eb',
          100: '#feeac7',
          200: '#fdd289',
          300: '#fcb74b',
          400: '#fb9b20',
          500: '#f57b0a',
          600: '#d95c06',
          700: '#b43f09',
          800: '#92310e',
          900: '#78290f',
        },
        ink: {
          50: '#f7f8fa',
          100: '#eef0f4',
          200: '#dde1e9',
          300: '#c2c8d4',
          400: '#9aa3b3',
          500: '#717c8e',
          600: '#586275',
          700: '#464e5e',
          800: '#3a414f',
          900: '#1f2430',
          950: '#12151d',
        },
      },
      boxShadow: {
        card: '0 1px 3px 0 rgba(16, 24, 40, 0.06), 0 1px 2px 0 rgba(16, 24, 40, 0.04)',
        'card-hover': '0 8px 24px -4px rgba(16, 24, 40, 0.10), 0 4px 8px -2px rgba(16, 24, 40, 0.06)',
        pop: '0 12px 32px -4px rgba(16, 24, 40, 0.16), 0 4px 12px -2px rgba(16, 24, 40, 0.08)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        spin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        'scale-in': 'scale-in 0.15s ease-out',
        shimmer: 'shimmer 1.6s infinite linear',
      },
    },
  },
  plugins: [],
};
