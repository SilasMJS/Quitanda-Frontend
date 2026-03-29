/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        quitanda: {
          green: '#22c55e',
          orange: '#f97316',
          brown: '#78350f',
        }
      }
    },
  },
  plugins: [],
}
