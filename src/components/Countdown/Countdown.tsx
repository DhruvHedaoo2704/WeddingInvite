import { PartyPopper } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo } from "react";
import { useCountdown } from "@/hooks/useCountdown";
import { pad2 } from "@/lib/utils";

interface Props {
  target: Date;
  /** 'dark' = for dark backgrounds, 'light' = for ivory backgrounds */
  tone?: "dark" | "light";
}

/** Live countdown; switches to a celebration message once the date has passed. */
export function Countdown({ target, tone = "light" }: Props) {
  const stable = useMemo(() => target, [target.getTime()]); // eslint-disable-line react-hooks/exhaustive-deps
  const c = useCountdown(stable);
  const ink = tone === "dark" ? "#F8F0E4" : "#681C2D";

  if (c.over) {
    return (
      <div role="status" className="mx-auto max-w-xs rounded-2xl border border-gold/70 px-5 py-5 text-center" style={{ color: ink, background: "rgba(198,161,91,0.14)" }}>
        <PartyPopper className="mx-auto text-gold" size={26} aria-hidden="true" />
        <p className="mt-2 font-display text-xl italic">The celebrations have begun!</p>
        <p className="mt-1 font-body text-sm opacity-80">Thank you for being part of our beautiful journey.</p>
      </div>
    );
  }

  const tiles: Array<[string, number]> = [
    ["Days", c.days],
    ["Hours", c.hours],
    ["Minutes", c.minutes],
    ["Seconds", c.seconds],
  ];

  return (
    <div role="timer" aria-label={`${c.days} days, ${c.hours} hours, ${c.minutes} minutes and ${c.seconds} seconds until the wedding`} className="mx-auto grid max-w-[22rem] grid-cols-4 gap-2" style={{ color: ink }}>
      {tiles.map(([label, value]) => (
        <div
          key={label}
          className="relative overflow-hidden rounded-xl border border-gold/70 px-1 py-3 text-center"
          style={{ background: tone === "dark" ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.55)" }}
        >
          <div className="relative h-8 overflow-hidden font-cinzel text-[1.65rem] font-semibold leading-8 tabular-nums">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={value}
                className="absolute inset-0 block"
                initial={{ y: -14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 14, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                {label === "Days" ? value : pad2(value)}
              </motion.span>
            </AnimatePresence>
          </div>
          <div className="mt-1 font-body text-[0.6rem] uppercase tracking-[0.18em] opacity-75">{label}</div>
        </div>
      ))}
    </div>
  );
}
