/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        agri: {
          dark: '#08140d',
          green: '#22c55e',
        }
      }
    },
  },
  plugins: [],
}