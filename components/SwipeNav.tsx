"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const order = ["/", "/games", "/forum", "/groups", "/table"];
const family: Record<string, string[]> = { "/games": ["/games", "/murder", "/trpg", "/new", "/pnp", "/gear", "/favorites"], "/table": ["/table", "/dice", "/score", "/voice"] };
const idxOf = (p: string) => order.findIndex((h) => (h === "/" ? p === "/" : p.startsWith(h) || (family[h] ?? []).some((x) => p.startsWith(x))));

/** 手機左右滑動切換底部 5 個主分頁；橫向捲動區、輸入框、地圖/彈窗開啟時不觸發 */
export default function SwipeNav() {
  const path = usePathname(); const router = useRouter();
  useEffect(() => {
    let sx = 0, sy = 0, ok = false, t0 = 0;
    const start = (e: TouchEvent) => {
      const el = e.target as HTMLElement; const t = e.touches[0];
      ok = e.touches.length === 1 && !el.closest("input,textarea,select,[data-noswipe],.overflow-x-auto,[role=dialog]") && document.body.style.overflow !== "hidden";
      sx = t.clientX; sy = t.clientY; t0 = Date.now();
    };
    const end = (e: TouchEvent) => {
      if (!ok || window.innerWidth >= 1024) return;
      const t = e.changedTouches[0]; const dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) < 90 || Math.abs(dy) > 45 || Math.abs(dx) < Math.abs(dy) * 2.5 || Date.now() - t0 > 600) return;
      const i = idxOf(path); if (i < 0) return;
      const n = dx < 0 ? i + 1 : i - 1; if (n < 0 || n >= order.length) return;
      router.push(order[n]);
    };
    document.addEventListener("touchstart", start, { passive: true }); document.addEventListener("touchend", end, { passive: true });
    return () => { document.removeEventListener("touchstart", start); document.removeEventListener("touchend", end); };
  }, [path, router]);
  return null;
}
