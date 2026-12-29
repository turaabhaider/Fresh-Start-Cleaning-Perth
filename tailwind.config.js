/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1B3B2B",
          dark: "#0F241A",
          light: "#2A5741",
        },
        sage: {
          DEFAULT: "#8FA893",
          light: "#DCE6DE",
          soft: "#EEF4EF",
        },
        ivory: "#FAF8F4",
        beige: "#EFECE4",
        charcoal: "#26302B",
        slatewash: "#E8ECE9",
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};