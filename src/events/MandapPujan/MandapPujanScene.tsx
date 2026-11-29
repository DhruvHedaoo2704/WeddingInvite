import { Diya, Kalash } from "@/components/Decor/Flora";
import { MandalaShape } from "@/components/Decor/Mandala";
import { Strand, Swag, d } from "../helpers";

/** EVENT 03 — Mandap Pujan: mandap reveal, golden mandala drawing, kalash, diyas, swinging garlands. */
export default function MandapPujanScene() {
  return (
    <>
      <defs>
        <linearGradient id="mpBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FCE6B4" />
          <stop offset="0.6" stopColor="#F2B35E" />
          <stop offset="1" stopColor="#E08A33" />
        </linearGradient>
        <linearGradient id="mpDome" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D8601B" />
          <stop offset="1" stopColor="#9B2F12" />
        </linearGradient>
      </defs>
      <rect width="360" height="440" fill="url(#mpBg)" />
      <circle cx="180" cy="200" r="190" fill="url(#warmGlow)" className="anim-glow" />

      {/* golden mandala drawn on the floor (flattened) */}
      <g transform="translate(180 416) scale(1.5 0.34)" opacity="0.95">
        <MandalaShape color="#8F5A14" strokeWidth={1.4} draw drawStep={0.5} drawDelay={0.6} />
      </g>

      {/* mandap structure — reveals upward */}
      <g className="anim-rise-in" style={d(0.2)}>
        {/* platform */}
        <rect x="52" y="378" width="256" height="22" rx="3" fill="#C6A15B" stroke="#8F6F2F" />
        <rect x="52" y="378" width="256" height="6" fill="#F3DFA6" opacity="0.8" />
        {/* pillars */}
        {[78, 262].map((x) => (
          <g key={x}>
            <rect x={x} y="170" width="20" height="210" fill="#E1AA43" stroke="#8F6F2F" />
            {[200, 250, 300, 345].map((y) => (
              <rect key={y} x={x - 3} y={y} width="26" height="8" rx="2" fill="#B8893F" stroke="#8F6F2F" strokeWidth="0.6" />
            ))}
            <rect x={x - 5} y="164" width="30" height="12" rx="3" fill="#C6A15B" stroke="#8F6F2F" />
            <path d={`M${x + 4},176 L${x + 4},376`} stroke="#fff" strokeWidth="2" opacity="0.35" />
          </g>
        ))}
        {/* canopy dome */}
        <path d="M54,170 L306,170 L296,150 C282,110 236,86 180,82 C124,86 78,110 64,150Z" fill="url(#mpDome)" stroke="#8F6F2F" strokeWidth="1.6" />
        <path d="M180,82 C150,100 134,130 130,170 M180,82 C210,100 226,130 230,170 M180,82 L180,170" stroke="#F3C766" strokeWidth="1.4" fill="none" opacity="0.8" />
        <path d="M64,150 Q180,126 296,150" stroke="#F3C766" strokeWidth="3" fill="none" />
        <rect x="50" y="168" width="260" height="10" rx="2" fill="#C6A15B" stroke="#8F6F2F" />
        <line x1="180" y1="82" x2="180" y2="56" stroke="#C6A15B" strokeWidth="3" />
        <circle cx="180" cy="52" r="7" fill="#F3C766" stroke="#8F6F2F" />
        {Array.from({ length: 25 }).map((_, i) => (
          <circle key={i} cx={58 + i * 10.5} cy="184" r="3.2" fill="#F3C766" stroke="#8F6F2F" strokeWidth="0.5" />
        ))}
        <Swag x1={92} x2={268} y={182} sag={26} n={8} r={8} />
      </g>

      {/* swinging garlands */}
      <Strand x={120} y={190} len={64} n={5} r={7} delay={0.4} />
      <Strand x={180} y={192} len={78} n={6} r={7} delay={1.2} />
      <Strand x={240} y={190} len={64} n={5} r={7} delay={0.9} />

      {/* kalash + diyas */}
      <g className="anim-pop" style={d(1.1)}>
        <Kalash x={180} y={382} s={1.18} />
      </g>
      <Diya x={114} y={394} s={1.05} />
      <Diya x={246} y={394} s={1.05} />
      <Diya x={72} y={396} s={0.8} />
      <Diya x={288} y={396} s={0.8} />
    </>
  );
}
