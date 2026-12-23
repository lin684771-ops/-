"use client";
import { CSSProperties, useId } from "react";

/** 手繪抖動濾鏡，掛在 layout 一次，其他 SVG 用 className="rough" 套用 */
export function RoughDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
        </filter>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}

const INK = "#1B1230";
// meeple：圓頂頭、展開雙臂、倒 V 雙腿（無面部）
const BODY = "M8.3 7.2C8.3 3.2 9.6 1.4 12 1.4C14.4 1.4 15.7 3.2 15.7 7.2L15.9 7.6C19 8.3 21.8 9.4 22.400 11.4C22.800 13 21.800 13.800 20.400 13.600L17.900 13.400C17.400 13.400 17.200 13.900 17.600 14.600L20.400 20.200C20.900 21.400 20.300 22.400 19.200 22.400L15.300 22.400C14.600 22.400 14.200 22 13.900 21.400L12 17.200L10.100 21.400C9.800 22 9.400 22.400 8.700 22.400L4.800 22.400C3.700 22.400 3.100 21.400 3.600 20.200L6.400 14.600C6.800 13.900 6.600 13.400 6.100 13.400L3.600 13.600C2.200 13.800 1.200 13 1.600 11.400C2.200 9.400 5 8.300 8.100 7.600Z";

export function Meeple({ color = "#F2493A", size = 32, className = "", style }: { color?: string; size?: number; face?: boolean; className?: string; style?: CSSProperties }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} style={style} aria-hidden>
      <defs><clipPath id={id}><path d={BODY} /></clipPath></defs>
      <path d={BODY} fill={color} />
      <path d={BODY} fill="#000" opacity=".12" />
      <circle cx="9" cy="6" r="19" fill={color} clipPath={`url(#${id})`} />
    </svg>
  );
}

export function MeepleRow({ total, filled, size = 18, color = "#F2C14E" }: { total: number; filled: number; size?: number; color?: string }) {
  return <span className="inline-flex gap-0.5">{Array.from({ length: total }).map((_, i) => <Meeple key={i} size={size} face={false} color={i < filled ? color : "rgba(143,166,201,.25)"} />)}</span>;
}

export function Hourglass({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 32" width={size} height={size * 1.33} className={className} aria-hidden>
      <g className="hg rough" style={{ transformOrigin: "12px 16px" }}>
        <path d="M5 3h14M5 29h14" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M6.5 4c0 6 5.5 8 5.5 12S6.5 22 6.5 28h11c0-6-5.5-8-5.5-12S17.5 10 17.5 4z" fill="rgba(246,233,210,.25)" stroke="#F6E9D2" strokeWidth="1.4" strokeLinejoin="round" />
        <path className="top" d="M8 5.2h8c-.4 3.2-2.6 5-4 8.8-1.4-3.800-3.600-5.600-4-8.800z" fill="#F2C14E" />
        <path className="bot" d="M12 17.500c1.600 2.400 4.300 4 5 9.300H7c.7-5.300 3.400-6.900 5-9.300z" fill="#F2C14E" />
      </g>
    </svg>
  );
}

const PIPS: Record<number, [number, number][]> = {
  1: [[12, 12]], 2: [[7, 7], [17, 17]], 3: [[7, 7], [12, 12], [17, 17]], 4: [[7, 7], [17, 7], [7, 17], [17, 17]],
  5: [[7, 7], [17, 7], [12, 12], [7, 17], [17, 17]], 6: [[7, 6.5], [17, 6.5], [7, 12], [17, 12], [7, 17.5], [17, 17.5]],
};
export function Die({ n = 1, size = 56, color = "#F6E9D2", className = "" }: { n?: number; size?: number; color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden>
      <g className="rough">
        <rect x="2" y="2.5" width="20" height="20" rx="5" fill={color} stroke={INK} strokeWidth="1.4" />
        <path d="M5 5.5c3-1.200 8-1.200 11-.2" stroke="#fff" strokeOpacity=".7" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        {(PIPS[n] ?? PIPS[1]).map(([x, y], i) => <circle key={i} cx={x} cy={y + .5} r="1.7" fill={n === 1 ? "#E8564A" : INK} />)}
      </g>
    </svg>
  );
}

export function CardIcon({ size = 28, color = "#6C8CF0" }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden><g className="rough">
      <rect x="4" y="3" width="13" height="18" rx="2.5" fill={color} stroke={INK} strokeWidth="1.3" transform="rotate(-8 10 12)" />
      <rect x="8" y="3.5" width="13" height="18" rx="2.5" fill="#F6E9D2" stroke={INK} strokeWidth="1.3" transform="rotate(7 14 12)" />
      <path d="M14.500 9.500l1.300 2.700 2.900.4-2.100 2 .5 2.900-2.600-1.400-2.600 1.400.5-2.900-2.100-2 2.900-.4z" fill="#F28C38" stroke={INK} strokeWidth=".8" strokeLinejoin="round" transform="rotate(7 14 12)" />
    </g></svg>
  );
}

export function Flower({ size = 22, color = "#E8708A" }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden><g className="rough">
      <path d="M12 14v8" stroke="#3FA7A0" strokeWidth="1.8" strokeLinecap="round" /><path d="M12 19c-3-.5-4-2-4.500-3.500 2.500 0 4 1 4.500 3.500z" fill="#3FA7A0" />
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="12" cy="6.500" rx="2.600" ry="3.600" fill={color} stroke={INK} strokeWidth=".9" transform={`rotate(${a} 12 11)`} />)}
      <circle cx="12" cy="11" r="2.200" fill="#F2C14E" stroke={INK} strokeWidth=".9" />
    </g></svg>
  );
}

export function Moon({ size = 56 }: { size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden><g className="rough"><path d="M15.500 3a9 9 0 1 0 5.500 12.500A7.500 7.500 0 0 1 15.500 3z" fill="#F6E9D2" stroke={INK} strokeWidth="1.2" /></g></svg>;
}

export function Stars({ count = 24 }: { count?: number }) {
  const pts = Array.from({ length: count }, (_, i) => ({ x: (i * 53) % 100, y: (i * 37) % 100, d: (i % 7) * .4, s: 2 + (i % 3) }));
  return <div className="pointer-events-none absolute inset-0" aria-hidden>{pts.map((p, i) => <span key={i} className="star absolute rounded-full bg-cream" style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.s, height: p.s, animationDelay: `${p.d}s` }} />)}</div>;
}

export function Backdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute -left-24 bottom-10 opacity-[.06]" style={{ animation: "slowspin 120s linear infinite" }}><Die n={5} size={420} /></div>
      <div className="absolute -right-20 top-24 rotate-12 opacity-[.06]"><CardIcon size={380} /></div>
    </div>
  );
}

export function Campfire({ size = 70 }: { size?: number }) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden>
      <circle cx="20" cy="22" r="19" fill="#F28C38" opacity=".15" />
      <g className="rough">
        <path className="flame" d="M20 6c3 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-5 3-7 1 2 2 2 2.500 3 .5-3 .5-6 1.500-9z" fill="#F28C38" stroke={INK} strokeWidth="1" />
        <path className="flame" d="M20 14c1.500 3 3.500 4 3.500 7a3.500 3.500 0 0 1-7 0c0-2 1.500-3 2-4.500.5 1 1 1 1.500 1.500z" fill="#F2C14E" />
        <path d="M9 31l22-5M11 26l20 5" stroke="#5A3A24" strokeWidth="3.200" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** 浮島場景：桌邊的草地、營火與小人 */
export function Island() {
  return (
    <div className="relative mx-auto max-w-5xl overflow-hidden px-2 pt-10">
      <Stars count={18} />
      <div className="absolute right-6 top-4"><Moon size={44} /></div>
      <svg viewBox="0 0 800 220" className="relative w-full" aria-hidden>
        <g className="rough">
          <path d="M0 120c60-18 110 6 170-8s120 8 190-6 130 10 200-4 160 8 240-6v124H0z" fill="#2E8F8A" />
          <path d="M0 120c60-18 110 6 170-8s120 8 190-6 130 10 200-4 160 8 240-6" fill="none" stroke="#9AE0C8" strokeWidth="4" strokeLinecap="round" opacity=".6" />
          {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${20 + i * 44} ${130 + (i % 3) * 6}v${30 + (i % 4) * 10}`} stroke="#1B6F70" strokeWidth="3" strokeLinecap="round" />)}
          <path d="M0 170h800v50H0z" fill="#12274A" />
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-[34%] flex items-end justify-center gap-5">
        <Flower size={26} /><Meeple color="#E8708A" size={40} /><Campfire size={64} /><Meeple color="#6C8CF0" size={44} /><Meeple color="#F2C14E" size={34} /><Flower size={24} color="#F6E9D2" />
      </div>
    </div>
  );
}

export function Bubble({ size = 26, color = "#6C8CF0" }: { size?: number; color?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden><g className="rough"><path d="M4 5.500C4 4.600 4.700 4 5.500 4h13c.8 0 1.500.6 1.500 1.500v9c0 .9-.7 1.500-1.500 1.500H11l-4.500 4v-4H5.500C4.700 16 4 15.400 4 14.500z" fill={color} stroke={INK} strokeWidth="1.300" strokeLinejoin="round" /><circle cx="8.500" cy="10" r="1" fill={INK} /><circle cx="12" cy="10" r="1" fill={INK} /><circle cx="15.500" cy="10" r="1" fill={INK} /></g></svg>;
}
export function Magnifier({ size = 20 }: { size?: number }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden><g className="rough"><circle cx="10" cy="10" r="6" fill="none" stroke="currentColor" strokeWidth="2.200" /><path d="M15 15l5.500 5.500" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" /></g></svg>;
}
