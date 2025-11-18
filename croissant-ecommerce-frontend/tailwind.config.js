/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        croissant: {
          50: '#fef5f1',
          100: '#fde8dd',
          200: '#f8cfc5',
          300: '#f3b6ad',
          400: '#ed7d66',
          500: '#e8441f',
          600: '#d23d1b',
          700: '#b03416',
          800: '#8d2a11',
          900: '#6f220c',
        }
      }
    },
  },
  plugins: [],
}

