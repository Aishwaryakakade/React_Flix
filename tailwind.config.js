/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        "sharp-sans": ["Sharp Sans", "sans-serif"],
      },
      backgroundColor:{
        'custom-dark': '#141414'
      }

    },
  },
  plugins: [],
};
