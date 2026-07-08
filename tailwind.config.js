/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FBF9F1',
        ink: '#1B2620',
        paper: '#FFFFFF',
        leaf: {
          50: '#EFF7F1',
          100: '#DCEEE1',
          400: '#74C69D',
          500: '#40916C',
          600: '#2D6A4F',
          700: '#1B4332',
          900: '#0F2A1F',
        },
        citrus: {
          400: '#F7B267',
          500: '#F4A261',
          600: '#E27D3F',
        },
        tomato: {
          500: '#E63946',
        },
        charcoal: {
          800: '#20302A',
          900: '#141F1B',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        tag: '0.375rem',
        card: '1.25rem',
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(27, 67, 50, 0.25)',
        card: '0 4px 20px -6px rgba(20, 31, 27, 0.12)',
      },
    },
  },
  plugins: [],
}
