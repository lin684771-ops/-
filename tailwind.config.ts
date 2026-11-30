import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        felt: "#1F3D2B", dice: "#D7263D", cream: "#F4E9D3", gold: "#F2B134", ink: "#14110F",
        bg: "var(--bg)", fg: "var(--fg)", card: "var(--card)", muted: "var(--muted)", line: "var(--line)",
      },
      fontFamily: { display: ["'Space Grotesk'", "'Noto Sans TC'", "sans-serif"], sans: ["'Noto Sans TC'", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
