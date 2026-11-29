import { makePlaceholder, type PlaceholderMotif } from "@/lib/placeholderArt";

/**
 * GALLERY
 * Placeholder artwork is used until real photographs are supplied.
 * To use a real photo, replace `src` with e.g. "/images/gallery/moments-1.webp"
 * (place files in /public/images/gallery/) and keep the width/height ratio.
 */
export type GalleryCategoryId = "moments" | "families" | "celebrations";

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
}

export interface GalleryItem {
  id: string;
  category: GalleryCategoryId;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const galleryCategories: GalleryCategory[] = [
  { id: "moments", label: "Our Moments" },
  { id: "families", label: "Our Families" },
  { id: "celebrations", label: "Wedding Celebrations" },
];

interface Seed {
  category: GalleryCategoryId;
  alt: string;
  motif: PlaceholderMotif;
  from: string;
  to: string;
  w: number;
  h: number;
  label: string;
}

const seeds: Seed[] = [
  { category: "moments", alt: "Our moments — placeholder 1", motif: "couple", from: "#F4D9CC", to: "#D9A5A0", w: 600, h: 780, label: "Our Moments" },
  { category: "moments", alt: "Our moments — placeholder 2", motif: "lotus", from: "#F8EBD6", to: "#E3C48E", w: 600, h: 600, label: "Our Moments" },
  { category: "moments", alt: "Our moments — placeholder 3", motif: "arch", from: "#DCE8C6", to: "#A9C389", w: 600, h: 720, label: "Our Moments" },
  { category: "moments", alt: "Our moments — placeholder 4", motif: "mandala", from: "#F7E3D5", to: "#E4B9A3", w: 600, h: 600, label: "Our Moments" },
  { category: "moments", alt: "Our moments — placeholder 5", motif: "couple", from: "#FBEFD9", to: "#EBCB92", w: 600, h: 760, label: "Our Moments" },
  { category: "moments", alt: "Our moments — placeholder 6", motif: "marigold", from: "#FCE3A8", to: "#EFA94B", w: 600, h: 640, label: "Our Moments" },

  { category: "families", alt: "Our families — placeholder 1", motif: "arch", from: "#F3DCD3", to: "#D6A59F", w: 600, h: 700, label: "Our Families" },
  { category: "families", alt: "Our families — placeholder 2", motif: "diya", from: "#FBE9C9", to: "#E7B867", w: 600, h: 600, label: "Our Families" },
  { category: "families", alt: "Our families — placeholder 3", motif: "lotus", from: "#EBD9E0", to: "#C79DB0", w: 600, h: 760, label: "Our Families" },
  { category: "families", alt: "Our families — placeholder 4", motif: "marigold", from: "#F9E7B8", to: "#E9A63E", w: 600, h: 600, label: "Our Families" },
  { category: "families", alt: "Our families — placeholder 5", motif: "mandala", from: "#E4E9CF", to: "#B3C48C", w: 600, h: 720, label: "Our Families" },
  { category: "families", alt: "Our families — placeholder 6", motif: "couple", from: "#F6DCD0", to: "#DDA89B", w: 600, h: 640, label: "Our Families" },

  { category: "celebrations", alt: "Wedding celebrations — placeholder 1", motif: "mandala", from: "#7A2036", to: "#3F0E1B", w: 600, h: 760, label: "Wedding Celebrations" },
  { category: "celebrations", alt: "Wedding celebrations — placeholder 2", motif: "diya", from: "#F9DDA6", to: "#E8963F", w: 600, h: 600, label: "Wedding Celebrations" },
  { category: "celebrations", alt: "Wedding celebrations — placeholder 3", motif: "arch", from: "#8A1C30", to: "#52101D", w: 600, h: 700, label: "Wedding Celebrations" },
  { category: "celebrations", alt: "Wedding celebrations — placeholder 4", motif: "marigold", from: "#FFF3B8", to: "#F6C443", w: 600, h: 640, label: "Wedding Celebrations" },
  { category: "celebrations", alt: "Wedding celebrations — placeholder 5", motif: "lotus", from: "#F8EBD0", to: "#E6CFA1", w: 600, h: 760, label: "Wedding Celebrations" },
  { category: "celebrations", alt: "Wedding celebrations — placeholder 6", motif: "couple", from: "#F9E6DF", to: "#E7B9B3", w: 600, h: 600, label: "Wedding Celebrations" },
];

export const galleryItems: GalleryItem[] = seeds.map((s, i) => ({
  id: `g-${i + 1}`,
  category: s.category,
  alt: s.alt,
  width: s.w,
  height: s.h,
  src: makePlaceholder({ w: s.w, h: s.h, from: s.from, to: s.to, motif: s.motif, label: s.label }),
}));
