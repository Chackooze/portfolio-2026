/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#FFFFFF",
        mute: "#6F6F6F",
        line: "#E6E6E6",
        lime: "#D7F55A",
        sky: "#CFEAF9",
        skyd: "#7CC3EE",
        bone: "#F4F5F1",
      },
      fontFamily: {
        display: ['"Geist"', "Arial", "sans-serif"],
        wide: ['"Geist"', "Arial", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Geist"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      letterSpacing: { tightest: "-0.06em" },
    },
  },
  plugins: [],
};
