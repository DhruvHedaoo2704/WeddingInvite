import type { DividerKind } from "@/data/events";

interface DividerProps {
  kind?: DividerKind | "plain";
  color?: string;
  className?: string;
}

const centers: Record<DividerKind | "plain", (c: string) => React.ReactNode> = {
  plain: (c) => <circle cx="130" cy="14" r="3" fill={c} />,
  vine: (c) => (
    <g stroke={c} fill="none" strokeWidth="1.3" strokeLinecap="round">
      <path d="M60,14 C80,2 100,26 120,14 S160,2 180,14 S200,26 200,14" />
      {[72, 100, 130, 160, 188].map((x, i) => (
        <path key={x} d={`M${x},${i % 2 ? 9 : 19} q${i % 2 ? -4 : 4},${i % 2 ? -8 : 8} ${i % 2 ? 8 : -8},${i % 2 ? -4 : 4}`} fill={c} />
      ))}
    </g>
  ),
  jaali: (c) => (
    <g stroke={c} fill="none" strokeWidth="1.2">
      {[-48, -24, 0, 24, 48].map((dx) => (
        <path key={dx} d={`M${130 + dx},4 L${130 + dx + 9},14 L${130 + dx},24 L${130 + dx - 9},14Z`} fill={dx === 0 ? c : "none"} />
      ))}
    </g>
  ),
  garland: (c) => (
    <g>
      <path d="M50,8 Q130,34 210,8" stroke={c} strokeWidth="1.2" fill="none" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
        const x = 62 + i * 17;
        const y = 8 + Math.sin(((x - 50) / 160) * Math.PI) * 14;
        return <circle key={i} cx={x} cy={y + 3} r="4.6" fill={i % 2 ? "#F59A1C" : "#FFC24A"} stroke="#B3541A" strokeWidth="0.5" />;
      })}
    </g>
  ),
  diamonds: (c) => (
    <g fill={c}>
      <path d="M130,3 L140,14 L130,25 L120,14Z" />
      {[-36, -22, 22, 36].map((dx) => (
        <path key={dx} d={`M${130 + dx},9 L${130 + dx + 5},14 L${130 + dx},19 L${130 + dx - 5},14Z`} />
      ))}
      {[-54, -48, 48, 54].map((dx) => (
        <circle key={dx} cx={130 + dx} cy="14" r="1.6" />
      ))}
    </g>
  ),
  sun: (c) => (
    <g stroke={c} strokeWidth="1.4" strokeLinecap="round">
      <circle cx="130" cy="14" r="5" fill={c} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={130 + Math.cos(a) * 9} y1={14 + Math.sin(a) * 9} x2={130 + Math.cos(a) * 14} y2={14 + Math.sin(a) * 14} />;
      })}
    </g>
  ),
  mandala: (c) => (
    <g stroke={c} fill="none" strokeWidth="1">
      <circle cx="130" cy="14" r="12" />
      <circle cx="130" cy="14" r="4" fill={c} />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d="M0,-4 C-4,-8 -4,-12 0,-13 C4,-12 4,-8 0,-4Z" transform={`translate(130 14) rotate(${i * 45})`} />
      ))}
    </g>
  ),
  lotus: (c) => (
    <g stroke={c} fill="none" strokeWidth="1.2">
      {[-50, -25, 0, 25, 50].map((a) => (
        <path key={a} d="M0,0 C-5,-5 -5,-14 0,-20 C5,-14 5,-5 0,0Z" transform={`translate(130 24) rotate(${a})`} fill={a === 0 ? c : "none"} />
      ))}
    </g>
  ),
  rose: (c) => (
    <g stroke={c} fill="none" strokeWidth="1.1">
      {[-34, 0, 34].map((dx) => (
        <g key={dx} transform={`translate(${130 + dx} 14)`}>
          <circle r={dx === 0 ? 8 : 6} />
          <path d={dx === 0 ? "M0,-2 C4,-5 4,3 0,3 C-3,3 -3,-3 0,-3" : "M0,-1 C3,-3 3,2 0,2"} />
        </g>
      ))}
      {[-17, 17].map((dx) => (
        <path key={dx} d={`M${130 + dx - 4},18 q4,-10 8,0`} />
      ))}
    </g>
  ),
  sparkle: (c) => (
    <g fill={c}>
      {[
        [130, 14, 9],
        [100, 14, 5],
        [160, 14, 5],
        [78, 14, 3],
        [182, 14, 3],
      ].map(([x, y, r]) => (
        <path key={x} d={`M${x},${y - r} Q${x},${y} ${x + r},${y} Q${x},${y} ${x},${y + r} Q${x},${y} ${x - r},${y} Q${x},${y} ${x},${y - r}Z`} />
      ))}
    </g>
  ),
};

/** Gold ornamental divider with a per-ceremony centrepiece. */
export function Divider({ kind = "plain", color = "#C6A15B", className }: DividerProps) {
  return (
    <svg viewBox="0 0 260 28" className={className ?? "mx-auto h-7 w-64"} aria-hidden="true" role="presentation">
      <g stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.9">
        <line x1="6" y1="14" x2={kind === "garland" ? 48 : 100} y2="14" />
        <line x1={kind === "garland" ? 212 : 160} y1="14" x2="254" y2="14" />
        <circle cx="4" cy="14" r="1.6" fill={color} stroke="none" />
        <circle cx="256" cy="14" r="1.6" fill={color} stroke="none" />
      </g>
      {centers[kind](color)}
    </svg>
  );
}
