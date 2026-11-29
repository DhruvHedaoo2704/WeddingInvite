import { HAIR, LINE } from "./palette";

/**
 * Lightweight supporting characters (parents, elders, relatives) in the same storybook style.
 * The couple themselves always use the detailed <Groom /> and <Bride /> figures.
 */
export interface PersonProps {
  kind: "woman" | "man";
  x?: number;
  y?: number;
  scale?: number;
  cloth: string;
  trim?: string;
  cloth2?: string;
  hair?: string;
  skin?: string;
  head?: "bun" | "short" | "veil" | "turban" | "grey";
  seated?: boolean;
  /** mirror horizontally */
  flip?: boolean;
  /** holds a small offering thali (for welcome scenes) */
  thali?: boolean;
}

const stroke = { stroke: LINE, strokeWidth: 0.9, strokeOpacity: 0.5, strokeLinejoin: "round" as const };

function Body({ p }: { p: PersonProps }) {
  const skin = p.skin ?? "#C89468";
  const trim = p.trim ?? "#E3C27A";
  const hair = p.head === "grey" ? "#D9D4CC" : (p.hair ?? HAIR);
  return (
    <g>
      {p.kind === "woman" ? (
        <g>
          <path d="M-21,-112 Q0,-122 21,-112 L27,-40 L36,0 L-36,0 L-27,-40Z" fill={p.cloth} {...stroke} />
          <path d="M-8,-115 L22,-110 L32,-14 L16,-20Z" fill={p.cloth2 ?? p.cloth} opacity="0.7" />
          <path d="M-36,-6 L36,-6" stroke={trim} strokeWidth="4" />
          <path d="M-21,-112 Q0,-104 21,-112" stroke={trim} strokeWidth="2.4" fill="none" />
        </g>
      ) : (
        <g>
          <path d="M-14,-52 L-16,0 L-3,0 L0,-40 L3,0 L16,0 L14,-52Z" fill={p.cloth2 ?? "#F5ECDA"} {...stroke} />
          <path d="M-25,-112 Q0,-122 25,-112 L28,-50 Q0,-40 -28,-50Z" fill={p.cloth} {...stroke} />
          <path d="M0,-118 L0,-46" stroke={trim} strokeWidth="2" />
          <circle cx="0" cy="-98" r="1.8" fill={trim} />
          <circle cx="0" cy="-84" r="1.8" fill={trim} />
          <circle cx="0" cy="-70" r="1.8" fill={trim} />
        </g>
      )}
      {/* arms */}
      <path d="M-22,-110 Q-31,-84 -22,-60" stroke={p.cloth} strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M22,-110 Q31,-84 22,-60" stroke={p.cloth} strokeWidth="9" fill="none" strokeLinecap="round" />
      <circle cx="-21" cy="-56" r="4.4" fill={skin} />
      <circle cx="21" cy="-56" r="4.4" fill={skin} />
      {p.thali && (
        <g>
          <ellipse cx="0" cy="-58" rx="24" ry="6" fill="#E8C877" stroke="#8F6F2F" strokeWidth="0.8" />
          <circle cx="-8" cy="-64" r="3.4" fill="#E86A73" />
          <circle cx="2" cy="-66" r="3.4" fill="#F59A1C" />
          <path d="M10,-62 q2,-8 4,0z" fill="#FFD36E" />
          <circle cx="12" cy="-70" r="2" fill="#FFB63D" className="anim-flicker" />
        </g>
      )}
      {/* neck + head */}
      <rect x="-5" y="-126" width="10" height="14" fill={skin} />
      {p.head === "bun" && <circle cx="0" cy="-152" r="9" fill={hair} />}
      <ellipse cx="0" cy="-137" rx="14.5" ry="16.5" fill={skin} {...stroke} />
      {/* hair */}
      {(p.head === "bun" || p.head === "grey") && (
        <path d="M-15,-139 C-16,-158 16,-158 15,-139 C10,-148 -10,-148 -15,-139Z" fill={hair} />
      )}
      {p.head === "short" && <path d="M-15,-139 C-17,-157 17,-157 15,-139 C9,-147 -9,-147 -15,-139Z" fill={hair} />}
      {p.head === "turban" && (
        <g>
          <path d="M-16,-141 C-19,-166 19,-166 16,-141 C8,-150 -8,-150 -16,-141Z" fill={p.trim ?? "#E8800F"} {...stroke} />
          <path d="M-15,-148 C-6,-156 8,-156 15,-148" stroke="#fff" strokeOpacity="0.4" fill="none" />
        </g>
      )}
      {p.head === "veil" && (
        <path d="M-18,-136 C-20,-166 20,-166 18,-136 C22,-120 24,-104 22,-92 L-22,-92 C-24,-104 -22,-120 -18,-136Z M-11,-136 C-11,-124 -7,-118 0,-117 C7,-118 11,-124 11,-136 C11,-148 6,-152 0,-152 C-6,-152 -11,-148 -11,-136Z" fill={p.cloth2 ?? p.cloth} fillRule="evenodd" opacity="0.9" {...stroke} />
      )}
      {/* face */}
      <circle cx="-5.4" cy="-137" r="1.6" fill="#2A1710" />
      <circle cx="5.4" cy="-137" r="1.6" fill="#2A1710" />
      <path d="M-4,-130 Q0,-126.6 4,-130" stroke="#7D3732" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <circle cx="-9" cy="-131" r="3" fill="#E3737C" opacity="0.2" />
      <circle cx="9" cy="-131" r="3" fill="#E3737C" opacity="0.2" />
      {p.kind === "woman" && <circle cx="0" cy="-144" r="1.4" fill="#B3182F" />}
      {p.head === "grey" && p.kind === "man" && <path d="M-9,-125 Q0,-117 9,-125" stroke="#D9D4CC" strokeWidth="2.4" fill="none" />}
    </g>
  );
}

export function Person(p: PersonProps) {
  const { x = 0, y = 0, scale = 1, seated = false, flip = false } = p;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {seated ? (
        <g>
          <g clipPath="url(#seatClipSmall)">
            <g transform="translate(0 50)">
              <Body p={p} />
            </g>
          </g>
          <path d="M-42,-12 Q0,-34 42,-12 Q44,2 0,4 Q-44,2 -42,-12Z" fill={p.cloth} {...stroke} />
        </g>
      ) : (
        <Body p={p} />
      )}
    </g>
  );
}
