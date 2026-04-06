/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {

      /* COLORS */
      colors: {

        luxury: {
          background: "#F9FAFB",   // page background
          surface: "#FFFFFF",      // cards
          soft: "#F3F4F6",         // soft sections
        },

        gold: {
          DEFAULT: "#D4AF37",
          light: "#F5E6A6",
          dark: "#A8861C",
        },

        text: {
          primary: "#111827",
          secondary: "#4B5563",
          muted: "#9CA3AF",
        },

        border: {
          subtle: "#E5E7EB",
        },
      },

      /* FONTS */
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },

      /* FONT SIZES */
      fontSize: {
        hero: "64px",
        h1: "48px",
        h2: "36px",
        h3: "28px",
      },

      /* BORDER RADIUS */
      borderRadius: {
        card: "14px",
        button: "10px",
      },

      /* SHADOW */
      boxShadow: {
        luxury: "0 8px 25px rgba(0,0,0,0.06)",
        card: "0 2px 10px rgba(0,0,0,0.05)",
      },

      /* SPACING */
      spacing: {
        section: "6rem",
      }

    },
  },
  plugins: [],
};