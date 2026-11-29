import { useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { splitClusters } from "@/lib/devanagari";

interface Props {
  lines: readonly string[];
  /** typing starts once this becomes true (when the typewriter scrolls into view) */
  active: boolean;
  onDone: () => void;
}

const ROWS: number[] = [10, 9, 8];
const KEY_COUNT = ROWS.reduce((a, b) => a + b, 0);

/**
 * A vintage typewriter that types the Shloka akshara by akshara.
 * Keys depress as it types, a golden glow pulses around the paper.
 */
export function GaneshTypewriter({ lines, active, onDone }: Props) {
  const reduce = useReducedMotion();
  const clusters = useMemo(
    () => lines.flatMap((line, i) => [...splitClusters(line), ...(i < lines.length - 1 ? ["\n"] : [])]),
    [lines]
  );
  const [count, setCount] = useState(0);
  const [pressed, setPressed] = useState(-1);
  const done = count >= clusters.length;

  useEffect(() => {
    if (!active) return;
    if (reduce) {
      setCount(clusters.length);
      return;
    }
    if (done) {
      setPressed(-1);
      return;
    }
    const prev = clusters[count - 1];
    const delay = count === 0 ? 700 : prev === "\n" ? 700 : prev === " " ? 110 : 80 + Math.random() * 45;
    const id = window.setTimeout(() => {
      setCount((c) => c + 1);
      setPressed(Math.floor(Math.random() * KEY_COUNT));
    }, delay);
    return () => window.clearTimeout(id);
  }, [active, count, done, reduce, clusters]);

  useEffect(() => {
    if (done && active) onDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, active]);

  const typed = clusters.slice(0, count).join("");
  const rest = clusters.slice(count).join("");

  let keyIndex = -1;

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      {/* golden glow around the shloka */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 rounded-full anim-glow"
        style={{ background: "radial-gradient(circle at 50% 38%, rgba(255,205,110,0.55), rgba(255,205,110,0) 62%)", animation: "glow 3.6s ease-in-out infinite" }}
      />

      {/* paper */}
      <div
        className="paper-grain relative z-[1] mx-auto w-[88%] overflow-hidden rounded-t-md px-5 pb-8 pt-6 text-center"
        style={{
          minHeight: "10.5rem",
          background: "linear-gradient(180deg, #FBF4E2 0%, #F4E8CC 100%)",
          boxShadow: "0 -4px 24px rgba(255,214,130,0.35), inset 0 0 0 1px rgba(198,161,91,0.45)",
          marginBottom: -14,
        }}
      >
        <span className="sr-only">{lines.join(" ")}</span>
        <p lang="sa" aria-hidden="true" className="whitespace-pre-line font-deva text-[1.06rem] font-medium leading-[2.1] text-[#4a2a1a] min-[380px]:text-[1.15rem]">
          <span>{typed}</span>
          {!done && <span className="caret" />}
          <span className="opacity-0">{rest}</span>
        </p>
      </div>

      {/* machine */}
      <svg viewBox="0 0 340 168" className="relative z-[2] block w-full drop-shadow-2xl" aria-hidden="true">
        <defs>
          <linearGradient id="twBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3B4A42" />
            <stop offset="1" stopColor="#1F2A25" />
          </linearGradient>
          <linearGradient id="twPlaten" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a3d37" />
            <stop offset="0.5" stopColor="#1d1613" />
            <stop offset="1" stopColor="#0f0b09" />
          </linearGradient>
        </defs>
        {/* platen + knobs */}
        <rect x="16" y="2" width="308" height="26" rx="13" fill="url(#twPlaten)" stroke="#C6A15B" strokeWidth="1.2" />
        <rect x="26" y="6" width="288" height="4" rx="2" fill="#fff" opacity="0.12" />
        <circle cx="8" cy="15" r="10" fill="#2c231f" stroke="#C6A15B" strokeWidth="1.4" />
        <circle cx="332" cy="15" r="10" fill="#2c231f" stroke="#C6A15B" strokeWidth="1.4" />
        <circle cx="8" cy="15" r="3.5" fill="#C6A15B" />
        <circle cx="332" cy="15" r="3.5" fill="#C6A15B" />
        {/* body */}
        <path d="M34,26 L306,26 L330,150 Q332,164 318,164 L22,164 Q8,164 10,150Z" fill="url(#twBody)" stroke="#C6A15B" strokeWidth="1.4" />
        <path d="M40,34 L300,34" stroke="#C6A15B" strokeWidth="1" opacity="0.8" />
        <rect x="112" y="40" width="116" height="14" rx="3" fill="#C6A15B" />
        <text x="170" y="50.5" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="600" fontSize="8" letterSpacing="2.4" fill="#3B2A10">
          SHUBH VIVAH
        </text>
        {/* keys */}
        {ROWS.map((n, r) => {
          const x0 = 170 - ((n - 1) * 25) / 2;
          return Array.from({ length: n }).map((_, i) => {
            keyIndex += 1;
            const down = keyIndex === pressed;
            return (
              <g
                key={`${r}-${i}`}
                style={{ transform: down ? "translateY(2.6px)" : "translateY(0)", transition: "transform 70ms ease-out" }}
              >
                <circle cx={x0 + i * 25} cy={78 + r * 26 + 2} r="10" fill="#0f0b09" opacity="0.5" />
                <circle cx={x0 + i * 25} cy={78 + r * 26} r="10" fill={down ? "#cdbd92" : "#EFE3C6"} stroke="#B8893F" strokeWidth="1.6" />
                <circle cx={x0 + i * 25} cy={78 + r * 26} r="6" fill="none" stroke="#B8893F" strokeWidth="0.6" opacity="0.7" />
              </g>
            );
          });
        })}
        <g style={{ transform: pressed % 5 === 0 && pressed >= 0 ? "translateY(2px)" : "none", transition: "transform 70ms" }}>
          <rect x="102" y="144" width="136" height="12" rx="6" fill="#EFE3C6" stroke="#B8893F" strokeWidth="1.4" />
        </g>
      </svg>
    </div>
  );
}
