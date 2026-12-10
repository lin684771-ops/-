import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        felt: "#1B3A5C", dice: "#F28C38", cream: "#F6E9D2", gold: "#F2C14E", ink: "#0B1426",
        bg: "var(--bg)", fg: "var(--fg)", card: "var(--card)", muted: "var(--muted)", line: "var(--line)",
      },
      fontFamily: { display: ["'Fredoka'", "'Noto Sans TC'", "sans-serif"], sans: ["'Noto Sans TC'", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
