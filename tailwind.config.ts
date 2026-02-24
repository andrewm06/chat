import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          lime: "#A3EA57",
          deep: "#1F4D2B",
          accent: "#3E7C3A",
          white: "#FFFFFF",
          gray: "#E6E6E6",
        },
      },
    },
  },
};

export default config;
