/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cemil: {
          red: '#E9231A',
          orange: '#FF8B08',
          yellow: '#FFD52A',
          cream: '#FFF5E6',
          brown: '#54271C',
        },
      },
      fontFamily: {
        display: ['Baloo 2', 'sans-serif'],
        sans: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
