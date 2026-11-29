import type { CSSProperties } from "react";

interface GaneshSealProps {
  size?: number;
  /** render only one half (used for the "seal breaks" animation) */
  half?: "left" | "right";
  className?: string;
  style?: CSSProperties;
}

/** Golden wax seal embossed with a stylised Ganesha. */
export function GaneshSeal({ size = 68, half, className, style }: GaneshSealProps) {
  const clip = half === "left" ? "inset(0 50% 0 0)" : half === "right" ? "inset(0 0 0 50%)" : undefined;
  return (
    <svg
      viewBox="-34 -34 68 68"
      width={size}
      height={size}
      className={className}
      style={{ clipPath: clip, ...style }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="waxGold" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#FBEAB5" />
          <stop offset="0.5" stopColor="#D2AB5E" />
          <stop offset="1" stopColor="#8A6522" />
        </radialGradient>
      </defs>
      <path
        d="M0,-31 C11,-32 21,-27 27,-18 C33,-8 32,6 26,17 C20,27 8,32 -4,31 C-17,30 -27,23 -30,11 C-33,-2 -30,-15 -22,-23 C-15,-29 -7,-31 0,-31Z"
        fill="url(#waxGold)"
        stroke="#7A5518"
        strokeWidth="0.8"
      />
      <circle r="24" fill="none" stroke="#FBEAB5" strokeOpacity="0.7" strokeWidth="0.8" />
      <circle r="22" fill="none" stroke="#7A5518" strokeOpacity="0.5" strokeWidth="0.6" strokeDasharray="1 2.2" />
      {/* emblem — highlight pass then shadow pass for an embossed look */}
      {[
        { dx: -0.7, dy: -0.7, fill: "#FBEAB5", stroke: "none", op: 0.7 },
        { dx: 0, dy: 0, fill: "#6E4C14", stroke: "#4E340C", op: 1 },
      ].map((p, i) => (
        <g key={i} transform={`translate(${p.dx} ${p.dy})`} fill={p.fill} stroke={p.stroke} strokeWidth="0.5" opacity={p.op}>
          <path d="M-7,-6 C-20,-14 -22,3 -11,9 C-8,5 -7,-1 -7,-6Z" />
          <path d="M7,-6 C20,-14 22,3 11,9 C8,5 7,-1 7,-6Z" />
          <path d="M-10,12 Q0,23 10,12 Q9,24 0,25 Q-9,24 -10,12Z" />
          <ellipse cx="0" cy="-3" rx="9" ry="10" />
          <path d="M-7.5,-11 L-5.5,-20 L-2.5,-15.5 L0,-22 L2.5,-15.5 L5.5,-20 L7.5,-11Z" />
          <path d="M0,1 C-3,8 -4,14 2,17 C7,19 10,14 6,11" fill="none" stroke={p.fill} strokeWidth="4.2" strokeLinecap="round" />
        </g>
      ))}
      <g fill="#FBEAB5">
        <circle cx="-3.6" cy="-5" r="1" />
        <circle cx="3.6" cy="-5" r="1" />
        <path d="M0,-13 L0,-8" stroke="#FBEAB5" strokeWidth="1" />
        <path d="M-5.5,3 L-8.5,9 L-4,6Z" />
      </g>
    </svg>
  );
}
