/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        space: ["Space Grotesk", "system-ui", "sans-serif"],
      },
      keyframes: {
        "hero-pulse": {
          "0%, 100%": { opacity: "0.6", transform: "translateX(-50%) scale(1)" },
          "50%": { opacity: "1", transform: "translateX(-50%) scale(1.12)" },
        },
        "hero-drift": {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(8%, -6%)" },
        },
      },
      animation: {
        "hero-pulse": "hero-pulse 7s ease-in-out infinite",
        "hero-drift": "hero-drift 11s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};