import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink:          "#141312",
        navy:         "#24211d",
        brass:        "#b98b2f",
        "brass-light":"#c9a84c",
        "brass-dark": "#9a6f1e",
        blush:        "#9f7a3a",
        ivory:        "#f9f7f4",
        parchment:    "#ede5d4",
        "stone-soft": "#d9cbb5",
        graphite:     "#4b5563",
        muted:        "#7c7169",
        cream:        "#fdfcfa",
        "ink-5":      "rgba(20,19,18,0.05)",
        "ink-8":      "rgba(20,19,18,0.08)",
        "ink-12":     "rgba(20,19,18,0.12)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans:  ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem,6vw,5.5rem)",     { lineHeight: "1.04", letterSpacing: "-0.025em" }],
        "display-lg": ["clamp(2.5rem,4.5vw,4.25rem)",{ lineHeight: "1.06", letterSpacing: "-0.022em" }],
        "display-md": ["clamp(2rem,3.5vw,3.25rem)",  { lineHeight: "1.1",  letterSpacing: "-0.018em" }],
        "display-sm": ["clamp(1.625rem,2.5vw,2.5rem)",{ lineHeight: "1.14", letterSpacing: "-0.014em" }],
        "body-lg":    ["1.0625rem", { lineHeight: "1.85" }],
        "body":       ["0.9375rem", { lineHeight: "1.75" }],
        "body-sm":    ["0.875rem",  { lineHeight: "1.65" }],
      },
      spacing: {
        "section-sm":  "4rem",
        "section-md":  "6rem",
        "section-lg":  "8rem",
        "section-xl":  "10rem",
      },
      boxShadow: {
        soft:       "0 20px 70px rgba(20, 19, 18, 0.08)",
        "soft-sm":  "0 8px 30px rgba(20, 19, 18, 0.06)",
        gold:       "0 14px 50px rgba(185, 139, 47, 0.22)",
        "gold-sm":  "0 6px 20px rgba(185, 139, 47, 0.16)",
        "card-hover":"0 28px 56px rgba(20, 19, 18, 0.12), 0 4px 14px rgba(185, 139, 47, 0.06)",
        glow:       "0 0 36px rgba(185, 139, 47, 0.14)",
        "inner-sm": "inset 0 1px 3px rgba(20, 19, 18, 0.06)",
      },
      backgroundImage: {
        "radial-hero": [
          "radial-gradient(circle at 15% 30%, rgba(185,139,47,.14), transparent 40%)",
          "radial-gradient(circle at 80% 70%, rgba(185,139,47,.07), transparent 35%)",
          "linear-gradient(135deg, #0c0b0a 0%, #141312 50%, #1e1b18 100%)",
        ].join(", "),
        "radial-subtle": [
          "radial-gradient(ellipse at 15% 50%, rgba(185,139,47,.055), transparent 55%)",
          "radial-gradient(ellipse at 85% 80%, rgba(20,19,18,.03), transparent 50%)",
        ].join(", "),
        "parchment-subtle": [
          "radial-gradient(ellipse at 20% 30%, rgba(185,139,47,.06), transparent 60%)",
          "linear-gradient(180deg, #ede5d4 0%, #f9f7f4 100%)",
        ].join(", "),
        "cream-gradient": "linear-gradient(180deg, #fdfcfa 0%, #f9f7f4 100%)",
      },
      borderRadius: {
        "4xl":  "2rem",
        "5xl":  "2.5rem",
        "6xl":  "3rem",
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.22, 1, 0.36, 1)",
        "ease-out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)"    },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-down": {
          "0%":   { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)"     },
        },
        "scale-in": {
          "0%":   { opacity: "0", transform: "scale(0.94)" },
          "100%": { opacity: "1", transform: "scale(1)"    },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)"   },
          "50%":      { transform: "translateY(-7px)" },
        },
        "pulse-brass": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(185,139,47,0.4)" },
          "70%":      { boxShadow: "0 0 0 10px rgba(185,139,47,0)" },
        },
      },
      animation: {
        "fade-up":      "fade-up    0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "fade-in":      "fade-in    0.6s  ease              forwards",
        "slide-down":   "slide-down 0.3s  ease              forwards",
        "scale-in":     "scale-in   0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "float":        "float      6s    ease-in-out        infinite",
        "pulse-brass":  "pulse-brass 2s   ease-in-out        infinite",
      },
    },
  },
  plugins: [],
};

export default config;
