/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFAF5',
          100: '#FAF6EE',
          200: '#F5EDD8',
          300: '#EEE0C0',
        },
        teal: {
          50: '#E8F4F4',
          100: '#C5E3E3',
          200: '#8ABFBF',
          300: '#4F9B9B',
          400: '#2A7A7A',
          500: '#0F5C5C',
          600: '#0A4747',
          700: '#073535',
          800: '#042424',
        },
        gold: {
          50: '#FBF5E8',
          100: '#F5E7C5',
          200: '#ECCF8A',
          300: '#E3B75F',
          400: '#D4A65A',
          500: '#C4903A',
          600: '#A8762E',
          700: '#8A5E22',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-teal': '0 0 40px rgba(15,92,92,0.15)',
        'glow-gold': '0 0 40px rgba(212,166,90,0.20)',
      },
    },
  },
  plugins: [],
};
