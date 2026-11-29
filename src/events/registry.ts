import type { ComponentType } from "react";
import ChandanScene from "./Chandan/ChandanScene";
import MandapPujanScene from "./MandapPujan/MandapPujanScene";

/**
 * Only Chandan and Mandap Pujan keep their illustrated animated scenes inside the
 * golden-arch photo frame. The other seven ceremonies use clean photo slots —
 * add a photo path via `photo` in src/data/events.ts.
 */
export const eventScenes: Record<string, ComponentType | undefined> = {
  chandan: ChandanScene,
  "mandap-pujan": MandapPujanScene,
};
