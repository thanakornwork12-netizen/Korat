import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#5C3D2E", // espresso
        secondary: "#A0714F", // caramel brown
        accent: "#D4A96A", // soft gold
        background: "#FAF6F1", // warm cream
        surface: "#F0E8DC", // light beige
        text: "#2C1A0E", // deep brown
        muted: "#8C7B6E"
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Sarabun", "system-ui", "sans-serif"]
      },
      boxShadow: {
        "soft-elevated": "0 20px 40px rgba(92,61,46,0.15)"
      }
    }
  },
  plugins: []
};

export default config;

