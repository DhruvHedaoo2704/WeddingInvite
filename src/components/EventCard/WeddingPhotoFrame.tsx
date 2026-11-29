import { useReducedMotion } from "motion/react";
import { useState } from "react";
import type { ReactNode } from "react";
import { useInView } from "react-intersection-observer";
import { WeddingCurtainReveal } from "./WeddingCurtainReveal";

interface WeddingPhotoFrameProps {
  /** Optional photo path, e.g. "/images/events/mehandi.webp". Empty = clean empty frame. */
  photo?: string;
  /** Alt text for the photo (ignored when rendering an animated scene or the empty frame). */
  label?: string;
  /** Animated scene content — Chandan & Mandap Pujan keep their in-frame animations. */
  children?: ReactNode;
  aspect?: string;
  className?: string;
  /** Set to false to skip the curtain reveal. Skipped automatically for reduced-motion users. */
  curtain?: boolean;
}

/**
 * The standard golden-arch photo frame used by all nine ceremony sections:
 * a clean cream interior, a thin gold border, rounded arch top, straight sides
 * and a clean bottom edge — with a cinematic curtain reveal on top.
 *
 * Layers (all clipped inside the arch):
 *   z-1  content  — photo, animated scene, or the empty cream frame
 *   z-10 curtain  — royal maroon & gold panels that part once, then stay open
 */
export function WeddingPhotoFrame({ photo, label, children, aspect = "9 / 11", className, curtain = true }: WeddingPhotoFrameProps) {
  const reduce = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.35 });
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showCurtain = curtain && !reduce;
  // Until the photograph is uploaded the frame simply stays a clean empty arch.
  const showPhoto = !!photo && failedSrc !== photo;

  return (
    <div ref={ref} className={`relative mx-auto w-full max-w-[340px] ${className ?? ""}`}>
      {/* thin outer golden border */}
      <div
        className="pointer-events-none absolute -inset-2 rounded-t-[999px] rounded-b-3xl border border-gold opacity-70"
        aria-hidden="true"
      />
      <div
        className="relative overflow-hidden rounded-t-[999px] rounded-b-2xl"
        style={{
          aspectRatio: aspect,
          border: "3px solid #C6A15B",
          boxShadow: "0 24px 44px -14px rgba(40,10,10,0.45), inset 0 0 0 3px rgba(255,255,255,0.22)",
        }}
      >
        {/* content layer */}
        <div className="absolute inset-0 z-[1]">
          {showPhoto ? (
            <img
              src={photo}
              alt={label ?? ""}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              onError={() => setFailedSrc(photo ?? null)}
            />
          ) : children ? (
            children
          ) : (
            <div
              className="h-full w-full"
              style={{
                background:
                  "radial-gradient(120% 92% at 50% 0%, #FBF1D9 0%, #F3E3BF 52%, #E8D3A4 100%), linear-gradient(180deg, rgba(255,255,255,0.28), transparent 45%)",
                boxShadow: "inset 0 0 32px rgba(184,137,63,0.28), inset 0 0 0 1px rgba(198,161,91,0.35)",
              }}
              aria-hidden="true"
            />
          )}
        </div>

        {/* curtain layer */}
        {showCurtain && <WeddingCurtainReveal opened={inView} />}
      </div>
    </div>
  );
}
