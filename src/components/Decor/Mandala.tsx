import type { CSSProperties } from "react";

interface ShapeProps {
  color?: string;
  strokeWidth?: number;
  /** progressively draw the mandala (SVG stroke drawing) */
  draw?: boolean;
  /** seconds between each ring starting to draw */
  drawStep?: number;
  /** seconds before the first ring starts */
  drawDelay?: number;
  /** slow continuous rotation */
  spin?: boolean;
}

interface MandalaProps extends ShapeProps {
  className?: string;
  style?: CSSProperties;
}

const rings: Array<{ d: string; n: number; offset: number }> = [
  { d: "M0,-94 C-9,-82 -9,-68 0,-58 C9,-68 9,-82 0,-94Z", n: 24, offset: 0 },
  { d: "M0,-72 C-17,-54 -17,-32 0,-20 C17,-32 17,-54 0,-72Z", n: 12, offset: 15 },
  { d: "M0,-50 C-11,-40 -11,-28 0,-18 C11,-28 11,-40 0,-50Z", n: 16, offset: 0 },
  { d: "M0,-30 C-7,-22 -7,-14 0,-8 C7,-14 7,-22 0,-30Z", n: 8, offset: 22.5 },
];

/** The mandala artwork as a <g> centred on (0,0), radius ≈ 98 — drop it into any SVG. */
export function MandalaShape({ color = "currentColor", strokeWidth = 1, draw = false, drawStep = 0.45, drawDelay = 0, spin = false }: ShapeProps) {
  const cls = draw ? "anim-draw" : undefined;
  const delay = (i: number) =>
    draw ? ({ ["--delay" as string]: `${drawDelay + i * drawStep}s`, ["--dur" as string]: "2.2s" } as CSSProperties) : undefined;
  return (
    <g fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={spin ? "anim-spin" : undefined}>
      <circle r="98" pathLength={1} className={cls} style={delay(0)} />
      <circle r="95" strokeDasharray={draw ? undefined : "1 4"} opacity={draw ? 0.6 : 1} pathLength={1} className={cls} style={delay(0.5)} />
      {rings.map((ring, ri) =>
        Array.from({ length: ring.n }).map((_, i) => (
          <path
            key={`${ri}-${i}`}
            d={ring.d}
            transform={`rotate(${ring.offset + i * (360 / ring.n)})`}
            pathLength={1}
            className={cls}
            style={delay(ri + 1 + i * 0.02)}
          />
        ))
      )}
      <circle r="16" pathLength={1} className={cls} style={delay(5)} />
      <circle r="8" pathLength={1} className={cls} style={delay(5.3)} />
      <circle r="3" fill={color} />
    </g>
  );
}

/** Standalone SVG mandala. Uses currentColor by default. */
export function Mandala({ className, style, ...shape }: MandalaProps) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} style={style} aria-hidden="true" fill="none">
      <MandalaShape {...shape} />
    </svg>
  );
}
