/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { navy: '#0F172A', amber: { DEFAULT: '#F59E0B' }, emerald: { DEFAULT: '#10B981' } },
    fontFamily: { sans: ['Inter','ui-sans-serif','system-ui','sans-serif'], display: ['Inter','ui-sans-serif','system-ui','sans-serif'] },
  } },
  plugins: [],
};