/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'teal': {
          50: '#e6f7f5',
          100: '#b3e8e3',
          200: '#80d9d1',
          300: '#4dcabf',
          400: '#1abead',
          500: '#0CA8A7', // Teal principal (nouveau)
          600: '#007F7E', // Teal foncé
          700: '#006666',
          800: '#004d4d',
          900: '#003333',
        },
        'lagon': {
          500: '#0CA8A7', // Alias pour compatibilité
          600: '#007F7E',
        },
        'corail': {
          400: '#F77F76', // Corail pastel (nouveau)
          500: '#F77F76',
          600: '#e66d64',
        },
        'beige': {
          50: '#F7F5F2', // Blanc cassé (nouveau)
          100: '#f5f0e8',
          200: '#ebe1d1',
          300: '#e1d2ba',
          400: '#d7c3a3',
          500: '#cdb48c',
        },
      },
      fontFamily: {
        'sans': ['Roboto', 'Open Sans', 'sans-serif'],
        'heading': ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
