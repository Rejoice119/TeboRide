/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#0e302a',
          50: '#f2f7f5',
          100: '#e1ede8',
          200: '#c5ddd4',
          300: '#9ec4b7',
          400: '#71a594',
          500: '#4e8774',
          600: '#3a6c5c',
          700: '#2f564a',
          800: '#27463d',
          900: '#0e302a',
          950: '#071b17',
        },
        lime: {
          DEFAULT: '#c5f36b',
          hover: '#b5e855',
          light: '#eefbcf',
          dark: '#7ea436',
        },
        cream: {
          DEFAULT: '#f7f8f3',
          card: '#ffffff',
          darker: '#eaede4',
        },
        coral: {
          DEFAULT: '#e76f51',
          light: '#fdeee9',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'DM Sans', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
