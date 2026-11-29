import type { DividerKind } from "@/data/events";

/**
 * Scalloped, ornamented edge that melts one ceremony's colours into the next
 * (vines, marigolds, roses or gold diamonds depending on the ceremony theme).
 */
export function TransitionEdge({ color, kind = "diamonds", accent = "#C6A15B" }: { color: string; kind?: DividerKind; accent?: string }) {
  const step = 45;
  let d = "M0,56 L0,32";
  for (let x = 0; x < 360; x += step) d += ` Q${x + step / 2},4 ${x + step},32`;
  d += " L360,56Z";

  const crest = Array.from({ length: 8 }).map((_, i) => ({ x: i * step + step / 2, y: 16 }));
  const joints = Array.from({ length: 9 }).map((_, i) => ({ x: i * step, y: 32 }));

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-14" aria-hidden="true">
      <svg viewBox="0 0 360 56" preserveAspectRatio="none" className="h-full w-full">
        <path d={d} fill={color} />
        <path d={d.replace("L360,56Z", "")} fill="none" stroke={accent} strokeWidth="1.4" opacity="0.8" />
        {joints.map((p, i) =>
          kind === "vine" ? (
            <ellipse key={i} cx={p.x} cy={p.y - 2} rx="6" ry="2.6" transform={`rotate(${i % 2 ? 40 : -40} ${p.x} ${p.y})`} fill="#5E8C3A" />
          ) : kind === "garland" || kind === "sun" ? (
            <circle key={i} cx={p.x} cy={p.y} r="3.6" fill={i % 2 ? "#F59A1C" : "#FFC24A"} stroke="#B3541A" strokeWidth="0.5" />
          ) : kind === "rose" ? (
            <circle key={i} cx={p.x} cy={p.y} r="3.6" fill={i % 2 ? "#E58F9A" : "#D56D85"} />
          ) : (
            <path key={i} d={`M${p.x},${p.y - 4} L${p.x + 3.6},${p.y} L${p.x},${p.y + 4} L${p.x - 3.6},${p.y}Z`} fill={accent} />
          )
        )}
        {crest.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="1.6" fill={accent} opacity="0.9" />
        ))}
      </svg>
    </div>
  );
}
