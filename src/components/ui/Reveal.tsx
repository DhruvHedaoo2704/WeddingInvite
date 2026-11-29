import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { fadeUp, stagger, viewportOnce } from "@/animations/variants";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  y?: number;
}

/** Fade + slide-up when scrolled into view (once). */
export function Reveal({ children, delay = 0, className, style, y = 28 }: RevealProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Staggered container — wrap <StaggerItem> children for sequenced text reveals. */
export function Stagger({
  children,
  className,
  style,
  delay = 0.1,
  gap = 0.09,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  gap?: number;
}) {
  return (
    <motion.div className={className} style={style} variants={stagger(delay, gap)} initial="hidden" whileInView="show" viewport={viewportOnce}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <motion.div className={className} style={style} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
