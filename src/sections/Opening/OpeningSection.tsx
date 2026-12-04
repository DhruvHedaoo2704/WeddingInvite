import { motion } from "motion/react";
import { SkipForward, Sparkles, Volume2, VolumeX } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { Envelope } from "@/components/Envelope/Envelope";
import { FloatingParticles } from "@/components/Decor/FloatingParticles";
import { Mandala } from "@/components/Decor/Mandala";
import { wedding } from "@/data/wedding";
import { useMusic } from "@/hooks/useMusic";
import { formatLongDate, initialOf } from "@/lib/utils";

interface Props {
  /** page behind should mount and start to reveal */
  onReveal: () => void;
  /** overlay finished — unlock scrolling */
  onDone: () => void;
}

/** SECTION 01 — Interactive envelope opening (full screen overlay). */
export function OpeningSection({ onReveal, onDone }: Props) {
  const music = useMusic();
  const [exiting, setExiting] = useState(false);
  const [fast, setFast] = useState(false);
  const [busy, setBusy] = useState(false);
  const revealed = useRef(false);

  const reveal = useCallback(() => {
    if (revealed.current) return;
    revealed.current = true;
    onReveal();
    setExiting(true);
  }, [onReveal]);

  const onOpenStart = () => {
    setBusy(true);
    if (music.wantMusic) music.start(); // inside the tap → allowed by mobile browsers
  };

  const skip = () => {
    if (revealed.current) return;
    setBusy(true);
    setFast(true);
    if (music.wantMusic) music.start();
    reveal();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden px-5 text-center"
      style={{
        background: "radial-gradient(ellipse at 50% 38%, #8B2A3A 0%, #681C2D 38%, #2F0A14 100%)",
        paddingTop: "max(2.5rem, env(safe-area-inset-top))",
        paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
      }}
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1, scale: exiting ? 1.035 : 1, filter: exiting ? "blur(8px)" : "blur(0px)" }}
      transition={{ duration: fast ? 0.45 : 0.9, delay: fast ? 0 : 0.25, ease: "easeInOut" }}
      onAnimationComplete={() => {
        if (exiting) onDone();
      }}
      aria-label="Wedding invitation envelope"
    >
      <Mandala
        spin
        className="pointer-events-none absolute left-1/2 top-1/2 w-[150vmax] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.07]"
      />
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(circle at 50% 100%, rgba(198,161,91,0.18), transparent 55%)" }} />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] z-[1] h-[min(70vw,420px)] w-[min(70vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,232,174,0.5), rgba(255,205,112,0.16) 38%, transparent 70%)", filter: "blur(18px)" }}
        initial={{ opacity: 0, scale: 0.55 }}
        animate={{ opacity: exiting ? 0.8 : 0, scale: exiting ? 1.55 : 0.55 }}
        transition={{ duration: fast ? 0.35 : 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <FloatingParticles kind="gold" mode="rise" count={22} seed={7} />

      <motion.header
        className="relative z-10"
        animate={{ opacity: busy ? 0 : 1, y: busy ? -16 : 0, filter: busy ? "blur(4px)" : "blur(0px)" }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
      >
        <p className="font-cinzel text-[11px] font-medium tracking-[0.42em] text-gold-light sm:text-xs">A NEW CHAPTER BEGINS</p>
        <div className="mx-auto my-3 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <h1 className="font-display text-[1.9rem] italic leading-tight text-ivory min-[380px]:text-[2.15rem]">A Special Invitation Awaits You</h1>
      </motion.header>

      <div className="relative z-10 w-full py-4">
        <Envelope
          groomInitial={initialOf(wedding.groomName)}
          brideInitial={initialOf(wedding.brideName)}
          dateLabel={formatLongDate(wedding.date).toUpperCase()}
          onOpenStart={onOpenStart}
          onRevealStart={reveal}
        />
      </div>

      <motion.footer
        className="relative z-10 flex flex-col items-center gap-4"
        animate={{ opacity: busy ? 0 : 1, y: busy ? 14 : 0, filter: busy ? "blur(4px)" : "blur(0px)" }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        <p className="flex items-center gap-2 font-cinzel text-xs font-semibold tracking-[0.3em] text-gold-light motion-safe:animate-pulse">
          <Sparkles size={14} aria-hidden="true" /> TAP TO OPEN YOUR INVITATION <Sparkles size={14} aria-hidden="true" />
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => music.setWantMusic(!music.wantMusic)}
            aria-pressed={music.wantMusic}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/50 px-4 font-body text-xs text-ivory/90 transition hover:bg-white/10"
          >
            {music.wantMusic ? <Volume2 size={15} aria-hidden="true" /> : <VolumeX size={15} aria-hidden="true" />}
            Music {music.wantMusic ? "on" : "off"}
          </button>
          <button
            type="button"
            onClick={skip}
            disabled={busy}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-gold/50 px-4 font-body text-xs text-ivory/90 transition hover:bg-white/10 disabled:opacity-40"
          >
            <SkipForward size={15} aria-hidden="true" /> Skip animation
          </button>
        </div>
      </motion.footer>
    </motion.div>
  );
}
