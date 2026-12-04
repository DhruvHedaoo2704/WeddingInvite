import { motion, useAnimate, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { easeOut } from "@/animations/variants";
import { Lotus } from "@/components/Decor/Flora";
import { GaneshSeal } from "./GaneshSeal";

interface EnvelopeProps {
  groomInitial: string;
  brideInitial: string;
  dateLabel: string;
  /** fired synchronously inside the tap handler (safe place to start audio) */
  onOpenStart: () => void;
  /** fired when the card starts zooming — the page behind should mount & reveal */
  onRevealStart: () => void;
}

/**
 * Interactive wedding envelope.
 * Tap → seal breaks → flap rotates → golden light → card rises → cinematic zoom (~2.4 s).
 * Repeated taps are ignored while the animation is running.
 */
export function Envelope({ groomInitial, brideInitial, dateLabel, onOpenStart, onRevealStart }: EnvelopeProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduce = useReducedMotion();
  const locked = useRef(false);
  const [flapZ, setFlapZ] = useState(5);
  const [started, setStarted] = useState(false);

  const open = async () => {
    if (locked.current) return;
    locked.current = true;
    setStarted(true);
    onOpenStart();

    if (reduce) {
      onRevealStart();
      return;
    }

    // 1) the seal parts, then the flap and invitation move together
    await Promise.all([
      animate('[data-seal="l"]', { x: -24, y: 12, rotate: -30, scale: 0.78, opacity: 0 }, { duration: 0.5, ease: [0.16, 1, 0.3, 1] }),
      animate('[data-seal="r"]', { x: 24, y: 12, rotate: 30, scale: 0.78, opacity: 0 }, { duration: 0.5, ease: [0.16, 1, 0.3, 1] }),
    ]);

    // 2) open the flap as warm light spills out and the card lifts free
    window.setTimeout(() => setFlapZ(1), 420);
    await Promise.all([
      animate("[data-glow]", { opacity: [0, 0.75, 1], scale: [0.45, 1, 1.35] }, { duration: 1.1, ease: easeOut }),
      animate("[data-flap]", { rotateX: 180 }, { duration: 0.95, ease: [0.32, 0.72, 0, 1] }),
      animate("[data-card]", { y: "-66%", scale: [1, 1.025, 1] }, { duration: 1.1, delay: 0.24, ease: easeOut }),
    ]);

    // 3) cinematic zoom into the card while the page behind is revealed
    await new Promise<void>((resolve) => window.setTimeout(resolve, 180));
    const card = scope.current?.querySelector<HTMLElement>("[data-card]");
    if (card) card.style.zIndex = "30";
    onRevealStart();
    await animate("[data-card]", { scale: 4.4, y: "-34%", opacity: [1, 1, 0] }, { duration: 1.05, ease: [0.5, 0, 0.2, 1] });
  };

  return (
    <motion.div
      className="relative mx-auto w-[min(86vw,340px)]"
      animate={started ? { y: 0, rotate: 0 } : { y: [0, -10, 0], rotate: [-0.6, 0.6, -0.6] }}
      transition={started
        ? { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
        : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* ambient shadow */}
      <motion.div
        className="absolute -bottom-6 left-[8%] right-[8%] h-6 rounded-full bg-black/40 blur-xl"
        animate={started ? { scaleX: 1.2, opacity: 0.7 } : { scaleX: [1, 0.88, 1], opacity: [0.55, 0.75, 0.55] }}
        transition={started
          ? { duration: 0.45 }
          : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={open}
        aria-label="Tap to open your wedding invitation"
        className="relative block w-full cursor-pointer rounded-md focus-visible:outline-offset-8"
        style={{ aspectRatio: "17 / 12" }}
      >
        <span ref={scope} className="absolute inset-0 block" style={{ perspective: 1100 }}>
          {/* golden light bursting from the opening */}
          <span
            data-glow
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[8%] block h-[130%] w-[130%] -translate-x-1/2 rounded-full opacity-0"
            style={{ background: "radial-gradient(circle, rgba(255,226,150,0.95) 0%, rgba(255,200,100,0.45) 38%, rgba(255,200,100,0) 68%)", zIndex: 1 }}
          />

          {/* back / lining */}
          <svg viewBox="0 0 340 240" className="absolute inset-0 h-full w-full" style={{ zIndex: 0 }} aria-hidden="true">
            <rect width="340" height="240" rx="7" fill="#7A2036" />
            <rect width="340" height="240" rx="7" fill="url(#embroideryFine)" opacity="0.6" />
          </svg>

          {/* invitation card */}
          <span
            data-card
            className="absolute left-[6%] right-[6%] top-[7%] bottom-[2%] flex flex-col items-center justify-start overflow-hidden rounded-md bg-ivory px-3 pt-3 text-center shadow-lg"
            style={{ zIndex: 2, border: "1.5px solid #C6A15B", boxShadow: "inset 0 0 0 4px #F8F0E4, inset 0 0 0 5px rgba(198,161,91,0.7), 0 6px 18px rgba(0,0,0,0.3)" }}
          >
            <span className="font-deva text-[11px] leading-tight text-maroon">॥ श्री गणेशाय नमः ॥</span>
            <span className="mt-1 font-cinzel text-[7px] tracking-[0.3em] text-gold-deep">TOGETHER WITH THEIR FAMILIES</span>
            <span className="mt-1 font-display text-[11px] italic text-maroon-deep">The Wedding of</span>
            <span className="mt-0.5 font-cinzel text-[26px] font-semibold leading-none text-maroon">
              {groomInitial} <span className="text-gold">&amp;</span> {brideInitial}
            </span>
            <span className="mt-1 font-cinzel text-[8px] tracking-[0.25em] text-gold-deep">{dateLabel}</span>
          </span>

          {/* front pocket */}
          <svg viewBox="0 0 340 240" className="absolute inset-0 h-full w-full drop-shadow-xl" style={{ zIndex: 3 }} aria-hidden="true">
            <defs>
              <linearGradient id="pocketL" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#EEDDB8" />
                <stop offset="1" stopColor="#F6EAD0" />
              </linearGradient>
              <linearGradient id="pocketR" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0" stopColor="#E9D6AE" />
                <stop offset="1" stopColor="#F4E7CB" />
              </linearGradient>
              <linearGradient id="pocketB" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#F8EEDA" />
                <stop offset="1" stopColor="#F1E2C2" />
              </linearGradient>
            </defs>
            <path d="M0,0 L0,240 L170,126Z" fill="url(#pocketL)" />
            <path d="M340,0 L340,240 L170,126Z" fill="url(#pocketR)" />
            <path d="M0,240 L340,240 L170,102Z" fill="url(#pocketB)" />
            <path d="M0,0 L170,126 L340,0 M0,240 L170,102 L340,240" fill="none" stroke="#C6A15B" strokeWidth="1.4" />
            <rect x="1" y="1" width="338" height="238" rx="6" fill="none" stroke="#C6A15B" strokeWidth="2" />
            <rect x="9" y="9" width="322" height="222" rx="4" fill="none" stroke="#C6A15B" strokeWidth="0.7" strokeDasharray="2 4" opacity="0.8" />
            <Lotus x={30} y={226} s={0.34} c1="#E9A8B8" c2="#F8D3DC" />
            <Lotus x={310} y={226} s={0.34} c1="#E9A8B8" c2="#F8D3DC" />
            <text x="170" y="198" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="600" fontSize="28" fill="#A8832F" letterSpacing="4">
              {groomInitial} &amp; {brideInitial}
            </text>
            <text x="170" y="220" textAnchor="middle" fontFamily="'Noto Serif Devanagari', serif" fontSize="11" fill="#8F6F2F">
              ॥ शुभ विवाह ॥
            </text>
          </svg>

          {/* flap (two faces) */}
          <span
            data-flap
            className="absolute left-0 top-0 block w-full"
            style={{ height: "58%", transformOrigin: "50% 0%", transformStyle: "preserve-3d", zIndex: flapZ }}
          >
            <svg viewBox="0 0 340 140" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" style={{ backfaceVisibility: "hidden" }} aria-hidden="true">
              <path d="M1,0 L339,0 L178,132 Q170,139 162,132Z" fill="#F7EBD1" stroke="#C6A15B" strokeWidth="2" strokeLinejoin="round" />
              <path d="M22,6 L318,6 L174,124 Q170,128 166,124Z" fill="none" stroke="#C6A15B" strokeWidth="0.8" strokeDasharray="2 4" />
              <g fill="none" stroke="#C6A15B" strokeWidth="0.9" opacity="0.8">
                <path d="M60,6 Q170,60 280,6" />
                <path d="M100,6 Q170,40 240,6" />
              </g>
            </svg>
            <svg
              viewBox="0 0 340 140"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              style={{ backfaceVisibility: "hidden", transform: "rotateX(180deg)" }}
              aria-hidden="true"
            >
              <path d="M1,0 L339,0 L178,132 Q170,139 162,132Z" fill="#8B2A3A" stroke="#C6A15B" strokeWidth="2" strokeLinejoin="round" />
              <path d="M1,0 L339,0 L178,132 Q170,139 162,132Z" fill="url(#embroideryFine)" opacity="0.7" />
            </svg>
          </span>

          {/* wax seal (two halves so it can break) */}
          <span className="absolute left-1/2 block -translate-x-1/2 -translate-y-1/2" style={{ top: "57%", width: 68, height: 68, zIndex: 6 }}>
            <span
              data-seal="l"
              className="absolute inset-0 block"
              style={{ animation: started ? undefined : "sealGlow 2.6s ease-in-out infinite" }}
            >
              <GaneshSeal half="left" />
            </span>
            <span
              data-seal="r"
              className="absolute inset-0 block"
              style={{ animation: started ? undefined : "sealGlow 2.6s ease-in-out infinite" }}
            >
              <GaneshSeal half="right" />
            </span>
          </span>
        </span>
      </button>
    </motion.div>
  );
}
