import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: {
    extend: {
      colors: {
        night: "rgb(var(--bg) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        violet: "rgb(var(--violet) / <alpha-value>)",
        blue: "rgb(var(--blue) / <alpha-value>)",
        mist: "rgb(var(--mist) / <alpha-value>)",
      },
      fontFamily: {
  sans: ['"Titillium Web"', '"Hind Siliguri"', "system-ui", "sans-serif"],
},
    },
  },
} satisfies Config;