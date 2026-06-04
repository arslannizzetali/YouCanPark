import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07111f",
        panel: "#0d1b2d",
        cyan: "#23d5d5",
        yellow: "#ffd447"
      },
      boxShadow: {
        glow: "0 0 28px rgba(35, 213, 213, 0.18)"
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(35,213,213,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(35,213,213,0.045) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
