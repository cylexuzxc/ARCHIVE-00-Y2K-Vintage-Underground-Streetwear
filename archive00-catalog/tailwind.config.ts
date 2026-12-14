import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { jet: "#090909", charcoal: "#151515", bone: "#F2F0EB", mute: "#858585", crimson: "#8E2028", silver: "#C4C7CC", line: "#2a2a2a" },
    fontFamily: {
      display: ["'Pirata One'", "Georgia", "serif"],
      cond: ["Oswald", "'Arial Narrow'", "sans-serif"],
      sans: ["Inter", "system-ui", "sans-serif"],
    },
    keyframes: { marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } } },
    animation: { marquee: "marquee 26s linear infinite" },
  } },
  plugins: [],
};
export default config;
