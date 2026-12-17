import type { Config } from "tailwindcss";

const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.ts"],
  theme: {
    extend: {
      colors: { bg: c("bg"), panel: c("panel"), line: c("line"), ink: c("ink"), mute: c("mute"), brand: c("brand"), hot: c("hot") },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: { "50%": { transform: "translate(60px,-50px) scale(1.12)" } },
        bob: { "50%": { transform: "translateY(-6px)" } },
        blink: { "50%": { opacity: "0" } },
        spin: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        float: "float 18s ease-in-out infinite",
        bob: "bob 4s ease-in-out infinite",
        blink: "blink 1s steps(1) infinite",
        "spin-slow": "spin 8s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
