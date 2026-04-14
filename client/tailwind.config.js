/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        oracle: {
          red: "#C74634",
          ember: "#9F2E22",
          blush: "#F9EEEB",
          slate: "#172033",
          fog: "#F6F7FA",
          line: "#E7EAF0",
        },
      },
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        panel: "0 20px 45px rgba(23, 32, 51, 0.08)",
      },
      backgroundImage: {
        "oracle-grid":
          "linear-gradient(rgba(199, 70, 52, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(23, 32, 51, 0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
