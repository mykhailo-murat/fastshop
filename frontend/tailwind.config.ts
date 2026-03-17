import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1f2937",
        sand: "#f4efe6",
        clay: "#c9734f",
        moss: "#55705a",
        fog: "#f8fafc"
      },
      fontFamily: {
        sans: ["Space Grotesk", "IBM Plex Sans", "system-ui", "sans-serif"]
      },
      boxShadow: {
        card: "0 20px 60px -24px rgba(31, 41, 55, 0.25)"
      }
    }
  },
  plugins: []
} satisfies Config;
