import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blue:      "#0EA5E9",
        "blue-d":  "#0284C7",
        "blue-xl": "#E0F2FE",
        ink:       "#0F172A",
        slate:     "#64748B",
        snow:      "#F8FAFC",
        border:    "#E2E8F0",
      },
      fontFamily: {
        mont:  ["Montserrat","sans-serif"],
        inter: ["Inter","sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
