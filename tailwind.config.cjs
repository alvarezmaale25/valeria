/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        script: ['"Dancing Script"', "cursive"]
      },
      colors: {
        romantic: {
          light: "#ffe4f0",
          DEFAULT: "#f97393",
          dark: "#e11d48"
        }
      }
    }
  },
  plugins: []
};
