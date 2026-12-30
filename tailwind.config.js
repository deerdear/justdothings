/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Familjen Grotesk Variable'", "Helvetica Neue", "Arial", "sans-serif"],
      },
      colors: {
        sea: "#00506b",
        ink: "#14242b",
        slate: "#536870",
      },
    },
  },
  plugins: [],
};
