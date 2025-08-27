/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx,html}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FFF3EC",
          100: "#FFE3D3",
          200: "#FFC3A6",
          300: "#FFA178",
          400: "#FF8657",
          500: "#FF6A39", // base orange
          600: "#FF5B2C",
          700: "#E64A1E",
        },
        accent: {
          500: "#5C6CFF", // purple-ish headline color
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "Inter",
          "system-ui",
          "Arial",
          "Apple Color Emoji",
          "Segoe UI Emoji",
        ],
      },
      boxShadow: {
        card: "0 8px 24px rgba(15, 23, 42, 0.06)",
      },
      maxWidth: {
        site: "1120px",
      },
      borderRadius: {
        xl2: "1rem",
      },
    },
  },
  plugins: [],
};
