import { memo, useMemo, type CSSProperties } from "react";
import { useInView } from "react-intersection-observer";
import type { ParticleKind } from "@/data/events";
import { hashString, mulberry32 } from "@/lib/utils";
import { cn } from "@/utils/cn";

interface Props {
  kind: ParticleKind;
  count?: number;
  colors?: string[];
  mode?: "fall" | "rise";
  seed?: number;
  /** [min, max] size in px */
  size?: [number, number];
  className?: string;
}

const defaultColors: Record<ParticleKind, string[]> = {
  petal: ["#F4B6C6", "#F9D4DC", "#E9A0B4"],
  rose: ["#D8344F", "#F06B7E"],
  marigold: ["#F59A1C", "#FFB63D"],
  leaf: ["#7FA94F", "#5E8C3A"],
  gold: ["#E8C875"],
  confetti: ["#D9B567", "#F1D99A", "#E3B9AC"],
  coin: ["#E3C27A"],
  turmeric: ["#F6C443"],
  jasmine: ["#F8F4E0"],
};

/**
 * Lightweight CSS-keyframe particle layer (petals, gold dust, marigolds, confetti…).
 * It pauses itself whenever it is off-screen, and is hidden for reduced-motion users.
 */
function FloatingParticlesImpl({ kind, count = 12, colors, mode = "fall", seed = 1, size, className }: Props) {
  const { ref, inView } = useInView({ rootMargin: "80px 0px" });
  const palette = colors?.length ? colors : defaultColors[kind];
  const [minS, maxS] = size ?? (kind === "gold" ? [4, 9] : kind === "confetti" ? [4, 7] : [9, 17]);

  const items = useMemo(() => {
    const rand = mulberry32(seed * 977 + hashString(kind + mode));
    return Array.from({ length: count }, (_, i) => ({
      x: rand() * 96,
      s: minS + rand() * (maxS - minS),
      d: mode === "rise" ? 7 + rand() * 7 : 10 + rand() * 9,
      delay: -rand() * 18,
      c: palette[i % palette.length],
      dx: (rand() - 0.5) * 140,
      rot: (rand() > 0.5 ? 1 : -1) * (160 + rand() * 360),
      op: 0.6 + rand() * 0.4,
      y: rand() * 35,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, kind, mode, seed, palette.join(","), minS, maxS]);

  return (
    <div ref={ref} className={cn("particle-layer", className)} data-live={inView} aria-hidden="true">
      {items.map((p, i) => (
        <span
          key={i}
          className={cn("particle", `p-${kind}`, mode === "rise" && "rise")}
          style={
            {
              "--x": `${p.x}%`,
              "--s": `${p.s}px`,
              "--d": `${p.d}s`,
              "--delay": `${p.delay}s`,
              "--c": p.c,
              "--dx": `${p.dx}px`,
              "--rot": `${p.rot}deg`,
              "--op": p.op,
              "--y": `${p.y}%`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export const FloatingParticles = memo(FloatingParticlesImpl);
