/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        page: "#efece4",
        card: "#faf8f3",
        ink: "#2a2622",
        muted: "#8a8378",
        line: "#e4dfd2",
        nat: "#2d3b3b",
        sharp: "#c24d2c",
        flat: "#3b5b82",
        amber: "#dd9f26",
      },
      fontFamily: {
        serif: ['Georgia', '"Iowan Old Style"', '"Palatino Linotype"', "serif"],
        mono: ["ui-monospace", '"SF Mono"', "Menlo", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
