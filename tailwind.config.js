/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  safelist: [
    // Needed for dynamically built class strings in StatsCard, e.g. `bg-${color}-100`
    { pattern: /^(bg|text|border)-(brand|emerald|amber|rose)-(100|200|600)$/ },
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Primary bg
          50:  '#F3EEFF',
          100: '#E8DDFF',
          200: '#D1BBFF',
          // Secondary bg / accent
          300: '#B899FF',  // primary background
          400: '#9466FF',  // secondary background
          // Primary action color
          500: '#7433FF',
          600: '#4D00FF',  // primary colour
          // Secondary / deep
          700: '#3D00CC',
          800: '#2E0099',  // secondary colour
          // Text colours
          900: '#1F0066',  // text dark
          950: '#0F0033',  // text darkest
        },
      },
    },
  },
  plugins: [],
}

