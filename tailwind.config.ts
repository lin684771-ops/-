import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        felt: "#2A1B4A", dice: "#8B5CF6", cream: "#EDE6F5", gold: "#E0A93B", ink: "#0B0912",
        bg: "var(--bg)", fg: "var(--fg)", card: "var(--card)", muted: "var(--muted)", line: "var(--line)",
      },
      fontFamily: { display: ["'Space Grotesk'", "'Noto Sans TC'", "sans-serif"], sans: ["'Noto Sans TC'", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
