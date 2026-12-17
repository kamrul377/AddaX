import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: { colors: { night: "#0a0e24", panel: "#141a3a", violet: "#7457f5", blue: "#4da8ff", mist: "#a7aed4" } } },
} satisfies Config;
