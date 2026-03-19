/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        harvest: {
          50: '#fff8ed',
          100: '#ffefd2',
          200: '#ffdba3',
          300: '#ffc06a',
          400: '#ffa23a',
          500: '#ff8614',
          600: '#f06a0a',
          700: '#c7510b',
          800: '#9e4012',
          900: '#7f3612'
        },
        olive: {
          50: '#f6f8ef',
          100: '#e8edd7',
          200: '#d2dcae',
          300: '#b5c57d',
          400: '#98ad57',
          500: '#7d9240',
          600: '#617332',
          700: '#4a5829',
          800: '#3d4725',
          900: '#343d22'
        },
        berry: {
          50: '#fff1f5',
          100: '#ffe4ec',
          200: '#fecddc',
          300: '#fda4bf',
          400: '#fb7198',
          500: '#f43f74',
          600: '#e11d5a',
          700: '#be124b',
          800: '#9f123f',
          900: '#881337'
        }
      },
      boxShadow: {
        glow: '0 20px 45px -20px rgba(240, 106, 10, 0.45)',
      },
    },
  },
  plugins: [],
};
