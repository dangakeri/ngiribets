import { orange } from "@mui/material/colors";

const defaultTheme = require("tailwindcss/defaultTheme");
/** @type {import('tailwindcss').Config} */

export default {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Satoshi", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: "#66FD4D",
        secondary: "#324456",
        textGrey: "#fff",
        bgBody: "#16202c",
      },
    },
    screens: {
      xs: { max: "639px" },
      lg: { min: "1024px" },
      md: { min: "768px" },
    },
    animation: {
      "spin-fast": "spin 0.5s linear infinite",
    },
  },
  plugins: [],
};
