import { Diya, Lotus, Marigold } from "@/components/Decor/Flora";
import { MandalaShape } from "@/components/Decor/Mandala";
import { Strand, d } from "../helpers";

const petals: Array<[number, number, number]> = [
  [96, 330, 20],
  [140, 346, -30],
  [226, 348, 30],
  [262, 328, -20],
  [180, 292, 10],
  [120, 308, 50],
  [244, 306, -55],
];

/** EVENT 02 — Chandan: sandalwood thali, golden light, gradually appearing patterns. */
export default function ChandanScene() {
  return (
    <>
      <defs>
        <linearGradient id="chBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF3E2" />
          <stop offset="1" stopColor="#E6CDA0" />
        </linearGradient>
        <linearGradient id="chBrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3D58A" />
          <stop offset="0.6" stopColor="#C99A45" />
          <stop offset="1" stopColor="#8F6027" />
        </linearGradient>
      </defs>
      <rect width="360" height="440" fill="url(#chBg)" />
      {/* jaali lattice fades in gradually */}
      <rect width="360" height="440" fill="url(#jaaliPattern)" className="anim-fade" style={d(0.4, 2.4)} />

      {/* golden light */}
      <g className="anim-glow">
        <circle cx="180" cy="190" r="190" fill="url(#warmGlow)" />
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d="M180,190 L168,-20 L192,-20Z" fill="#FFE9A8" opacity="0.28" transform={`rotate(${-80 + i * 20} 180 190)`} />
        ))}
      </g>

      <g opacity="0.55">
        <g transform="translate(180 190) scale(1.45)">
          <MandalaShape color="#B8893F" draw drawStep={0.5} strokeWidth={0.7} />
        </g>
      </g>

      {/* hanging strands */}
      <Strand x={46} y={0} len={118} n={6} delay={0} />
      <Strand x={92} y={0} len={84} n={4} delay={1.1} />
      <Strand x={268} y={0} len={84} n={4} delay={0.6} />
      <Strand x={314} y={0} len={118} n={6} delay={1.7} />

      {/* the decorated thali */}
      <g className="anim-rise-in" style={d(0.8)}>
        <ellipse cx="180" cy="352" rx="150" ry="14" fill="rgba(80,50,10,0.28)" />
        <ellipse cx="180" cy="334" rx="140" ry="52" fill="#8F6027" />
        <ellipse cx="180" cy="326" rx="140" ry="52" fill="url(#chBrass)" stroke="#7A5018" strokeWidth="1.4" />
        <ellipse cx="180" cy="330" rx="118" ry="40" fill="#E8C677" stroke="#B8893F" strokeWidth="1" />
        <ellipse cx="180" cy="330" rx="104" ry="34" fill="none" stroke="#A8782E" strokeWidth="1" strokeDasharray="3 4" />
        {/* sandalwood paste bowl */}
        <ellipse cx="180" cy="326" rx="40" ry="13" fill="#B8893F" stroke="#7A5018" />
        <path d="M148,324 Q180,276 212,324Z" fill="#EAD2A0" stroke="#B8893F" strokeWidth="1.2" />
        <path d="M168,308 q12,-8 24,0 M164,316 q16,-8 32,0" stroke="#C9A862" strokeWidth="1.4" fill="none" />
        {/* kumkum + haldi bowls */}
        <ellipse cx="110" cy="340" rx="22" ry="8" fill="#B8893F" />
        <ellipse cx="110" cy="337" rx="17" ry="6" fill="#C52B45" />
        <ellipse cx="250" cy="340" rx="22" ry="8" fill="#B8893F" />
        <ellipse cx="250" cy="337" rx="17" ry="6" fill="#F2B100" />
        {/* sandalwood sticks */}
        <g stroke="#9B6A2C" strokeWidth="5" strokeLinecap="round">
          <line x1="130" y1="312" x2="168" y2="334" />
          <line x1="134" y1="318" x2="170" y2="338" stroke="#B8893F" />
        </g>
        {/* betel leaves + petals */}
        <path d="M218,334 q18,-18 36,-2 q-10,16 -36,2z" fill="#4F8A3E" stroke="#2F5A22" />
        {petals.map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx="9" ry="4.5" fill={i % 2 ? "#F4B6C6" : "#F9D4DC"} transform={`rotate(${r} ${x} ${y})`} stroke="#E08AA3" strokeWidth="0.5" />
        ))}
        <Marigold x={72} y={326} r={11} />
        <Marigold x={288} y={326} r={11} c="#FFC24A" c2="#F59A1C" />
        <Marigold x={150} y={356} r={10} />
        <Marigold x={210} y={358} r={10} c="#FFC24A" c2="#F59A1C" />
        <Diya x={180} y={366} s={0.85} />
      </g>

      <Lotus x={44} y={410} s={0.6} />
      <Lotus x={316} y={410} s={0.6} c1="#F9C7D3" />
    </>
  );
}
