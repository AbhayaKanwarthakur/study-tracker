/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7ff',
          100: '#e0f0ff',
          200: '#c1e0ff',
          300: '#a1cfff',
          400: '#7eb5ff',
          500: '#5b9bff',
          600: '#4080e8',
          700: '#3366d6',
          800: '#2650c4',
          900: '#1a3ab2',
        }
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInFromLeft: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-in-out',
        slideInFromLeft: 'slideInFromLeft 0.3s ease-in-out',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
