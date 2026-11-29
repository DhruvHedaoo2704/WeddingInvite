import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import { maskReveal } from "@/animations/variants";
import { cn } from "@/utils/cn";

interface ArchFrameProps {
  children: ReactNode;
  className?: string;
  /** CSS aspect-ratio, e.g. "9 / 11" */
  aspect?: string;
  frame?: string;
  /** use image-mask reveal when scrolled into view */
  reveal?: boolean;
  label?: string;
}

/**
 * Royal arch window with a double gold border.
 * The reveal is driven by an observer on the *unclipped* wrapper (a clipped element can
 * report zero visibility to IntersectionObserver, which would keep it hidden forever).
 */
export function ArchFrame({ children, className, aspect = "9 / 11", frame = "#C6A15B", reveal = true, label }: ArchFrameProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.12 });
  return (
    <div ref={ref} className={cn("relative mx-auto w-full max-w-[340px]", className)}>
      <div
        className="pointer-events-none absolute -inset-2 rounded-t-[999px] rounded-b-3xl border"
        style={{ borderColor: frame, opacity: 0.7 }}
      />
      <motion.div
        role={label ? "img" : undefined}
        aria-label={label}
        variants={reveal ? maskReveal : undefined}
        initial={reveal ? "hidden" : undefined}
        animate={reveal ? (inView ? "show" : "hidden") : undefined}
        className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl"
        style={{
          aspectRatio: aspect,
          border: `3px solid ${frame}`,
          boxShadow: "0 24px 44px -14px rgba(40,10,10,0.45), inset 0 0 0 3px rgba(255,255,255,0.22)",
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
