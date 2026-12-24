/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // themed (light/dark) via CSS variables in index.css
        ink: "rgb(var(--ink) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        mute: "rgb(var(--mute) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        sky: "rgb(var(--sky) / <alpha-value>)",
        bone: "rgb(var(--bone) / <alpha-value>)",
        azure: "rgb(var(--azure) / <alpha-value>)", // sky blue that stays readable as text
        night: "rgb(var(--night) / <alpha-value>)",
        // fixed
        lime: "#D7F55A",
        skyd: "#7CC3EE",
        chalk: "#F4F5F1",
        coal: "#111111",
      },
      fontFamily: {
        display: ['"Geist Variable"', "Arial", "sans-serif"],
        wide: ['"Geist Variable"', "Arial", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Geist Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.06em" },
    },
  },
  plugins: [],
};
