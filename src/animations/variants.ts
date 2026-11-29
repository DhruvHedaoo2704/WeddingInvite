import type { Variants, Transition } from "motion/react";

export const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easeOut } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: easeOut } },
};

export const stagger = (delayChildren = 0.1, staggerChildren = 0.09): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});

/** Image mask reveal — wipes the artwork in from the bottom */
export const maskReveal: Variants = {
  hidden: { clipPath: "inset(100% 0% 0% 0%)", scale: 1.06 },
  show: {
    clipPath: "inset(0% 0% 0% 0%)",
    scale: 1,
    transition: { duration: 0.9, ease: easeOut } as Transition,
  },
};

export const viewportOnce = { once: true, amount: 0.25 } as const;
