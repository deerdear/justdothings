/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Familjen Grotesk Variable'", "Helvetica Neue", "Arial", "sans-serif"],
      },
      colors: {
        ink: "#17191c",
        slate: "#5b6065",
      },
    },
  },
  plugins: [],
};
