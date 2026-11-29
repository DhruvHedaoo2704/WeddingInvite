import type { CSSProperties, ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import { cn } from "@/utils/cn";

interface SceneSvgProps {
  viewBox: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  label?: string;
  preserveAspectRatio?: string;
  threshold?: number;
}

/**
 * SVG wrapper whose CSS animations only run while it is on-screen.
 * (Animation classes live in styles/fx.css and are paused unless `.scene.live`.)
 */
export function SceneSvg({ viewBox, children, className, style, label, preserveAspectRatio, threshold = 0.25 }: SceneSvgProps) {
  const { ref, inView } = useInView({ threshold, rootMargin: "60px 0px" });
  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      preserveAspectRatio={preserveAspectRatio}
      className={cn("scene", inView && "live", className)}
      style={style}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children}
    </svg>
  );
}
