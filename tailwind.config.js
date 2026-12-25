/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F0",
        lavender: "#E9DDF5",
        plum: "#51324F",
        berry: "#A66A91",
        beige: "#E8D8C5",
        cocoa: "#59443B",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        script: ['"Caveat"', "cursive"],
      },
      boxShadow: {
        soft: "0 12px 35px -10px rgba(81, 50, 79, 0.10)",
        card: "0 20px 50px -15px rgba(81, 50, 79, 0.14)",
        pill: "0 10px 30px -10px rgba(81, 50, 79, 0.12)",
      },
    },
  },
  plugins: [],
};