/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050506",
        coal: "#0b0b0d",
        concrete: "#17181b",
        slab: "#232529",
        dust: "#8a8c8f",
        bone: "#efece4",
        blood: "#d81f26",
        acid: "#c8ff23",
        amber: "#e8a34a",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        cond: ["var(--font-cond)", "Oswald", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      letterSpacing: {
        tightest: "-0.055em",
        mega: "-0.07em",
      },
      screens: {
        xs: "420px",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "42%": { opacity: "1" },
          "43%": { opacity: "0.35" },
          "45%": { opacity: "1" },
          "46%": { opacity: "0.6" },
          "48%": { opacity: "1" },
          "77%": { opacity: "1" },
          "78%": { opacity: "0.25" },
          "80%": { opacity: "1" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.022)" },
        },
        jitter: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "20%": { transform: "translate3d(-0.6px,0.4px,0)" },
          "40%": { transform: "translate3d(0.5px,-0.5px,0)" },
          "60%": { transform: "translate3d(-0.4px,-0.3px,0)" },
          "80%": { transform: "translate3d(0.6px,0.3px,0)" },
        },
        marquee: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
        marqueeReverse: {
          "0%": { transform: "translate3d(-50%,0,0)" },
          "100%": { transform: "translate3d(0,0,0)" },
        },
        steam: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0" },
          "12%": { opacity: "0.5" },
          "100%": { transform: "translateY(-220px) scale(2.4)", opacity: "0" },
        },
        drift: {
          "0%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(2%,-2%,0)" },
          "100%": { transform: "translate3d(0,0,0)" },
        },
      },
      animation: {
        flicker: "flicker 6s linear infinite",
        breathe: "breathe 3.6s ease-in-out infinite",
        jitter: "jitter 2.4s steps(2, end) infinite",
        marquee: "marquee 28s linear infinite",
        "marquee-rev": "marqueeReverse 34s linear infinite",
        drift: "drift 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
