/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17211F",
        muted: "#6B7772",
        primary: {
          DEFAULT: "#256B55",
          hover: "#1E5846",
          soft: "#EAF3EE",
        },
        background: "#F7F8F5",
        surface: "#FFFFFF",
        border: "#E6EAE5",
        success: "#287A52",
        warning: "#A86C19",
        danger: "#B84D4D",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
      },
      borderRadius: {
        card: "16px",
        control: "12px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(23, 33, 31, 0.04), 0 1px 3px rgba(23, 33, 31, 0.03)",
        "card-hover":
          "0 6px 18px rgba(23, 33, 31, 0.06), 0 2px 6px rgba(23, 33, 31, 0.04)",
      },
    },
  },
  plugins: [],
};
