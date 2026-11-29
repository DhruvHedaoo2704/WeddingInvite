import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Mandala } from "@/components/Decor/Mandala";
import { events } from "@/data/events";
import { useActiveSection } from "@/hooks/useActiveSection";
import { formatShortDate, scrollToId } from "@/lib/utils";
import { cn } from "@/utils/cn";

export const navSections = [
  { id: "ganesh", label: "Ganesh Vandana" },
  { id: "announcement", label: "The Wedding" },
  { id: "groom", label: "Meet the Groom" },
  { id: "bride", label: "Meet the Bride" },
  { id: "families", label: "Our Families" },
  { id: "events", label: "Celebrations" },
  { id: "venue", label: "Venue & Directions" },
  { id: "gallery", label: "Gallery" },
  { id: "organizers", label: "Family Organizers" },
  { id: "closing", label: "With Love" },
] as const;

const trackedIds = [...navSections.map((s) => s.id), ...events.map((e) => `event-${e.id}`)];

/** Floating menu button + slide-in drawer listing every section and ceremony. */
export function NavigationDrawer() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(trackedIds);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), 180);
  };

  const inEvents = active?.startsWith("event-");

  return (
    <>
      <div className="fixed-column !z-[75] px-4" style={{ paddingTop: "max(0.9rem, env(safe-area-inset-top))" }}>
        <button
          ref={openerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="nav-drawer"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/70 bg-maroon/90 text-gold-light shadow-lg backdrop-blur transition active:scale-95"
        >
          <Menu size={20} aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <div className="fixed-column !z-[95] !pointer-events-auto" role="presentation">
            <motion.div
              className="absolute inset-0 bg-black/55"
              style={{ touchAction: "none" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={close}
              aria-hidden="true"
            />
            <motion.nav
              id="nav-drawer"
              aria-label="Invitation sections"
              className="absolute inset-y-0 left-0 flex w-[86%] max-w-[340px] flex-col overflow-hidden bg-maroon-deep text-ivory shadow-2xl"
              style={{ overscrollBehavior: "contain", paddingTop: "max(1rem, env(safe-area-inset-top))", paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <Mandala className="pointer-events-none absolute -bottom-24 -right-24 w-80 text-gold opacity-[0.1]" />
              <div className="relative flex items-center justify-between px-5 pb-3">
                <p className="font-cinzel text-xs tracking-[0.35em] text-gold-light">THE INVITATION</p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-gold-light"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <ul className="relative flex-1 overflow-y-auto px-3 pb-6">
                {navSections.map((s) => {
                  const isActive = active === s.id || (s.id === "events" && inEvents);
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => go(s.id)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left font-cinzel text-[0.95rem] tracking-wide transition",
                          isActive ? "bg-gold/20 text-gold-light" : "text-ivory/90 hover:bg-white/5"
                        )}
                      >
                        <span className={cn("h-1.5 w-1.5 rotate-45", isActive ? "bg-gold" : "bg-gold/40")} />
                        {s.label}
                      </button>
                      {s.id === "events" && (
                        <ol className="ml-6 mt-1 space-y-0.5 border-l border-gold/30 pl-3">
                          {events.map((e) => (
                            <li key={e.id}>
                              <button
                                type="button"
                                onClick={() => go(`event-${e.id}`)}
                                aria-current={active === `event-${e.id}` ? "true" : undefined}
                                className={cn(
                                  "flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-2 text-left font-body text-[0.84rem] transition",
                                  active === `event-${e.id}` ? "text-gold-light" : "text-ivory/75 hover:text-ivory"
                                )}
                              >
                                <span>{e.name.split("—")[0].trim()}</span>
                                <span className="text-[0.7rem] opacity-70">{formatShortDate(e.date)}</span>
                              </button>
                            </li>
                          ))}
                        </ol>
                      )}
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
