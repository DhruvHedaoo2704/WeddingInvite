import type { CSSProperties } from "react";
import { Marigold, Rose } from "@/components/Decor/Flora";

/** CSS-variable helper for staggered SVG animations */
export const d = (delay: number, dur?: number): CSSProperties =>
  ({ ["--delay" as string]: `${delay}s`, ...(dur ? { ["--dur" as string]: `${dur}s` } : {}) }) as CSSProperties;

export const VIEW = "0 0 360 440";

interface SwagProps {
  x1: number;
  x2: number;
  y: number;
  sag: number;
  n?: number;
  r?: number;
  kind?: "marigold" | "rose";
  colors?: [string, string];
  string?: string;
}

/** A draped flower garland between two points. */
export function Swag({ x1, x2, y, sag, n = 9, r = 8, kind = "marigold", colors, string = "#8A5A12" }: SwagProps) {
  const cy = y + 2 * sag;
  const c = colors ?? (kind === "marigold" ? ["#F59A1C", "#FFC24A"] : ["#D8344F", "#F06B7E"]);
  return (
    <g>
      <path d={`M${x1},${y} Q${(x1 + x2) / 2},${cy} ${x2},${y}`} stroke={string} strokeWidth="1.6" fill="none" />
      {Array.from({ length: n }).map((_, i) => {
        const t = i / (n - 1);
        const x = x1 + (x2 - x1) * t;
        const yy = y + 4 * sag * t * (1 - t) + r * 0.6;
        return kind === "marigold" ? (
          <Marigold key={i} x={x} y={yy} r={r} c={c[i % 2]} c2={c[(i + 1) % 2]} />
        ) : (
          <Rose key={i} x={x} y={yy} r={r * 0.85} c={c[i % 2]} />
        );
      })}
    </g>
  );
}

/** A hanging flower strand that gently swings. */
export function Strand({ x, y, len, n = 6, r = 7, kind = "marigold", delay = 0 }: { x: number; y: number; len: number; n?: number; r?: number; kind?: "marigold" | "rose"; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="anim-swing" style={{ animationDelay: `${-delay}s` }}>
        <line x1="0" y1="0" x2="0" y2={len} stroke="#8A5A12" strokeWidth="1.4" />
        {Array.from({ length: n }).map((_, i) => {
          const yy = r + (i * (len - r)) / (n - 1 || 1);
          return kind === "marigold" ? (
            <Marigold key={i} x={0} y={yy} r={r} c={i % 2 ? "#FFB63D" : "#F59A1C"} />
          ) : (
            <Rose key={i} x={0} y={yy} r={r * 0.85} c={i % 2 ? "#F06B7E" : "#D8344F"} />
          );
        })}
      </g>
    </g>
  );
}

interface CurtainProps {
  side: "l" | "r";
  color: string;
  shade: string;
  trim: string;
  delay?: number;
  from?: number;
}

/** A theatre curtain panel that slides open (CSS animation) to reveal the scene. */
export function Curtain({ side, color, shade, trim, delay = 0.5, from = 0 }: CurtainProps) {
  const left = side === "l";
  const x = left ? from : 170 - from * 0;
  const w = 190;
  return (
    <g className={left ? "anim-curtain-l" : "anim-curtain-r"} style={d(delay)}>
      <rect x={x} y="0" width={w} height="440" fill={color} />
      {Array.from({ length: 8 }).map((_, i) => (
        <rect key={i} x={x + i * (w / 8)} y="0" width={w / 16} height="440" fill={shade} opacity={i % 2 ? 0.28 : 0.12} />
      ))}
      <rect x={x} y="408" width={w} height="32" fill={trim} opacity="0.95" />
      {Array.from({ length: 19 }).map((_, i) => (
        <circle key={i} cx={x + 5 + i * 10} cy="440" r="5" fill={trim} stroke="rgba(0,0,0,0.25)" strokeWidth="0.5" />
      ))}
      <path d={`M${left ? x + w : x},230 q${left ? -34 : 34},24 ${left ? -w : w},-2`} stroke={trim} strokeWidth="5" fill="none" opacity="0.9" />
    </g>
  );
}

/** Warm string-light bulbs that twinkle. */
export function StringLights({ y = 30, sag = 22, n = 14, color = "#FFE08A" }: { y?: number; sag?: number; n?: number; color?: string }) {
  return (
    <g>
      <path d={`M0,${y} Q180,${y + sag * 2} 360,${y}`} stroke="#6b4a2a" strokeWidth="1" fill="none" opacity="0.7" />
      {Array.from({ length: n }).map((_, i) => {
        const t = (i + 0.5) / n;
        const x = 360 * t;
        const yy = y + 4 * sag * t * (1 - t) + 4;
        return (
          <g key={i}>
            <circle cx={x} cy={yy + 3} r="9" fill="url(#warmGlow)" className="anim-twinkle" style={{ animationDelay: `${-(i % 5) * 0.5}s` }} />
            <circle cx={x} cy={yy + 3} r="2.8" fill={color} />
          </g>
        );
      })}
    </g>
  );
}
