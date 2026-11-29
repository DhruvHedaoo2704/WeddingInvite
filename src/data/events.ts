/**
 * THE NINE CEREMONIES — chronological.
 * Every event has its own theme configuration (colours, particles, divider style)
 * and its own illustrated scene (see /src/events/registry.ts).
 */

export type ParticleKind =
  | "petal"
  | "rose"
  | "marigold"
  | "leaf"
  | "gold"
  | "confetti"
  | "coin"
  | "turmeric"
  | "jasmine";

export type DividerKind =
  | "vine"
  | "jaali"
  | "garland"
  | "diamonds"
  | "sun"
  | "mandala"
  | "lotus"
  | "rose"
  | "sparkle";

export interface ParticleSpec {
  kind: ParticleKind;
  count: number;
  colors: string[];
  mode?: "fall" | "rise";
}

export interface EventTheme {
  bgFrom: string;
  bgTo: string;
  /** primary text colour */
  ink: string;
  /** secondary text colour */
  muted: string;
  accent: string;
  accent2: string;
  /** translucent detail-panel background */
  panel: string;
  dark: boolean;
  divider: DividerKind;
  particles: ParticleSpec[];
}

export interface WeddingEvent {
  id: string;
  number: number;
  name: string;
  /** Devanagari decorative subtitle */
  hindi: string;
  /** small decorative heading above the title */
  tagline: string;
  /** YYYY-MM-DD */
  date: string;
  /** 24h HH:mm */
  time: string;
  timeLabel: string;
  durationHours: number;
  venueId: string;
  description: string;
  dressCode?: string;
  /** Optional photo shown inside the golden-arch frame, e.g. "/images/events/mehandi.webp".
   *  Leave empty for the clean empty frame. (Chandan & Mandap Pujan keep their animated scenes.) */
  photo?: string;
  theme: EventTheme;
  grand?: boolean;
}

export const events: WeddingEvent[] = [
  {
    id: "mehandi",
    number: 1,
    name: "Mehandi Ceremony",
    hindi: "मेहँदी",
    tagline: "Colours of Henna & Laughter",
    date: "2026-12-29",
    time: "13:00",
    timeLabel: "1:00 PM",
    durationHours: 4,
    photo: "/images/events/mehandi.webp",
    venueId: "bride-home",
    description:
      "A little henna, a lot of laughter, and countless memories. Join us as we paint this beautiful celebration with colours of love.",
    dressCode: "Mehendi green, pastel yellow & florals",
    theme: {
      bgFrom: "#F8F3C9",
      bgTo: "#C6DB9E",
      ink: "#2C4528",
      muted: "#4F6B3D",
      accent: "#5E8C3A",
      accent2: "#E2BE45",
      panel: "rgba(255,255,240,0.62)",
      dark: false,
      divider: "vine",
      particles: [
        { kind: "jasmine", count: 7, colors: ["#fff6c4", "#f6e27a"] },
        { kind: "leaf", count: 9, colors: ["#7fa94f", "#a6c46b", "#5e8c3a"] },
      ],
    },
  },
  {
    id: "chandan",
    number: 2,
    name: "Chandan Ceremony",
    hindi: "चंदन",
    tagline: "Fragrance of Tradition",
    date: "2026-12-30",
    time: "11:00",
    timeLabel: "11:00 AM",
    durationHours: 3,
    venueId: "groom-home",
    description: "A beautiful celebration of traditions, blessings and togetherness.",
    dressCode: "Sandalwood beige, ivory & gold",
    theme: {
      bgFrom: "#F6EBD6",
      bgTo: "#E4CDA4",
      ink: "#53391F",
      muted: "#7A5A36",
      accent: "#B8893F",
      accent2: "#D9B76B",
      panel: "rgba(255,250,238,0.66)",
      dark: false,
      divider: "jaali",
      particles: [
        { kind: "petal", count: 9, colors: ["#f5e4c4", "#e8c98b", "#fff4dc"] },
        { kind: "gold", count: 8, colors: ["#e6c26a"], mode: "rise" },
      ],
    },
  },
  {
    id: "mandap-pujan",
    number: 3,
    name: "Mandap Pujan",
    hindi: "मंडप पूजन",
    tagline: "Sacred Beginnings",
    date: "2026-12-30",
    time: "17:00",
    timeLabel: "5:00 PM",
    durationHours: 2,
    venueId: "wedding-venue",
    description: "Seeking divine blessings as we prepare for the sacred wedding ceremony.",
    dressCode: "Marigold, saffron & festive ethnic wear",
    theme: {
      bgFrom: "#F9DDA6",
      bgTo: "#E8963F",
      ink: "#4A1F0C",
      muted: "#7A3A16",
      accent: "#B3541A",
      accent2: "#C6A15B",
      panel: "rgba(255,244,222,0.6)",
      dark: false,
      divider: "garland",
      particles: [
        { kind: "marigold", count: 9, colors: ["#F59A1C", "#E8800F", "#FFB63D"] },
        { kind: "gold", count: 8, colors: ["#f2c660"], mode: "rise" },
      ],
    },
  },
  {
    id: "shagun",
    number: 4,
    name: "Shagun Ceremony",
    hindi: "शगुन",
    tagline: "A Blessing of Auspicious Gifts",
    date: "2026-12-31",
    time: "11:00",
    timeLabel: "11:00 AM",
    durationHours: 3,
    photo: "/images/events/shagun.webp",
    venueId: "wedding-venue",
    description: "A celebration of love, blessings and beautiful traditions.",
    dressCode: "Royal red, gold & ivory",
    theme: {
      bgFrom: "#8A1C30",
      bgTo: "#52101D",
      ink: "#F8F0E4",
      muted: "#E9CFA0",
      accent: "#E3C27A",
      accent2: "#C6A15B",
      panel: "rgba(30,4,10,0.34)",
      dark: true,
      divider: "diamonds",
      particles: [
        { kind: "coin", count: 7, colors: ["#e3c27a"] },
        { kind: "petal", count: 8, colors: ["#e86a73", "#f4b6a8", "#d9435a"] },
      ],
    },
  },
  {
    id: "haldi",
    number: 5,
    name: "Haldi Ceremony",
    hindi: "हल्दी",
    tagline: "Wrapped in Golden Glow",
    date: "2026-12-31",
    time: "18:00",
    timeLabel: "6:00 PM",
    photo: "/images/events/haldi.webp",
    durationHours: 3,
    venueId: "wedding-venue",
    description: "Wrapped in the golden glow of Haldi, surrounded by blessings, laughter and love.",
    dressCode: "Haldi yellow & marigold orange (clothes you don't mind splashing!)",
    theme: {
      bgFrom: "#FFF3B8",
      bgTo: "#F6C443",
      ink: "#553500",
      muted: "#855A0C",
      accent: "#D88A0B",
      accent2: "#F29B1D",
      panel: "rgba(255,251,225,0.66)",
      dark: false,
      divider: "sun",
      particles: [
        { kind: "marigold", count: 10, colors: ["#F59A1C", "#FFB63D", "#E8800F"] },
        { kind: "turmeric", count: 9, colors: ["#F6C443", "#ffd35a"], mode: "rise" },
      ],
    },
  },
  {
    id: "wedding",
    number: 6,
    name: "Shubh Vivah — Wedding Ceremony",
    hindi: "शुभ विवाह",
    tagline: "Two Souls, One Sacred Fire",
    date: "2027-01-01",
    time: "19:10",
    timeLabel: "7:10 PM",
    durationHours: 4,
    photo: "/images/events/wedding.webp",
    venueId: "wedding-venue",
    description:
      "With the blessings of our elders and the love of our families, two souls are ready to begin their forever journey.",
    dressCode: "Traditional Indian attire in maroon, gold & ivory",
    grand: true,
    theme: {
      bgFrom: "#7A2036",
      bgTo: "#33080F",
      ink: "#F8F0E4",
      muted: "#E8D3A0",
      accent: "#E8D3A0",
      accent2: "#C6A15B",
      panel: "rgba(24,2,8,0.38)",
      dark: true,
      divider: "mandala",
      particles: [
        { kind: "rose", count: 12, colors: ["#d8344f", "#b91f3a", "#f06b7e"] },
        { kind: "gold", count: 10, colors: ["#f2cf7a"], mode: "rise" },
      ],
    },
  },
  {
    id: "katha",
    number: 7,
    name: "Katha",
    hindi: "कथा",
    tagline: "Prayers & Devotion",
    date: "2027-01-02",
    time: "11:00",
    timeLabel: "11:00 AM",
    durationHours: 3,
    photo: "/images/events/katha.webp",
    venueId: "groom-home",
    description: "A gathering of prayers, devotion and blessings for a beautiful new beginning.",
    dressCode: "Cream, saffron & soft traditional wear",
    theme: {
      bgFrom: "#FFF6E0",
      bgTo: "#F3CD8A",
      ink: "#53300F",
      muted: "#80501F",
      accent: "#D9822B",
      accent2: "#C6A15B",
      panel: "rgba(255,249,232,0.68)",
      dark: false,
      divider: "lotus",
      particles: [
        { kind: "petal", count: 9, colors: ["#f9d1a0", "#fbe6c4", "#ef9f4c"] },
        { kind: "gold", count: 7, colors: ["#e9bd5c"], mode: "rise" },
      ],
    },
  },
  {
    id: "muh-dikhai",
    number: 8,
    name: "Get Together — Muh Dikhai",
    hindi: "मुँह दिखाई",
    tagline: "Welcome to the Family",
    date: "2027-01-02",
    time: "18:00",
    timeLabel: "6:00 PM",
    durationHours: 3,
    photo: "/images/events/muh-dikhai.webp",
    venueId: "groom-home",
    description:
      "Celebrating new relationships, family bonds and the beginning of a beautiful journey together.",
    dressCode: "Blush pink, rose gold & ivory",
    theme: {
      bgFrom: "#F9E6DF",
      bgTo: "#E7B9B3",
      ink: "#5A2B33",
      muted: "#87505A",
      accent: "#B76E79",
      accent2: "#D9A19A",
      panel: "rgba(255,246,243,0.66)",
      dark: false,
      divider: "rose",
      particles: [
        { kind: "rose", count: 10, colors: ["#e58fa0", "#f2b8c2", "#d56d85"] },
        { kind: "gold", count: 7, colors: ["#e6b98f"], mode: "rise" },
      ],
    },
  },
  {
    id: "reception",
    number: 9,
    name: "Wedding Reception",
    hindi: "स्वागत समारोह",
    tagline: "An Evening of Celebration",
    date: "2027-01-03",
    time: "19:00",
    timeLabel: "7:00 PM",
    durationHours: 4,
    photo: "/images/events/reception.webp",
    venueId: "reception-venue",
    description:
      "Join us for an evening of love, laughter and celebration as we begin our beautiful new chapter.",
    dressCode: "Champagne, ivory, blush & elegant evening wear",
    theme: {
      bgFrom: "#F8EBD0",
      bgTo: "#E6CFA1",
      ink: "#4A3A20",
      muted: "#76603A",
      accent: "#B8963E",
      accent2: "#E3B9AC",
      panel: "rgba(255,251,240,0.7)",
      dark: false,
      divider: "sparkle",
      particles: [
        { kind: "confetti", count: 16, colors: ["#d9b567", "#f1d99a", "#e3b9ac", "#fff4d6"] },
        { kind: "gold", count: 9, colors: ["#e8c875"], mode: "rise" },
      ],
    },
  },
];

export const getEvent = (id: string): WeddingEvent => events.find((e) => e.id === id) ?? events[0];
export const weddingEvent = getEvent("wedding");
