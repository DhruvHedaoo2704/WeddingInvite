import { Groom } from "./Groom";
import { Bride } from "./Bride";
import { brideOutfits, groomOutfits, type OutfitKey } from "./palette";

interface CoupleProps {
  outfit?: OutfitKey;
  groomOutfit?: OutfitKey;
  brideOutfit?: OutfitKey;
  pose?: "standing" | "seated";
  /** SVG scale (1 = 7 units per inch). The same scale is always applied to both. */
  scale?: number;
  /** horizontal distance between the two characters' centres */
  gap?: number;
  paint?: boolean;
}

/**
 * The couple together. Both figures are drawn at the same 7-units-per-inch scale, so the
 * groom (5′7″) is always exactly 5 inches taller than the bride (5′2″), standing or seated.
 * Origin = ground level, midway between the two.
 */
export function Couple({
  outfit = "signature",
  groomOutfit,
  brideOutfit,
  pose = "standing",
  scale = 1,
  gap,
  paint = true,
}: CoupleProps) {
  const g = groomOutfits[groomOutfit ?? outfit];
  const b = brideOutfits[brideOutfit ?? outfit];
  const half = (gap ?? (pose === "seated" ? 112 : 118)) / 2;
  return (
    <g transform={`scale(${scale})`}>
      <g transform={`translate(${-half} 0)`}>
        <Groom outfit={g} pose={pose} paint={paint} />
      </g>
      <g transform={`translate(${half} 0)`}>
        <Bride outfit={b} pose={pose} paint={paint} />
      </g>
    </g>
  );
}

export { Groom, Bride };
