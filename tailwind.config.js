/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'trading': {
          'dark': '#1e1e1e',
          'darker': '#161618',
          'accent': '#ff6b35',
          'success': '#26a69a',
          'danger': '#ef5350',
          'warning': '#ff9800',
          'text': '#d1d4dc',
          'muted': '#8e8e93'
        }
      }
    },
  },
  plugins: [],
}