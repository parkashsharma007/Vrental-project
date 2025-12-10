/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'vrental-blue': '#60A5FA',
        'vrental-teal': '#0F766E',
      },
    },
  },
  plugins: [],
}



