/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF7F2",
        blush: "#F4E7E8",
        burgundy: "#651D35",
        rose: "#C88C9B",
        charcoal: "#292426",
        champagne: "#C7A77B",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', "Georgia", "serif"],
        sans: ['"DM Sans"', '"Manrope"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};