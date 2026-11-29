import type { CSSProperties } from "react";

/** Small reusable SVG illustration pieces. Each is a <g> positioned by x / y / scale. */
interface Base {
  x?: number;
  y?: number;
  s?: number;
  rot?: number;
  style?: CSSProperties;
  className?: string;
}

const t = ({ x = 0, y = 0, s = 1, rot = 0 }: Base) => `translate(${x} ${y}) rotate(${rot}) scale(${s})`;

export function Lotus({ c1 = "#F4B6C6", c2 = "#FBD9E2", stroke = "#C6718A", ...b }: Base & { c1?: string; c2?: string; stroke?: string }) {
  const petal = "M0,0 C-15,-14 -15,-42 0,-60 C15,-42 15,-14 0,0Z";
  return (
    <g transform={t(b)}><g style={b.style} className={b.className}>
      {[-78, -52, 52, 78].map((a) => (
        <path key={a} d={petal} transform={`rotate(${a})`} fill={c1} stroke={stroke} strokeWidth="1" opacity="0.95" />
      ))}
      {[-26, 26].map((a) => (
        <path key={a} d={petal} transform={`rotate(${a}) scale(1.04)`} fill={c2} stroke={stroke} strokeWidth="1" />
      ))}
      <path d={petal} transform="scale(1.08)" fill={c2} stroke={stroke} strokeWidth="1" />
      <path d="M0,-6 L0,-44" stroke={stroke} strokeWidth="0.8" opacity="0.5" />
      <ellipse cx="0" cy="-6" rx="9" ry="4" fill="#F5D774" />
    </g></g>
  );
}

export function Marigold({ c = "#F59A1C", c2 = "#FFC24A", r = 12, ...b }: Base & { c?: string; c2?: string; r?: number }) {
  return (
    <g transform={t(b)}><g style={b.style} className={b.className}>
      {Array.from({ length: 14 }).map((_, i) => (
        <ellipse key={i} cx="0" cy={-r * 0.6} rx={r * 0.34} ry={r * 0.62} transform={`rotate(${i * (360 / 14)})`} fill={c} stroke="#B3541A" strokeWidth="0.3" strokeOpacity="0.5" />
      ))}
      {Array.from({ length: 9 }).map((_, i) => (
        <ellipse key={i} cx="0" cy={-r * 0.34} rx={r * 0.26} ry={r * 0.38} transform={`rotate(${i * 40 + 12})`} fill={c2} />
      ))}
      <circle r={r * 0.2} fill="#D9700F" />
    </g></g>
  );
}

export function Rose({ c = "#D8344F", r = 12, ...b }: Base & { c?: string; r?: number }) {
  return (
    <g transform={t(b)}><g style={b.style} className={b.className}>
      <circle r={r} fill={c} stroke="rgba(0,0,0,0.25)" strokeWidth="0.6" />
      <circle r={r * 0.72} fill="rgba(255,255,255,0.14)" stroke="rgba(0,0,0,0.2)" strokeWidth="0.6" />
      <path
        d={`M0,${-r * 0.1} C${r * 0.5},${-r * 0.5} ${r * 0.5},${r * 0.3} 0,${r * 0.3} C${-r * 0.35},${r * 0.3} ${-r * 0.35},${-r * 0.2} 0,${-r * 0.2}`}
        fill="none"
        stroke="rgba(0,0,0,0.35)"
        strokeWidth="0.9"
      />
      <path d={`M${-r * 0.6},${-r * 0.5} C${-r * 0.2},${-r * 0.9} ${r * 0.5},${-r * 0.8} ${r * 0.7},${-r * 0.3}`} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
    </g></g>
  );
}

export function Leaf({ c = "#5E8C3A", ...b }: Base & { c?: string }) {
  return (
    <g transform={t(b)}><g style={b.style} className={b.className}>
      <path d="M0,0 C11,-14 11,-34 0,-50 C-11,-34 -11,-14 0,0Z" fill={c} stroke="rgba(0,0,0,0.2)" strokeWidth="0.6" />
      <path d="M0,-2 L0,-44" stroke="rgba(255,255,255,0.45)" strokeWidth="0.9" />
    </g></g>
  );
}

/** Brass diya with a flickering flame. */
export function Diya({ flame = true, glow = true, ...b }: Base & { flame?: boolean; glow?: boolean }) {
  return (
    <g transform={t(b)}><g style={b.style} className={b.className}>
      {glow && <circle cx="0" cy="-16" r="34" fill="url(#warmGlow)" className="anim-glow" />}
      <path d="M-18,-4 Q0,18 18,-4 Q9,-1 0,-1 Q-9,-1 -18,-4Z" fill="#C9822E" stroke="#7A4B14" strokeWidth="1" />
      <path d="M-18,-4 Q0,2 18,-4" stroke="#F0C060" strokeWidth="1.2" fill="none" />
      {flame && (
        <g className="anim-flicker">
          <path d="M0,-6 C-8,-16 -4,-26 0,-36 C4,-26 8,-16 0,-6Z" fill="url(#flameGrad)" />
          <path d="M0,-8 C-3,-14 -1,-20 0,-26 C1,-20 3,-14 0,-8Z" fill="#FFF6C8" />
        </g>
      )}
    </g></g>
  );
}

/** Decorated kalash with mango leaves and coconut. */
export function Kalash({ ...b }: Base) {
  return (
    <g transform={t(b)}><g style={b.style} className={b.className}>
      {[-50, -25, 0, 25, 50].map((a) => (
        <path key={a} d="M0,-52 C12,-70 12,-92 0,-108 C-12,-92 -12,-70 0,-52Z" transform={`rotate(${a} 0 -52)`} fill="#5E8C3A" stroke="#2F5A22" strokeWidth="0.8" />
      ))}
      <ellipse cx="0" cy="-60" rx="17" ry="20" fill="#9B6A2C" stroke="#5E3E14" strokeWidth="1" />
      <path d="M-8,-70 q8,-6 16,0 M-10,-62 q10,-6 20,0" stroke="#C99A52" strokeWidth="1" fill="none" />
      <path d="M-20,-40 C-26,-50 -22,-56 -12,-52 L12,-52 C22,-56 26,-50 20,-40 C30,-16 24,2 12,6 L-12,6 C-24,2 -30,-16 -20,-40Z" fill="#E1AA43" stroke="#8F6027" strokeWidth="1.2" />
      <path d="M-24,-26 Q0,-18 24,-26 M-22,-12 Q0,-4 22,-12" stroke="#B3541A" strokeWidth="2" fill="none" />
      <circle cx="0" cy="-20" r="5" fill="#C52B45" />
      <path d="M-14,-44 Q0,-38 14,-44" stroke="#F8E3A8" strokeWidth="1.4" fill="none" />
      <path d="M-10,-30 q-2,12 0,22" stroke="#fff" strokeOpacity="0.45" strokeWidth="2" fill="none" />
    </g></g>
  );
}

/** Sprig of leaves along a stem, used to frame scenes. */
export function Sprig({ c = "#5E8C3A", n = 5, len = 120, ...b }: Base & { c?: string; n?: number; len?: number }) {
  return (
    <g transform={t(b)}><g style={b.style} className={b.className}>
      <path d={`M0,0 C6,${-len * 0.35} -6,${-len * 0.7} 0,${-len}`} stroke={c} strokeWidth="2" fill="none" strokeLinecap="round" />
      {Array.from({ length: n }).map((_, i) => {
        const y = -((i + 0.7) * len) / (n + 0.4);
        const side = i % 2 ? 1 : -1;
        return <Leaf key={i} x={0} y={y} rot={side * 62} s={0.55 + (i % 3) * 0.1} c={c} />;
      })}
      <Leaf x={0} y={-len} s={0.6} c={c} />
    </g></g>
  );
}
