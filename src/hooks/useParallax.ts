import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * GSAP ScrollTrigger parallax. `distance` is the vertical travel in px (negative = moves up
 * as the user scrolls down). Disabled for users who prefer reduced motion.
 */
export function useParallax(
  target: RefObject<HTMLElement | null>,
  trigger: RefObject<HTMLElement | null>,
  distance = -40
) {
  useEffect(() => {
    const el = target.current;
    const trg = trigger.current ?? el;
    if (!el || !trg) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { y: -distance / 2 },
        {
          y: distance / 2,
          ease: "none",
          scrollTrigger: { trigger: trg, start: "top bottom", end: "bottom top", scrub: 0.6 },
        }
      );
    });
    return () => mm.revert();
  }, [target, trigger, distance]);
}

export { gsap, ScrollTrigger };
