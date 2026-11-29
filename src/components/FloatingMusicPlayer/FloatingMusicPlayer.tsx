import { ArrowUp, Music2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useMusic } from "@/hooks/useMusic";

/** Floating music toggle (bottom-right) + back-to-top. Music never auto-restarts on navigation. */
export function FloatingMusicPlayer() {
  const { playing, toggle } = useMusic();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed-column !z-[70] flex flex-col items-end justify-end gap-3 px-4"
      style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="top"
            type="button"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/70 bg-ivory/95 text-maroon shadow-lg backdrop-blur"
          >
            <ArrowUp size={18} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause background music" : "Play background music"}
        className="relative flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-maroon text-gold-light shadow-xl transition active:scale-95"
        style={{ boxShadow: playing ? "0 0 0 4px rgba(198,161,91,0.25), 0 8px 20px rgba(0,0,0,0.35)" : "0 8px 20px rgba(0,0,0,0.35)" }}
      >
        {playing ? (
          <span className="flex h-5 items-end gap-[3px]" aria-hidden="true">
            {[0, 0.25, 0.5, 0.15].map((d, i) => (
              <span key={i} className="eq-bar block w-[3px] rounded-full bg-gold-light" style={{ height: "100%", animationDelay: `${d}s` }} />
            ))}
          </span>
        ) : (
          <span className="relative" aria-hidden="true">
            <Music2 size={20} />
            <span className="absolute left-[-3px] top-1/2 h-[2px] w-[26px] -rotate-45 rounded bg-gold-light" />
          </span>
        )}
      </button>
    </div>
  );
}
