import { cn } from "@/utils/cn";

/** One half of the royal curtain. Slides fully out of the frame once `opened`. */
export function CurtainPanel({ side, opened }: { side: "left" | "right"; opened: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn("curtain-panel", side === "left" ? "curtain-panel-left" : "curtain-panel-right", opened && "open")}
    >
      <span className={cn("curtain-trim", side === "left" ? "curtain-trim-right" : "curtain-trim-left")} />
      <span className="curtain-top" />
      <span className="curtain-hem" />
    </div>
  );
}

/** Gold medallion resting on the centre seam; fades away as the curtains part. */
function CurtainMedallion({ opened }: { opened: boolean }) {
  return (
    <div aria-hidden="true" className={cn("curtain-medallion", opened && "open")}>
      <svg viewBox="-20 -20 40 40" className="h-8 w-8" fill="none" aria-hidden="true">
        <g stroke="#681C2D" strokeWidth="1.6" strokeLinecap="round">
          {[-60, -30, 0, 30, 60].map((a) => (
            <path
              key={a}
              d="M0,2 C-6,-4 -6,-12 0,-17 C6,-12 6,-4 0,2Z"
              transform={`rotate(${a})`}
              fill={a === 0 ? "#681C2D" : "none"}
            />
          ))}
          <path d="M-14,6 Q0,12 14,6" />
        </g>
        <circle r="2.2" fill="#681C2D" />
      </svg>
    </div>
  );
}

/**
 * Royal wedding curtain overlay for the golden-arch photo frame.
 * Two maroon-and-gold panels cover the frame, then slide apart from the centre
 * once `opened` becomes true. It never blocks clicks (pointer-events: none) and
 * stays open for the rest of the visit.
 */
export function WeddingCurtainReveal({ opened }: { opened: boolean }) {
  return (
    <div className="curtain-overlay" aria-hidden="true">
      <CurtainPanel side="left" opened={opened} />
      <CurtainPanel side="right" opened={opened} />
      <CurtainMedallion opened={opened} />
    </div>
  );
}
