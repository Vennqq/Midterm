/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./index_Version3.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["DM Sans", "Inter", "ui-sans-serif", "sans-serif"],
      },
      colors: {
        ink: "#20221f",
        muted: "#858780",
        paper: "#f7f7f4",
        line: "#e9e9e3",
        lime: "#d9f279",
        violet: "#7863e9",
      },
      boxShadow: {
        card: "0 8px 28px rgba(35, 38, 29, 0.045)",
      },
    },
  },
  plugins: [],
}
