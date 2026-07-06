/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#eefdfb',
          100: '#d3f8f3',
          200: '#a8efe6',
          300: '#71e0d3',
          400: '#3fc9bc',
          500: '#22aaa0',
          600: '#178983',
          700: '#186e6a',
          800: '#195856',
          900: '#194a48',
        },
        charcoal: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#0f0f0f',
          900: '#080808',
          950: '#040404',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Cormorant Garamond"', 'serif'],
        sans: ['"Jost"', 'sans-serif'],
      },
      backgroundImage: {
        'teal-gradient': 'linear-gradient(135deg, #a8efe6 0%, #22aaa0 50%, #186e6a 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        'teal': '0 0 40px -5px rgba(34, 170, 160, 0.35)',
        'teal-lg': '0 0 80px -10px rgba(34, 170, 160, 0.45)',
      },
    },
  },
  plugins: [],
}
