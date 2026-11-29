/**
 * CENTRAL IMAGE CONFIGURATION
 * Drop your photographs into the matching folders under `public/images/…` and they
 * appear automatically inside the golden-arch frames with the curtain reveal.
 *
 * If a file is missing the frame simply stays as a clean empty cream arch —
 * no generated or replacement photographs are ever inserted.
 */

export interface WeddingImageSlot {
  /** Public path, e.g. "/images/wedding/couple/couple-main.webp" */
  src: string;
  /** Accessible description of the intended photograph */
  alt: string;
  /** CSS object-position used to crop the photograph inside its frame, e.g. "50% 35%" */
  objectPosition?: string;
}

export const weddingImages = {
  couple: {
    /** Starting combined couple photograph (Wedding announcement section) */
    main: {
      src: "/images/events/intro.webp",
      alt: "The couple together",
    } satisfies WeddingImageSlot,
    /** Closing photograph ("A Journey of Love Begins") — upload a different photo here */
    final: {
      src: "/images/events/intro.webp",
      alt: "The couple on their wedding day",
    } satisfies WeddingImageSlot,
  },
  groom: {
    main: {
      src: "/images/events/groom.webp",
      alt: "Portrait of Rahul Barapatre",
    } satisfies WeddingImageSlot,
  },
  bride: {
    main: {
      src: "/images/events/bride.webp",
      alt: "Portrait of Nisha Dhakate",
    } satisfies WeddingImageSlot,
  },
  family: {
    /** Groom's family photograph — premium oval frame in "Our Families" */
    groom: {
      src: "/images/events/fufa.webp",
            alt: "Rahul Barapatre's family",
      objectPosition: "50% 38%",
    } satisfies WeddingImageSlot,
    /** Bride's family photograph — premium oval frame in "Our Families" */
    bride: {
      src: "/images/wedding/family/bride-family.webp",
      alt: "Nisha Dhakate's family",
      objectPosition: "50% 38%",
    } satisfies WeddingImageSlot,
  },
  /** Per-ceremony photos for the nine event frames (optional — empty = clean frame) */
  events: {} as Partial<Record<string, string>>,
} as const;

export type WeddingImages = typeof weddingImages;
