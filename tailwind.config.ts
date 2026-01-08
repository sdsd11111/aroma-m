import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        aroma: {
          coffee: "#452C1E", // Deep brown from logo
          cream: "#F9F7F2",  // Off-white/Cream
          leaf: "#4A5D4E",    // Forest green accent
          bg: "#F9F7F2",
          text: "#452C1E",
        },
        nature: {
          900: "#1a472a", // Deep Green
          800: "#2c5e3e",
          100: "#eaf2eb", // Light green tint
        },
        earth: {
          900: "#5D4037", // Dark coffee
          600: "#8D6E63", // Medium earth
          100: "#F5F5DC", // Beige
          50: "#F9F9F5",  // Cream white
        },
      },
      fontFamily: {
        serif: ["var(--font-florensa)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
