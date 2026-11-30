"use client";
import { useEffect, useRef } from "react";
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const mv = (e: MouseEvent) => { x = e.clientX; y = e.clientY; };
    const tick = () => { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; if (ref.current) ref.current.style.transform = `translate(${cx - 10}px,${cy - 10}px)`; raf = requestAnimationFrame(tick); };
    const over = (e: MouseEvent) => { const hit = (e.target as HTMLElement).closest("a,button,.chip"); ref.current?.classList.toggle("scale-[2.4]", !!hit); };
    window.addEventListener("mousemove", mv); window.addEventListener("mouseover", over); tick();
    return () => { window.removeEventListener("mousemove", mv); window.removeEventListener("mouseover", over); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="cursor-dot pointer-events-none fixed left-0 top-0 z-[100] h-5 w-5 rounded-full bg-gold mix-blend-difference transition-[scale] duration-200" />;
}
