import { motion, useScroll, useSpring } from "motion/react";

/** Thin gold reading-progress bar pinned to the top of the invitation column. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  return (
    <div className="fixed-column !z-[80] !pointer-events-none" aria-hidden="true">
      <motion.div
        className="h-[3px] origin-left bg-gradient-to-r from-gold-deep via-gold-light to-gold"
        style={{ scaleX, boxShadow: "0 0 8px rgba(198,161,91,0.8)" }}
      />
    </div>
  );
}
